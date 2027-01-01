import API from "./api";
import React, { useState, useEffect } from "react";
import "./Admin.css";

function Admin() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [sosRequests, setSosRequests] = useState([]);
  const [tourists, setTourists] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [disasters, setDisasters] = useState([]);
  const [expiryHours, setExpiryHours] = useState("24");
  const [alertType, setAlertType] = useState("");
  const [alertLocation, setAlertLocation] = useState("");
  const [alertSeverity, setAlertSeverity] = useState("");
  const [alertDescription, setAlertDescription] = useState("");
  const [searchTourist, setSearchTourist] = useState("");

  // Fetch Dashboard Data
  const fetchDashboardData = () => {
    fetch(`${API}/api/sos`)
      .then((response) => response.json())
      .then((data) => setSosRequests(data))
      .catch((error) => console.error("SOS Fetch Error:", error));

    fetch(`${API}/api/tourists`)
      .then((response) => response.json())
      .then((data) => setTourists(data))
      .catch((error) => console.error("Tourist Fetch Error:", error));

    fetch(`${API}/api/incidents`)
      .then((response) => response.json())
      .then((data) => setIncidents(data))
      .catch((error) => console.error("Incident Fetch Error:", error));

    fetch(`${API}/api/disasters`)
      .then((response) => response.json())
      .then((data) => setDisasters(data))
      .catch((error) => console.error("Disaster Fetch Error:", error));
  };

  useEffect(() => {
    if (loggedIn) {
      fetchDashboardData();
    }
  }, [loggedIn]);

  // Login
  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "admin123") {
      setLoggedIn(true);
    } else {
      alert("Invalid Username or Password!");
    }
  };

  // Login Screen
  if (!loggedIn) {
    return (
      <div className="admin-login">
        <form onSubmit={handleLogin}>
          <h2>Admin Login</h2>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>

          <button
            type="button"
            onClick={() => window.location.reload()}
          >
            Back to Home
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <h1>Himachal Tourist Safety</h1>

      <button
        type="button"
        onClick={() => {
          fetchDashboardData();
          alert("Dashboard refreshed successfully!");
        }}
      >
        🔄 Refresh Dashboard
      </button>

      <h2>Admin Dashboard</h2>

      {/* Dashboard Cards */}
      <div className="admin-cards">
        <div className="admin-card">
          <h3>Total Tourists</h3>
          <h1>{tourists.length}</h1>
        </div>

        <div className="admin-card">
          <h3>SOS Requests</h3>
          <h1>{sosRequests.length}</h1>
        </div>

        <div className="admin-card">
          <h3>Incident Reports</h3>
          <h1>{incidents.length}</h1>
        </div>

        <div className="admin-card">
          <h3>Disaster Alerts</h3>
          <h1>{disasters.length}</h1>
        </div>
      </div>

      {/* Add Disaster Alert Form */}
      <h2>Add Disaster Alert</h2>

      <div className="admin-card">
        <select
          value={alertType}
          onChange={(e) => setAlertType(e.target.value)}
        >
          <option value="">Select Alert Type</option>
          <option value="Heavy Rain">Heavy Rain</option>
          <option value="Landslide">Landslide</option>
          <option value="Snowfall">Snowfall</option>
          <option value="Flood">Flood</option>
          <option value="Other">Other</option>
        </select>

        <input
          type="text"
          placeholder="Enter Location"
          value={alertLocation}
          onChange={(e) => setAlertLocation(e.target.value)}
        />

        <select
          value={alertSeverity}
          onChange={(e) => setAlertSeverity(e.target.value)}
        >
          <option value="">Select Severity</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <textarea
          placeholder="Enter Alert Description"
          value={alertDescription}
          onChange={(e) => setAlertDescription(e.target.value)}
        />

        <select
          value={expiryHours}
          onChange={(e) => setExpiryHours(e.target.value)}
        >
          <option value="24">24 Hours</option>
          <option value="72">3 Days</option>
          <option value="168">7 Days</option>
        </select>

        <button
          type="button"
          onClick={async () => {
            if (!alertType || !alertLocation || !alertSeverity) {
              alert("Please fill all required fields!");
              return;
            }

            try {
              const response = await fetch(
                `${API}/api/disasters`,
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json"
                  },
                  body: JSON.stringify({
                    alert_type: alertType,
                    location: alertLocation,
                    severity: alertSeverity,
                    description: alertDescription,
                    expiry_hours: Number(expiryHours)
                  })
                }
              );

              const data = await response.json();

              if (!response.ok) {
                throw new Error(data.message || "Alert submission failed");
              }

              alert("Disaster Alert added successfully!");

              setAlertType("");
              setAlertLocation("");
              setAlertSeverity("");
              setAlertDescription("");
              setExpiryHours("24");

              fetchDashboardData();

            } catch (error) {
              console.error(error);
              alert("Unable to add Disaster Alert!");
            }
          }}
        >
          Add Disaster Alert
        </button>
      </div>

      {/* Active Disaster Alerts */}
      <h2>Active Disaster Alerts</h2>

      {disasters.length === 0 ? (
        <p>No disaster alerts available.</p>
      ) : (
        disasters.map((item) => (
          <div className="admin-card" key={item.id}>
            <h3>{item.alert_type}</h3>
            <p>Location: {item.location}</p>
            <p>Severity: {item.severity}</p>
            <p>Description: {item.description}</p>
            <p>Alert Date: {item.alert_date}</p>
            <p>Expires At: {item.expires_at}</p>

            <button
              onClick={async () => {
                if (!window.confirm("Are you sure you want to delete this alert?")) return;

                try {
                  const response = await fetch(
                    `${API}/api/disasters/${item.id}`,
                    { method: "DELETE" }
                  );

                  if (!response.ok) {
                    throw new Error("Delete failed");
                  }

                  setDisasters((prev) =>
                    prev.filter((alert) => alert.id !== item.id)
                  );

                  alert("Disaster Alert deleted successfully!");
                } catch (error) {
                  console.error(error);
                  alert("Unable to delete alert!");
                }
              }}
            >
              Delete Alert
            </button>
          </div>
        ))
      )}

      {/* Incident Reports */}
      <h2>Incident Reports</h2>

      {incidents.length === 0 ? (
        <p>No incident reports yet.</p>
      ) : (
        incidents.map((item) => (
          <div className="admin-card" key={item.id}>
            <h3>{item.incident_type}</h3>
            <p>Name: {item.name}</p>
            <p>Phone: {item.phone}</p>
            <p>Location: {item.location}</p>
            <p>Description: {item.description}</p>

            <p>
              Status:{" "}
              <span
                style={{
                  color: item.status === "Resolved" ? "green" : "orange",
                  fontWeight: "bold"
                }}
              >
                {item.status || "Pending"}
              </span>
            </p>

            <p>Report Date: {item.report_date}</p>

            {item.status !== "Resolved" && (
              <button
                onClick={async () => {
                  try {
                    const response = await fetch(
                      `${API}/api/incidents/${item.id}`,
                      {
                        method: "PUT",
                        headers: {
                          "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                          status: "Resolved"
                        })
                      }
                    );

                    if (!response.ok) {
                      throw new Error("Update failed");
                    }

                    setIncidents((prev) =>
                      prev.map((incident) =>
                        incident.id === item.id
                          ? { ...incident, status: "Resolved" }
                          : incident
                      )
                    );

                    alert("Incident marked as Resolved!");
                  } catch (error) {
                    console.error(error);
                    alert("Incident status update failed!");
                  }
                }}
              >
                Mark as Resolved
              </button>
            )}

            {/* Delete Incident */}
            <button
              onClick={async () => {
                if (!window.confirm("Are you sure you want to delete this incident report?")) return;

                try {
                  const response = await fetch(
                    `${API}/api/incidents/${item.id}`,
                    { method: "DELETE" }
                  );

                  if (!response.ok) {
                    throw new Error("Delete failed");
                  }

                  setIncidents((prev) =>
                    prev.filter((incident) => incident.id !== item.id)
                  );

                  alert("Incident report deleted successfully!");
                } catch (error) {
                  console.error(error);
                  alert("Unable to delete incident report!");
                }
              }}
            >
              Delete Incident
            </button>
          </div>
        ))
      )}

      {/* Registered Tourists */}
      <h2>Registered Tourists</h2>

      <input
        type="text"
        placeholder="Search by name, mobile or destination..."
        value={searchTourist}
        onChange={(e) => setSearchTourist(e.target.value)}
      />

      {tourists.length === 0 ? (
        <p>No tourists registered yet.</p>
      ) : (
        tourists
          .filter((tourist) => {
            const search = searchTourist.toLowerCase();

            return (
              (tourist.tourist_name || "").toLowerCase().includes(search) ||
              (tourist.mobile || "").toLowerCase().includes(search) ||
              (tourist.destination || "").toLowerCase().includes(search)
            );
          })
          .map((tourist) => (
            <div className="admin-card" key={tourist.id}>
              <h3>{tourist.tourist_name}</h3>
              <p>Mobile: {tourist.mobile}</p>
              <p>Emergency Contact: {tourist.emergency_contact}</p>
              <p>Destination: {tourist.destination}</p>

              <p>
                Registration Date:{" "}
                {tourist.registration_date || "Not available"}
              </p>

              <button
                onClick={async () => {
                  const confirmDelete = window.confirm(
                    `Are you sure you want to delete ${tourist.tourist_name}?`
                  );

                  if (!confirmDelete) return;

                  try {
                    const response = await fetch(
                      `${API}/api/tourists/${tourist.id}`,
                      { method: "DELETE" }
                    );

                    const data = await response.json();

                    if (!response.ok) {
                      throw new Error(data.message || "Delete failed");
                    }

                    setTourists((prev) =>
                      prev.filter((item) => item.id !== tourist.id)
                    );

                    alert("Tourist deleted successfully!");
                  } catch (error) {
                    console.error(error);
                    alert("Tourist could not be deleted. Please try again.");
                  }
                }}
              >
                Delete Tourist
              </button>
            </div>
          ))
      )}

      {/* SOS Emergency Requests */}
      <h2>SOS Emergency Requests</h2>

      {sosRequests.length === 0 ? (
        <p>No SOS requests found.</p>
      ) : (
        sosRequests.map((item) => (
          <div className="admin-card" key={item.id}>
            <h3>{item.name}</h3>
            <p>Phone: {item.phone}</p>
            <p>Location: {item.location}</p>

            <p>
              Status:{" "}
              <span
                style={{
                  color: item.status === "Resolved" ? "green" : "orange",
                  fontWeight: "bold"
                }}
              >
                {item.status || "Pending"}
              </span>
            </p>

            {item.status !== "Resolved" && (
              <button
                onClick={async () => {
                  try {
                    const response = await fetch(
                      `${API}/api/sos/${item.id}`,
                      {
                        method: "PUT",
                        headers: {
                          "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                          status: "Resolved"
                        })
                      }
                    );

                    if (!response.ok) {
                      throw new Error("Update failed");
                    }

                    setSosRequests((prev) =>
                      prev.map((sos) =>
                        sos.id === item.id
                          ? { ...sos, status: "Resolved" }
                          : sos
                      )
                    );

                    alert("SOS marked as Resolved!");
                  } catch (error) {
                    console.error(error);
                    alert("Status update failed!");
                  }
                }}
              >
                Mark as Resolved
              </button>
            )}

            {/* Delete SOS */}
            <button
              onClick={async () => {
                if (!window.confirm("Delete this SOS request?")) return;

                try {
                  const response = await fetch(
                    `${API}/api/sos/${item.id}`,
                    { method: "DELETE" }
                  );

                  if (!response.ok) {
                    throw new Error("Delete failed");
                  }

                  setSosRequests((prev) =>
                    prev.filter((sos) => sos.id !== item.id)
                  );

                  alert("SOS request deleted successfully!");
                } catch (error) {
                  console.error(error);
                  alert("Unable to delete SOS request!");
                }
              }}
            >
              Delete SOS
            </button>
          </div>
        ))
      )}

      {/* Bottom Navigation Buttons */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          marginTop: "30px",
          padding: "20px"
        }}
      >
        <button onClick={() => window.location.reload()}>
          Back to Home
        </button>

        <button
          onClick={() => {
            setLoggedIn(false);
            setUsername("");
            setPassword("");
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Admin;