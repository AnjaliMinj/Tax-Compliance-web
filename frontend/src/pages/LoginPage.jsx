import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

export function LoginPage({ onBack, onSignup }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("client@taxpilot.in");
  const [password, setPassword] = useState("Password@123");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    try {
      await login(email, password);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-panel">
        <button className="link-button" onClick={onBack}>Back to home</button>
        <div className="brand-mark"><ShieldCheck /> TaxPilot</div>
        <h1>Secure login</h1>
        <p>Login with your registered email and password, or create a new client account.</p>
        <form onSubmit={handleSubmit} className="form-stack">
          <label>Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
          <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
          {error && <div className="error" role="alert">{error}</div>}
          <button className="primary-button">Login</button>
          <button className="ghost-button" type="button" onClick={onSignup}>Create client account</button>
        </form>
      </section>
    </main>
  );
}
