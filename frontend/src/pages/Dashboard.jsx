import "../App.css";

function Dashboard({
  userName,
  navigate,
  onLogout
}) {
  return (
    <div className="dashboard-page">

      <nav className="dashboard-nav">

        <div className="dashboard-logo">
          🩺 MediAssist AI
        </div>

        <div className="dashboard-user">

          <span>
            Welcome, {userName} 👋
          </span>

          <button
            className="logout-button"
            onClick={onLogout}
          >
            Logout
          </button>

        </div>

      </nav>


      <main className="dashboard-container">

        <div className="dashboard-header">

          <h1>
            Your Healthcare Dashboard
          </h1>

          <p>
            Manage your health recommendations and
            appointments from one place.
          </p>

        </div>


        <div className="dashboard-grid">

          {/* Recommendation */}

          <div className="dashboard-card">

            <div className="card-icon">
              🤖
            </div>

            <h2>
              Health Recommendation
            </h2>

            <p>
              Enter your symptoms and get a recommended
              medical department and doctor type.
            </p>

            <button
              className="dashboard-button"
              onClick={() =>
                navigate("recommendation")
              }
            >
              Get Recommendation
            </button>

          </div>


          {/* Appointment */}

          <div className="dashboard-card">

            <div className="card-icon">
              📅
            </div>

            <h2>
              Book Appointment
            </h2>

            <p>
              Schedule an appointment with the appropriate
              healthcare department.
            </p>

            <button
              className="dashboard-button"
              onClick={() =>
                navigate("appointment")
              }
            >
              Book Appointment
            </button>

          </div>


          {/* My Appointments */}

          <div className="dashboard-card">

            <div className="card-icon">
              📋
            </div>

            <h2>
              My Appointments
            </h2>

            <p>
              View your booked appointments, doctor type,
              date, time and appointment status.
            </p>

            <button
              className="dashboard-button"
              onClick={() =>
                navigate("appointments")
              }
            >
              View Appointments
            </button>

          </div>

        </div>


        <div className="info-card">

          <h2>
            💡 How MediAssist AI Works
          </h2>

          <div className="steps">

            <div>
              <strong>1</strong>
              <span>
                Enter your symptoms
              </span>
            </div>

            <div>
              <strong>2</strong>
              <span>
                AI-assisted analysis
              </span>
            </div>

            <div>
              <strong>3</strong>
              <span>
                Get department guidance
              </span>
            </div>

            <div>
              <strong>4</strong>
              <span>
                Book an appointment
              </span>
            </div>

          </div>

        </div>

      </main>


      <footer className="dashboard-footer">
        MediAssist AI © 2026 | For general informational
        guidance only
      </footer>

    </div>
  );
}

export default Dashboard;