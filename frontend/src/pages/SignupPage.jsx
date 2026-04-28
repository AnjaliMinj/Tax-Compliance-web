import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  password: "",
  pan: "",
  gstin: "",
  businessName: "",
  businessType: "Proprietorship",
  address: ""
};

export function SignupPage({ onBack, onLogin }) {
  const { register } = useAuth();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      await register({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
        role: "client",
        kyc: {
          pan: form.pan,
          gstin: form.gstin,
          businessName: form.businessName,
          businessType: form.businessType,
          address: form.address
        }
      });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-panel signup-panel">
        <button className="link-button" onClick={onBack}>Back to home</button>
        <div className="brand-mark"><ShieldCheck /> TaxPilot</div>
        <h1>Create client account</h1>
        <p>Register your business, complete basic KYC, and enter the compliance dashboard.</p>

        <form onSubmit={handleSubmit} className="form-stack two-column-form">
          <label>Full name<input name="name" value={form.name} onChange={updateField} required /></label>
          <label>Email<input name="email" type="email" value={form.email} onChange={updateField} required /></label>
          <label>Phone<input name="phone" value={form.phone} onChange={updateField} required /></label>
          <label>Password<input name="password" type="password" value={form.password} onChange={updateField} minLength="8" required /></label>
          <label>PAN<input name="pan" value={form.pan} onChange={updateField} placeholder="ABCDE1234F" /></label>
          <label>GSTIN<input name="gstin" value={form.gstin} onChange={updateField} placeholder="27ABCDE1234F1Z5" /></label>
          <label>Business name<input name="businessName" value={form.businessName} onChange={updateField} /></label>
          <label>Business type
            <select name="businessType" value={form.businessType} onChange={updateField}>
              <option>Proprietorship</option>
              <option>Partnership</option>
              <option>LLP</option>
              <option>Private Limited</option>
              <option>Public Limited</option>
            </select>
          </label>
          <label className="full-field">Address<input name="address" value={form.address} onChange={updateField} /></label>
          {error && <div className="error full-field" role="alert">{error}</div>}
          <button className="primary-button full-field">Create account</button>
          <button className="ghost-button full-field" type="button" onClick={onLogin}>Already have an account? Login</button>
        </form>
      </section>
    </main>
  );
}
