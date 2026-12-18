import { useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import logo from "../../assets/fofa-logo.png";
import { IconAlert, IconArrowRight, IconEye, IconMail } from "../../components/icons/Icons";
import { useAuth } from "../../context/AuthContext";
import "./LoginPage.css";

export default function LoginPage() {
  const { admin, checking, notice, signIn } = useAuth();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (admin) return <Navigate to={location.state?.from || "/"} replace />;

  const submit = async (e) => {
    e.preventDefault();
    const found = {};
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) found.email = "Enter a valid email address.";
    if (!password) found.password = "Enter your password.";
    setErrors(found);
    setError("");
    if (Object.keys(found).length) return;
    setBusy(true);
    try {
      await signIn(email.trim(), password);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  const message = error || notice;

  return (
    <div className="login">
      <div className="login__art" aria-hidden="true">
        <span className="login__word">Create.</span>
        <span className="login__word login__word--pink">Publish.</span>
        <span className="login__word login__word--lime">Repeat.</span>
      </div>

      <main className="login__panel">
        <img src={logo} alt="FoFa" className="login__logo" />
        <p className="label login__tag">Portfolio Admin</p>

        <h1 className="display login__title">Welcome back</h1>
        <p className="login__text">Sign in to manage the projects, categories and messages on faridarashad.com.</p>

        {message && (
          <p className="login__error" role="alert">
            <IconAlert /> {message}
          </p>
        )}

        <form className="login__form" onSubmit={submit} noValidate>
          <div className="field">
            <label className="field__label" htmlFor="login-email">
              Email
            </label>
            <div className="login__input">
              <IconMail />
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                className={`input ${errors.email ? "is-invalid" : ""}`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
              />
            </div>
            {errors.email && <p className="field__error">{errors.email}</p>}
          </div>

          <div className="field">
            <label className="field__label" htmlFor="login-password">
              Password
            </label>
            <div className="login__input">
              <input
                id="login-password"
                type={show ? "text" : "password"}
                autoComplete="current-password"
                className={`input login__pass ${errors.password ? "is-invalid" : ""}`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
              <button
                type="button"
                className={`login__show ${show ? "is-on" : ""}`}
                onClick={() => setShow((s) => !s)}
                aria-label={show ? "Hide password" : "Show password"}
                aria-pressed={show}
              >
                <IconEye />
              </button>
            </div>
            {errors.password && <p className="field__error">{errors.password}</p>}
          </div>

          <button type="submit" className="btn btn--primary login__submit" disabled={busy || checking}>
            {busy ? "Signing in…" : "Sign in"} {!busy && <IconArrowRight />}
          </button>
        </form>

        <p className="login__foot">Only admins can sign in. Forgot your password? Reset it from Supabase → Authentication.</p>
      </main>
    </div>
  );
}
