import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from "react";

const AppContext = createContext(null);

/* ───────── LOCAL STORAGE KEYS ───────── */

const LS = {
  USERS: "jp_users",
  JOBS: "jp_jobs",
  APPLICATIONS: "jp_applications",
  NOTIFICATIONS: "jp_notifications",
  CURRENT_USER: "jp_current_user",
};

/* ───────── SEED USERS ───────── */

const SEED_USERS = [
  {
    id: "admin-1",
    name: "Admin User",
    email: "admin@jobportal.com",
    password: "admin123",
    role: "admin",
    status: "approved",
  },
  {
    id: "rec-1",
    name: "TechCorp HR",
    email: "hr@techcorp.com",
    password: "recruiter123",
    role: "recruiter",
    status: "approved",
    company: "TechCorp Inc.",
  },
  {
    id: "app-1",
    name: "John Doe",
    email: "john@example.com",
    password: "applicant123",
    role: "applicant",
    status: "approved",
  },
];

function getInitial(key, seed) {
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : seed;
}

/* ───────── PROVIDER ───────── */

export function AppProvider({ children }) {
  const [users, setUsers] = useState(() =>
    getInitial(LS.USERS, SEED_USERS)
  );
  const [jobs, setJobs] = useState(() =>
    getInitial(LS.JOBS, [])
  );
  const [applications, setApplications] = useState(() =>
    getInitial(LS.APPLICATIONS, [])
  );
  const [notifications, setNotifications] = useState(() =>
    getInitial(LS.NOTIFICATIONS, [])
  );
  const [currentUser, setCurrentUser] = useState(() =>
    getInitial(LS.CURRENT_USER, null)
  );

  const [toast, setToast] = useState(null);
  const [emailModal, setEmailModal] = useState(null);

  /* ───────── PERSISTENCE ───────── */

  useEffect(() => {
    localStorage.setItem(LS.USERS, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(LS.JOBS, JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem(LS.APPLICATIONS, JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem(LS.NOTIFICATIONS, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(
      LS.CURRENT_USER,
      JSON.stringify(currentUser)
    );
  }, [currentUser]);

  /* ───────── TOAST ───────── */

  const showToast = useCallback((message) => {
    setToast({ id: Date.now(), message });
    setTimeout(() => setToast(null), 3000);
  }, []);

  /* ───────── AUTH ───────── */

  const login = useCallback(
    (email, password) => {
      const user = users.find(
        (u) => u.email === email && u.password === password
      );
      if (!user) return { error: "Invalid credentials." };
      setCurrentUser(user);
      return { user };
    },
    [users]
  );

  const logout = useCallback(() => {
    setCurrentUser(null);
    localStorage.removeItem(LS.CURRENT_USER);
  }, []);

  const register = useCallback(
    (data) => {
      if (users.some((u) => u.email === data.email))
        return { error: "Email exists." };

      const newUser = {
        id: `user-${Date.now()}`,
        ...data,
        status: data.role === "recruiter" ? "pending" : "approved",
      };

      setUsers((prev) => [...prev, newUser]);
      return { user: newUser };
    },
    [users]
  );

  /* ───────── JOB FUNCTIONS ───────── */

  const postJob = useCallback(
    (jobData) => {
      const newJob = {
        id: `job-${Date.now()}`,
        recruiterId: currentUser.id,
        recruiterName: currentUser.name,
        company: currentUser.company,
        ...jobData,
        createdAt: new Date().toISOString(),
        blocked: false,
      };
      setJobs((prev) => [...prev, newJob]);
      showToast("Job posted successfully!");
      return newJob;
    },
    [currentUser, showToast]
  );

  const deleteJob = useCallback(
    (id) => {
      setJobs((prev) => prev.filter((j) => j.id !== id));
      showToast("Job deleted.");
    },
    [showToast]
  );

  const isJobExpired = useCallback(
    (job) => new Date(job.expiry) < new Date(),
    []
  );

  /* ───────── APPLICATIONS ───────── */

  const applyToJob = useCallback(
    (jobId, resumeFile) => {
      const job = jobs.find((j) => j.id === jobId);
      if (!job) return { error: "Job not found." };

      const newApp = {
        id: `app-${Date.now()}`,
        jobId,
        applicantId: currentUser.id,
        applicantName: currentUser.name,
        applicantEmail: currentUser.email,
        jobTitle: job.title,
        recruiterId: job.recruiterId,
        status: "Applied",
        appliedAt: new Date().toISOString(),
        resumeName: resumeFile?.name || null,
        resumeData: resumeFile?._dataUrl || null,
        statusHistory: [
          { status: "Applied", timestamp: new Date().toISOString() },
        ],
      };

      setApplications((prev) => [...prev, newApp]);
      showToast("Application submitted!");
    },
    [jobs, currentUser, showToast]
  );

  /* ───────── STATUS UPDATE + EMAIL ───────── */

  const updateApplicationStatus = useCallback(
    (appId, newStatus) => {
      setApplications((prev) => {
        const updated = prev.map((a) =>
          a.id === appId
            ? {
                ...a,
                status: newStatus,
                statusHistory: [
                  ...a.statusHistory,
                  {
                    status: newStatus,
                    timestamp: new Date().toISOString(),
                  },
                ],
              }
            : a
        );

        const app = updated.find((a) => a.id === appId);
        if (app) {
          setEmailModal({
            subject: `Update on ${app.jobTitle}`,
            body: `Your application status is now ${newStatus}.`,
            to: app.applicantEmail,
            status: newStatus,
          });

          setNotifications((prevN) => [
            {
              id: Date.now(),
              applicantId: app.applicantId,
              status: newStatus,
              timestamp: new Date().toISOString(),
              read: false,
            },
            ...prevN,
          ]);
        }

        return updated;
      });
    },
    []
  );

  const closeEmailModal = useCallback(
    () => setEmailModal(null),
    []
  );

  const value = {
    currentUser,
    users,
    jobs,
    applications,
    notifications,
    toast,
    emailModal,

    login,
    logout,
    register,

    postJob,
    deleteJob,
    isJobExpired,

    applyToJob,
    updateApplicationStatus,

    closeEmailModal,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx)
    throw new Error("useApp must be used within AppProvider");
  return ctx;
};