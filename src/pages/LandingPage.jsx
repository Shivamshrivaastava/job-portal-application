import { Link } from "react-router-dom";
import Navbar from "../components/common/Navbar";

export default function LandingPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <Navbar />

      {/* HERO */}
      <div
        style={{
          background: "linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)",
          padding: "72px 24px",
        }}
      >
        <div style={{ maxWidth: "1120px", margin: "0 auto" }}>
          <h1
            style={{
              color: "#fff",
              fontSize: "2.5rem",
              fontWeight: 800,
              marginBottom: "12px",
            }}
          >
            Hire Smart. Get Hired Faster.
          </h1>

          <p
            style={{
              color: "rgba(255,255,255,0.8)",
              fontSize: "15px",
              maxWidth: "600px",
              marginBottom: "28px",
              lineHeight: 1.6,
            }}
          >
            A structured job portal for recruiters and candidates —
            resume previews, automated status updates, and real hiring workflows.
          </p>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <Link
              to="/jobs"
              style={{
                background: "#fff",
                color: "#4f46e5",
                padding: "10px 24px",
                borderRadius: "8px",
                fontWeight: 600,
                textDecoration: "none",
                fontSize: "14px",
              }}
            >
              Browse Jobs
            </Link>

            <Link
              to="/register"
              style={{
                background: "rgba(255,255,255,0.15)",
                color: "#fff",
                padding: "10px 24px",
                borderRadius: "8px",
                fontWeight: 600,
                textDecoration: "none",
                fontSize: "14px",
                border: "1px solid rgba(255,255,255,0.3)",
              }}
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>

      {/* FEATURES SECTION */}
      <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "48px 24px" }}>
        <div
          style={{
            background: "#fff",
            border: "1px solid #e5e7eb",
            borderRadius: "16px",
            padding: "32px",
          }}
        >
          <h2
            style={{
              fontSize: "1.25rem",
              fontWeight: 700,
              color: "#111827",
              marginBottom: "24px",
            }}
          >
            Platform Features
          </h2>

          <div style={{ display: "grid", gap: "20px" }}>
            <div>
              <h3 style={{ fontWeight: 600, color: "#374151", marginBottom: "6px" }}>
                Resume Preview
              </h3>
              <p style={{ fontSize: "14px", color: "#6b7280" }}>
                Recruiters can preview candidate resumes directly inside the dashboard without downloading.
              </p>
            </div>

            <div>
              <h3 style={{ fontWeight: 600, color: "#374151", marginBottom: "6px" }}>
                Automated Status Updates
              </h3>
              <p style={{ fontSize: "14px", color: "#6b7280" }}>
                Shortlist, schedule interviews, reject, or select — notifications trigger automatically.
              </p>
            </div>

            <div>
              <h3 style={{ fontWeight: 600, color: "#374151", marginBottom: "6px" }}>
                Role-Based Access
              </h3>
              <p style={{ fontSize: "14px", color: "#6b7280" }}>
                Separate dashboards for Applicants, Recruiters, and Admin.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ROLE CARDS */}
      <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "0 24px 64px" }}>
        <div style={{ display: "grid", gap: "16px", gridTemplateColumns: "1fr 1fr" }}>
          
          <div
            style={{
              background: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "16px",
              padding: "24px",
            }}
          >
            <h3 style={{ fontWeight: 700, marginBottom: "6px", color: "#111827" }}>
              For Job Seekers
            </h3>
            <p style={{ fontSize: "14px", color: "#6b7280", marginBottom: "16px" }}>
              Apply to jobs, upload resumes, and track your application status in real time.
            </p>
            <Link
              to="/register"
              style={{
                fontSize: "13px",
                background: "#6366f1",
                color: "#fff",
                padding: "8px 18px",
                borderRadius: "8px",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              Register as Applicant →
            </Link>
          </div>

          <div
            style={{
              background: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "16px",
              padding: "24px",
            }}
          >
            <h3 style={{ fontWeight: 700, marginBottom: "6px", color: "#111827" }}>
              For Recruiters
            </h3>
            <p style={{ fontSize: "14px", color: "#6b7280", marginBottom: "16px" }}>
              Post jobs, review resumes, and manage your hiring workflow efficiently.
            </p>
            <Link
              to="/register?role=recruiter"
              style={{
                fontSize: "13px",
                background: "#111827",
                color: "#fff",
                padding: "8px 18px",
                borderRadius: "8px",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              Register as Recruiter →
            </Link>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div
        style={{
          background: "#111827",
          color: "#9ca3af",
          textAlign: "center",
          padding: "20px",
          fontSize: "13px",
        }}
      >
        © 2026 JobPortal 
      </div>
    </div>
  );
}