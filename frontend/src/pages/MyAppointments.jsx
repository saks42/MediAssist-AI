import { useEffect, useState } from "react";
import "../App.css";

function MyAppointments({ onBack }) {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const email = "sakshi456@test.com";

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await fetch(
          `http://127.0.0.1:8000/appointments?email=${encodeURIComponent(
            email
          )}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.detail || "Failed to load appointments"
          );
        }

        setAppointments(data.appointments || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  return (
    <div className="appointments-page">

      {/* Navbar */}
      <nav className="dashboard-nav">

        <div className="dashboard-logo">
          🩺 MediAssist AI
        </div>

        <button
          className="back-button"
          onClick={onBack}
        >
          ← Back to Dashboard
        </button>

      </nav>


      {/* Main */}
      <main className="appointments-container">

        <div className="appointments-header">

          <div className="appointments-icon">
            📅
          </div>

          <h1>
            My Appointments
          </h1>

          <p>
            View your scheduled healthcare appointments.
          </p>

        </div>


        {/* Loading */}
        {loading && (
          <div className="appointment-empty">
            <div className="empty-icon">⏳</div>

            <h2>
              Loading appointments...
            </h2>

            <p>
              Please wait while we fetch your appointments.
            </p>
          </div>
        )}


        {/* Error */}
        {error && (
          <div className="appointment-error">

            <h2>
              ❌ Unable to Load Appointments
            </h2>

            <p>
              {error}
            </p>

          </div>
        )}


        {/* Empty */}
        {!loading &&
          !error &&
          appointments.length === 0 && (
            <div className="appointment-empty">

              <div className="empty-icon">
                📅
              </div>

              <h2>
                No Appointments
              </h2>

              <p>
                You don't have any booked appointments yet.
              </p>

            </div>
          )}


        {/* Appointment List */}
        {!loading &&
          !error &&
          appointments.length > 0 && (
            <div className="appointments-list">

              {appointments.map((appointment) => (
                <div
                  className="appointment-history-card"
                  key={appointment.id}
                >

                  {/* Top */}
                  <div className="appointment-card-top">

                    <div>
                      <span>
                        Appointment ID
                      </span>

                      <strong>
                        #{appointment.id}
                      </strong>
                    </div>

                    <div className="status-badge">
                      {appointment.status}
                    </div>

                  </div>


                  {/* Details */}
                  <div className="appointment-details">

                    <div>
                      <span>
                        Department
                      </span>

                      <strong>
                        {appointment.department}
                      </strong>
                    </div>


                    <div>
                      <span>
                        Doctor
                      </span>

                      <strong>
                        {appointment.doctor_type}
                      </strong>
                    </div>


                    <div>
                      <span>
                        Date
                      </span>

                      <strong>
                        {appointment.appointment_date}
                      </strong>
                    </div>


                    <div>
                      <span>
                        Time
                      </span>

                      <strong>
                        {appointment.appointment_time}
                      </strong>
                    </div>

                  </div>

                </div>
              ))}

            </div>
          )}

      </main>

    </div>
  );
}

export default MyAppointments;