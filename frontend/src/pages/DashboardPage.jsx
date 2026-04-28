import { useEffect, useState } from "react";
import { api } from "../api/client.js";
import { DashboardLayout } from "../layouts/DashboardLayout.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export function DashboardPage() {
  const { user } = useAuth();
  const [active, setActive] = useState("overview");
  const [state, setState] = useState({ analytics: null, filings: [], docs: [], reminders: [], invoices: [], clients: [], threads: [] });

  async function load() {
    const [analytics, filings, docs, reminders, invoices, threads] = await Promise.all([
      api("/analytics/overview"),
      api("/filings"),
      api("/documents"),
      api("/reminders"),
      api("/invoices"),
      api("/chat/threads")
    ]);
    const clients = user.role === "client" ? [] : await api("/clients");
    setState({ analytics, filings, docs, reminders, invoices, clients, threads });
  }

  useEffect(() => {
    load().catch(console.error);
  }, [user.role]);

  return (
    <DashboardLayout active={active} setActive={setActive}>
      {active === "overview" && <Overview data={state} role={user.role} />}
      {active === "documents" && <Documents docs={state.docs} onUploaded={load} />}
      {active === "filings" && <Filings filings={state.filings} reminders={state.reminders} />}
      {active === "chat" && <Chat threads={state.threads} />}
      {active === "invoices" && <Invoices invoices={state.invoices} />}
      {active === "clients" && <Clients clients={state.clients} />}
    </DashboardLayout>
  );
}

function Overview({ data, role }) {
  const a = data.analytics || {};
  return (
    <div className="content-grid">
      <Metric title="Compliance score" value={`${a.complianceScore || 0}%`} />
      <Metric title="Pending filings" value={a.pendingFilings || 0} />
      <Metric title="Filed returns" value={a.filedCount || 0} />
      <Metric title="Risk alerts" value={a.riskAlerts || 0} />
      <section className="panel wide">
        <h2>{role === "admin" ? "Admin analytics" : role === "accountant" ? "Assigned workflow" : "My compliance status"}</h2>
        <div className="timeline">
          {data.filings.slice(0, 5).map((filing) => (
            <div key={filing._id}><strong>{filing.type}</strong><span>{filing.period} · {filing.status.replace("_", " ")}</span></div>
          ))}
        </div>
      </section>
      <section className="panel">
        <h2>Upcoming reminders</h2>
        {data.reminders.slice(0, 4).map((reminder) => <p key={reminder._id}>{reminder.title} · {new Date(reminder.dueDate).toLocaleDateString()}</p>)}
      </section>
    </div>
  );
}

function Metric({ title, value }) {
  return <article className="metric"><span>{title}</span><strong>{value}</strong></article>;
}

function Documents({ docs, onUploaded }) {
  const [status, setStatus] = useState("");

  async function handleUpload(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setStatus("Uploading...");
    try {
      await api("/documents", { method: "POST", body: formData });
      form.reset();
      await onUploaded();
      setStatus("Upload received");
    } catch (error) {
      setStatus(error.message);
    }
  }

  return (
    <section className="panel">
      <h2>Document inbox and upload vault</h2>
      <form className="upload-form" onSubmit={handleUpload}>
        <input name="filingMonth" placeholder="Month e.g. April 2026" />
        <select name="category"><option>GST</option><option>ITR</option><option>TDS</option><option>KYC</option></select>
        <input name="notes" placeholder="Notes for accountant" />
        <input name="files" type="file" multiple />
        <button className="primary-button small">Upload</button>
      </form>
      {status && <p className="form-status">{status}</p>}
      <DataTable rows={docs} columns={["category", "filingMonth", "status", "createdAt"]} />
    </section>
  );
}

function Filings({ filings, reminders }) {
  return (
    <section className="panel">
      <h2>Filing history and workflow tracking</h2>
      <DataTable rows={filings} columns={["type", "period", "status", "workflow", "dueDate"]} />
      <h2>Return filing calendar</h2>
      <div className="calendar-list">{reminders.map((r) => <div key={r._id}>{r.type}<strong>{new Date(r.dueDate).toLocaleDateString()}</strong><span>{r.title}</span></div>)}</div>
    </section>
  );
}

function Chat({ threads }) {
  return (
    <section className="panel">
      <h2>Client and accountant chat</h2>
      {threads.length === 0 ? <p>No messages yet.</p> : threads.map((thread) => <div className="chat-row" key={thread.threadId}><strong>{thread.threadId}</strong><span>{thread.lastMessage}</span></div>)}
      <div className="message-box"><input placeholder="Type a support query or status update" /><button className="primary-button small">Send</button></div>
    </section>
  );
}

function Invoices({ invoices }) {
  return (
    <section className="panel">
      <h2>Invoices and payments</h2>
      <DataTable rows={invoices} columns={["invoiceNumber", "total", "status", "dueDate"]} />
    </section>
  );
}

function Clients({ clients }) {
  return (
    <section className="panel">
      <h2>Client management</h2>
      <DataTable rows={clients} columns={["name", "email", "phone", "status"]} />
    </section>
  );
}

function DataTable({ rows, columns }) {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr>{columns.map((column) => <th key={column}>{column}</th>)}</tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row._id}>{columns.map((column) => <td key={column}>{formatCell(row[column])}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function formatCell(value) {
  if (!value) return "-";
  if (String(value).includes("T")) return new Date(value).toLocaleDateString();
  return String(value).replace("_", " ");
}
