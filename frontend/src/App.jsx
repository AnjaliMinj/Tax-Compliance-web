import { useState } from "react";
import { HomePage } from "./pages/HomePage.jsx";
import { LoginPage } from "./pages/LoginPage.jsx";
import { SignupPage } from "./pages/SignupPage.jsx";
import { DashboardPage } from "./pages/DashboardPage.jsx";
import { useAuth } from "./context/AuthContext.jsx";

export function App() {
  const { user, loading } = useAuth();
  const [route, setRoute] = useState("home");

  if (loading) return <div className="loading">Loading TaxPilot...</div>;

  if (user) return <DashboardPage onHome={() => setRoute("home")} />;
  if (route === "login") return <LoginPage onBack={() => setRoute("home")} onSignup={() => setRoute("signup")} />;
  if (route === "signup") return <SignupPage onBack={() => setRoute("home")} onLogin={() => setRoute("login")} />;
  return <HomePage onLogin={() => setRoute("login")} onSignup={() => setRoute("signup")} />;
}
