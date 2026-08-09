import { useEffect, useState } from "react";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Recommendation from "./pages/Recommendation";
import Appointment from "./pages/Appointment";
import MyAppointments from "./pages/MyAppointments";

function App() {

  // Get saved logged-in user
  const getSavedUser = () => {
    const saved = localStorage.getItem("mediassist_user");

    if (!saved) {
      return null;
    }

    try {
      return JSON.parse(saved);
    } catch (error) {
      localStorage.removeItem("mediassist_user");
      return null;
    }
  };


  // Find current page from browser URL hash
  const getPage = () => {
    const hash = window.location.hash;

    if (hash === "#recommendation") {
      return "recommendation";
    }

    if (hash === "#appointment") {
      return "appointment";
    }

    if (hash === "#appointments") {
      return "appointments";
    }

    return "dashboard";
  };


  const [user, setUser] = useState(getSavedUser);

  const [page, setPage] = useState(() => {
    const savedUser = getSavedUser();

    if (!savedUser) {
      return "login";
    }

    return getPage();
  });


  // Browser Back / Forward
  useEffect(() => {

    const handleHashChange = () => {

      const savedUser = localStorage.getItem(
        "mediassist_user"
      );

      if (!savedUser) {
        setPage("login");
        return;
      }

      setPage(getPage());
    };


    window.addEventListener(
      "hashchange",
      handleHashChange
    );


    return () => {
      window.removeEventListener(
        "hashchange",
        handleHashChange
      );
    };

  }, []);


  // Login
  const handleLogin = (userData) => {

    localStorage.setItem(
      "mediassist_user",
      JSON.stringify(userData)
    );

    setUser(userData);

    window.location.hash = "dashboard";

    setPage("dashboard");
  };


  // Navigation between pages
  const navigate = (pageName) => {

    window.location.hash = pageName;

    setPage(pageName);
  };


  // Logout
  const handleLogout = () => {

    localStorage.removeItem("mediassist_user");

    setUser(null);

    setPage("login");

    window.location.hash = "";
  };


  // =========================
  // LOGIN
  // =========================

  if (!user) {
    return (
      <Login
        onLogin={handleLogin}
      />
    );
  }


  // =========================
  // RECOMMENDATION
  // =========================

  if (page === "recommendation") {
    return (
      <Recommendation
        onBack={() => navigate("dashboard")}
      />
    );
  }


  // =========================
  // APPOINTMENT
  // =========================

  if (page === "appointment") {
    return (
      <Appointment
        onBack={() => navigate("dashboard")}
      />
    );
  }


  // =========================
  // MY APPOINTMENTS
  // =========================

  if (page === "appointments") {
    return (
      <MyAppointments
        onBack={() => navigate("dashboard")}
      />
    );
  }


  // =========================
  // DASHBOARD
  // =========================

  return (
    <Dashboard
      userName={user.full_name}
      navigate={navigate}
      onLogout={handleLogout}
    />
  );
}

export default App;