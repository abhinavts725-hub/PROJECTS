import { createRoot } from "react-dom/client";
import "./index.css";
import { HashRouter, Route, Routes } from "react-router";
import LoginPage from "./components/pages/Login";
import SignupPage from "./components/pages/Signup";
import { Toaster } from "sonner";
import OnboardingPage from "./components/pages/Onboard";
import Layout from "./components/pages/Layout";
import { Navigate } from "react-router-dom";
import { useState } from "react";
import { ThemeProvider } from "./components/theme-provider";
import Search from "./components/pages/Search";
import Newsgrid from "./components/pages/Newsgrid";
import Trend from "./components/pages/Trend";
import WeatherApp from "./components/pages/Weather";
import Labs from "./components/pages/Labs";
import History from "./components/pages/History";

export function AuthGate() {
  const [token] = useState(() => localStorage.getItem("newstoken"));

  const [loaded] = useState(true);

  // no useEffect needed
  if (!loaded) return null;

  return token ? (
    <Navigate to="/home" replace />
  ) : (
    <Navigate to="/signup" replace />
  );
}

createRoot(document.getElementById("root")!).render(
  <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
    <HashRouter>
      <Toaster position="top-center" />
      <Routes>
        <Route path="/" element={<AuthGate />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/onboard" element={<OnboardingPage />} />
        <Route path="/" element={<Layout />}>
          <Route path="home" element={<Newsgrid />} />
          <Route path="search" element={<Search />} />
          <Route path="trend" element={<Trend />} />
          <Route path="labs" element={<Labs />} />
          <Route path="history" element={<History />} />
          <Route path="weather" element={<WeatherApp />} />
        </Route>
      </Routes>
    </HashRouter>
  </ThemeProvider>
);
