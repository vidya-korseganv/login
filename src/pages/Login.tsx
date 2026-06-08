import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

type LoginForm = {
  username: string;
  mobile: string;
  password: string;
};

function Login() {
  const [successMessage, setSuccessMessage] =
    useState("");
  const [submitError, setSubmitError] =
    useState("");
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>();

  const onSubmit = (data: LoginForm) => {
    const phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(data.mobile)) {
      setSubmitError(
        "Mobile number must contain exactly 10 digits"
      );
      return;
    }

    localStorage.setItem("token", "authenticated");
    localStorage.setItem("username", data.username);

    setSuccessMessage("Login successful! Redirecting...");
    setSubmitError("");

    setTimeout(() => {
      navigate("/");
    }, 800);
  };

  return (
    <div className="auth-page">
      <div className="page-bg" />
      <div className="page-glow glow-top-right" />
      <div className="page-glow glow-bottom-left" />

      <div className="page-shell">
        <header className="site-header">
          <div className="brand-mark">SK</div>
          <div>
            <p className="brand-name">Skyline</p>
            <p className="brand-tag">Secure workspace login</p>
          </div>
          <nav className="site-nav">
            <a href="#features">Features</a>
            <a href="#security">Security</a>
            <a href="#support">Support</a>
          </nav>
        </header>

        <main className="page-body">
          <section className="hero-panel">
            <div className="hero-badge">Secure sign-in</div>
            <h1>Login with confidence, speed, and style.</h1>
            <p>
              This login experience has been redesigned to feel like a polished product landing page. Clean spacing, strategic cards, and modern button styles make it look like a real website.
            </p>

            <div className="hero-grid">
              <div className="feature-card">
                <h3>Fast onboarding</h3>
                <p>Quick, clear sign-in flow so users land on the  faster.</p>
              </div>
              <div className="feature-card">
                <h3>Smart feedback</h3>
                <p>Inline validation and strong form guidance help users avoid mistakes.</p>
              </div>
            </div>

            <div id="features" className="hero-stats">
              <div>
                <span>🚀</span>
                <p>Instant access</p>
              </div>
              <div>
                <span>🔒</span>
                <p>Trusted security</p>
              </div>
              <div>
                <span>✨</span>
                <p>Beautiful UI</p>
              </div>
            </div>
          </section>

          <section className="auth-card login-card">
            <div className="auth-card-header">
              <div>
                <p className="auth-eyebrow">Sign in</p>
                <h2>Welcome back</h2>
              </div>
              <span className="auth-pill">Trusted access</span>
            </div>

            {successMessage && <div className="alert success-alert">{successMessage}</div>}
            {submitError && <div className="alert error-alert">{submitError}</div>}

            <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
              <div className="field-group">
                <label>Username</label>
                <input
                  type="text"
                  placeholder="jane.doe"
                  className="input-field"
                  {...register("username", {
                    required: "Username is required",
                    minLength: {
                      value: 3,
                      message: "Username must be at least 3 characters",
                    },
                  })}
                />
                {errors.username && <p className="field-error">{errors.username.message}</p>}
              </div>

              <div className="field-group">
                <label>Mobile Number</label>
                <input
                  type="tel"
                  placeholder="9876543210"
                  className="input-field"
                  {...register("mobile", {
                    required: "Mobile number is required",
                    pattern: {
                      value: /^[0-9]{10}$/,
                      message: "Mobile number must contain exactly 10 digits",
                    },
                  })}
                />
                {errors.mobile && <p className="field-error">{errors.mobile.message}</p>}
              </div>

              <div className="field-group">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="input-field"
                  {...register("password", {
                    required: "Password is required",
                    pattern: {
                      value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
                      message:
                        "Password must be strong and include uppercase, lowercase, number, and special character",
                    },
                  })}
                />
                {errors.password && <p className="field-error">{errors.password.message}</p>}
              </div>

              <div className="info-box">
                <p className="info-title">Login details</p>
                <ul>
                  <li>Username should be at least 3 characters.</li>
                  <li>Mobile number must be exactly 10 digits.</li>
                  <li>Use a strong password for better security.</li>
                </ul>
              </div>

              <button type="submit" disabled={isSubmitting} className="btn btn-primary">
                {isSubmitting ? "Signing in..." : "Login"}
              </button>
            </form>

            <div id="support" className="auth-footer">
              <p>Need help? Check your credentials or contact support.</p>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default Login;
