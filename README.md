# Tax & Compliance Management Platform

A full-stack demo platform for GST, Income Tax, TDS, business registrations, document management, reminders, chat, invoices, and role-based dashboards.

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB with Mongoose
- Auth: JWT + bcrypt
- File storage: Local uploads for demo
- Notifications: Mock Email, SMS, WhatsApp services
- Payments: Mock Razorpay-style payment flow

## Project Structure

```text
tax-compliance-platform/
  backend/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
      services/
      utils/
      server.js
    uploads/
    .env.example
    package.json
  frontend/
    src/
      api/
      components/
      context/
      data/
      layouts/
      pages/
      styles/
      App.jsx
      main.jsx
    index.html
    package.json
    vite.config.js
```

## Windows 11 Run Commands

Open PowerShell in this folder:

```powershell
cd C:\Users\ACER\Documents\Codex\2026-04-27\Tax-Compliance-web
```

Install backend dependencies:

```powershell
cd backend
copy .env.example .env
npm install
```

Install frontend dependencies:

```powershell
cd ..\frontend
npm install
```

Start MongoDB locally. If MongoDB Community Server is installed as a service:

```powershell
Get-Service MongoDB
Start-Service MongoDB
```

Seed demo users:

```powershell
cd ..\backend
npm run seed
```

Run backend:

```powershell
npm run dev
```

In a second PowerShell window, run frontend:

```powershell
cd C:\Users\ACER\Documents\Codex\2026-04-27\Tax-Compliance-web\frontend
npm run dev
```

Open:

```text
http://localhost:5173
```

## Demo Logins

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@taxpilot.in | Password@123 |
| Accountant | accountant@taxpilot.in | Password@123 |
| Client | client@taxpilot.in | Password@123 |

## REST API Design

Base URL: `http://localhost:5000/api`

### Auth

- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`

### Clients and Users

- `GET /clients`
- `GET /clients/:id`
- `PATCH /clients/:id/kyc`
- `PATCH /clients/:id/assign-accountant`

### Documents

- `POST /documents`
- `GET /documents`
- `PATCH /documents/:id/status`

### Filings

- `GET /filings`
- `POST /filings`
- `PATCH /filings/:id/workflow`
- `PATCH /filings/:id/acknowledgement`

### Reminders

- `GET /reminders`
- `POST /reminders/generate`
- `PATCH /reminders/:id`

### Chat

- `GET /chat/threads`
- `GET /chat/threads/:threadId/messages`
- `POST /chat/threads/:threadId/messages`

### Invoices and Payments

- `GET /invoices`
- `POST /invoices`
- `POST /invoices/:id/pay`

### Analytics

- `GET /analytics/overview`

## Database Collections

- `users`: login, role, profile, KYC fields
- `documents`: uploaded tax documents with category/month/status
- `filings`: GSTR, ITR, TDS workflow records and acknowledgements
- `reminders`: compliance due dates and notification channel status
- `messages`: chat messages by thread
- `invoices`: invoices, payment status, mock transaction reference
- `tasks`: accountant task assignment and workflow

## Production Extension Notes

- Replace local uploads with S3/Firebase storage.
- Replace mock notification providers with MSG91/Twilio/WhatsApp Business API/SES.
- Replace mock payment confirmation with Razorpay order creation and webhook verification.
- Add audit logs, consent records, data retention policies, rate limiting, and MFA for production.
