import { useState } from "react";
import "../App.css";

function Appointment({ onBack }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("General Medicine");
  const [doctorType, setDoctorType] = useState("General Physician");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");

  const bookAppointment = async (e) => {
    e.preventDefault();

    setMessage("");

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/appointments",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            patient_name: name,
            patient_email: email,
            department: department,
            doctor_type: doctorType,
            appointment_date: date,
            appointment_time: time,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Appointment booking failed"
        );
      }

      setMessage(
        `✅ Appointment booked successfully! ${
          data.appointment_id
            ? `Appointment ID: ${data.appointment_id}`
            : ""
        }`
      );

      setName("");
      setEmail("");
      setDate("");
      setTime("");

    } catch (error) {
      setMessage(`❌ ${error.message}`);
    }
  };

  return (
    <div className="appointment-page">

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
      <main className="appointment-container">

        <div className="appointment-header">

          <div className="appointment-icon">
            📅
          </div>

          <h1>
            Book an Appointment
          </h1>

          <p>
            Schedule an appointment with the appropriate
            healthcare department.
          </p>

        </div>


        {/* Appointment Card */}
        <div className="appointment-card">

          <form onSubmit={bookAppointment}>

            <div className="form-group">

              <label>
                Patient Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                required
              />

            </div>


            <div className="form-group">

              <label>
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                required
              />

            </div>


            <div className="form-group">

              <label>
                Department
              </label>

              <select
                value={department}
                onChange={(e) =>
                  setDepartment(e.target.value)
                }
              >
                <option>
                  General Medicine
                </option>

                <option>
                  Cardiology
                </option>

                <option>
                  Pulmonology
                </option>

                <option>
                  Gastroenterology
                </option>

                <option>
                  Dermatology
                </option>
              </select>

            </div>


            <div className="form-group">

              <label>
                Doctor Type
              </label>

              <select
                value={doctorType}
                onChange={(e) =>
                  setDoctorType(e.target.value)
                }
              >
                <option>
                  General Physician
                </option>

                <option>
                  Cardiologist
                </option>

                <option>
                  Pulmonologist
                </option>

                <option>
                  Gastroenterologist
                </option>

                <option>
                  Dermatologist
                </option>
              </select>

            </div>


            {/* Date + Time */}
            <div className="appointment-row">

              <div className="form-group">

                <label>
                  Date
                </label>

                <input
                  type="date"
                  value={date}
                  onChange={(e) =>
                    setDate(e.target.value)
                  }
                  required
                />

              </div>


              <div className="form-group">

                <label>
                  Time
                </label>

                <input
                  type="time"
                  value={time}
                  onChange={(e) =>
                    setTime(e.target.value)
                  }
                  required
                />

              </div>

            </div>


            <button
              type="submit"
              className="appointment-button"
            >
              📅 Book Appointment
            </button>

          </form>


          {message && (
            <div
              className={`appointment-message ${
                message.startsWith("✅")
                  ? "success"
                  : "error"
              }`}
            >
              {message}
            </div>
          )}

        </div>

      </main>

    </div>
  );
}

export default Appointment;