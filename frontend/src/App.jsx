import API from "./api";
import { useState, useEffect } from "react";
import "./App.css";
import heroImg from "./assets/hero.jpg";
import Admin from "./Admin";

function App() {
  const [showAdmin, setShowAdmin] = useState(false);
  const [touristName, setTouristName] = useState("");
  const [mobile, setMobile] = useState("");
  const [emergencyContact, setEmergencyContact] = useState("");
  const [destination, setDestination] = useState("");
  const [saved, setSaved] = useState(false);
  const [disasterAlerts, setDisasterAlerts] = useState([]);
  const [incidentType, setIncidentType] = useState("");
const [incidentLocation, setIncidentLocation] = useState("");
const [incidentDescription, setIncidentDescription] = useState("");
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [nearbyServices, setNearbyServices] = useState([]);
  const [nearbyLoading, setNearbyLoading] = useState(false);
  useEffect(() =>{
  const savedDetails = JSON.parse(localStorage.getItem("touristDetails"));

  if (savedDetails) {
    setTouristName(savedDetails.touristName);
    setMobile(savedDetails.mobile);
    setEmergencyContact(savedDetails.emergencyContact);
    setDestination(savedDetails.destination);
  }
}, []);
useEffect(() => {
  fetch(`${API}/api/disasters/active`)
    .then((response) => response.json())
    .then((data) => setDisasterAlerts(data))
    .catch((error) =>
      console.error("Disaster Alerts Error:", error)
    );
}, []);
const getWeather = async () => {
  setWeatherLoading(true);
  if (!navigator.geolocation) {
  alert("Location is not supported by this browser.");
  setWeatherLoading(false);
  return;
}

navigator.geolocation.getCurrentPosition(
  async (position) => {
    const { latitude, longitude } = position.coords;
    alert(
  "Latitude: " + latitude +
  "\nLongitude: " + longitude +
  "\nAccuracy: " + position.coords.accuracy + " meters"
);

  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,weather_code`
    );

    const data = await response.json();

    setWeather({
      temperature: data.current.temperature_2m,
      wind: data.current.wind_speed_10m,
      code: data.current.weather_code,
    });
    if (data.current.weather_code >= 95) {
  alert("⛈️ Thunderstorm Alert!\n\nPlease stay indoors and avoid unnecessary travel.");
} else if (
  data.current.weather_code === 65 ||
  data.current.weather_code === 82
) {
  alert("🌧️ Heavy Rain Alert!\n\nPlease travel carefully and avoid risky areas.");
} else if (
  data.current.weather_code >= 71 &&
  data.current.weather_code <= 77
) {
  alert("❄️ Snowfall Alert!\n\nRoads may be slippery. Please travel carefully.");
} else if (
  data.current.weather_code === 85 ||
  data.current.weather_code === 86
) {
  alert("❄️ Snow Shower Alert!\n\nPlease travel carefully.");
} else if (
  data.current.weather_code === 45 ||
  data.current.weather_code === 48
) {
  alert("🌫️ Fog Alert!\n\nVisibility may be low. Please drive carefully.");
} else if (data.current.wind_speed_10m >= 40) {
  alert("💨 Strong Wind Alert!\n\nPlease be careful while travelling.");
}
    alert(
  `🌤️ Current Weather\n\nTemperature: ${data.current.temperature_2m}°C\nWind Speed: ${data.current.wind_speed_10m} km/h`
);
  } catch (error) {
    alert("Unable to get weather information.");
  } finally {
    setWeatherLoading(false);
  }
});
};
const getNearbyServices = () => {
  if (!navigator.geolocation) {
    alert("Location is not supported by this browser.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;

      const choice = window.prompt(
        "🚑 Nearby Emergency Services\n\n" +
        "1 - Hospital\n" +
        "2 - Police Station\n" +
        "3 - Fire Station\n\n" +
        "Enter 1, 2 or 3:"
      );

      let service = "";

      if (choice === "1") {
        service = "hospital";
      } else if (choice === "2") {
        service = "police station";
      } else if (choice === "3") {
        service = "fire station";
      } else {
        alert("Please enter 1, 2 or 3.");
        return;
      }

      window.open(
        `https://www.google.com/maps/search/${encodeURIComponent(
          service
        )}/@${latitude},${longitude},14z`,
        "_blank"
      );
    },
    () => {
      alert("Please allow location access.");
    }
  );
};
  const getLocation = () => {
    if (!navigator.geolocation) {
      alert("Location is not supported by this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
  const { latitude, longitude } = position.coords;

  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
    );

    const data = await response.json();

    const locationName =
      data.display_name || "Location name not found";

    const openMap = confirm(
      `📍 Your Location:\n\n${locationName}\n\nWould you like to view your Location on Google Map?`
    );

    if (openMap) {
      window.open(
        `https://www.google.com/maps?q=${latitude},${longitude}`,
        "_blank"
      );
    }
  } catch (error) {
    alert("Location name find nahi ho paya.");
  }
},
      () => {
        alert("Please allow location access to find your location.");
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0
      }
    );
  };
  if (showAdmin) {
  return <Admin />;
}
  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          🏔️ <span>Himachal Tourist Safety</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#emergency">Emergency</a>
          <a href="#safety">Safety Tips</a>
          <a href="#tourist">Tourist Details</a>
          <a href="#contact">Contact</a>

<button onClick={() => setShowAdmin(true)}>
  Admin
</button>

        </div>

        <button className="nav-location" onClick={getLocation}>📍 My Location</button>
      </nav>

      {/* Hero */}
      <section className="hero" id="home">
        <img src={heroImg} alt="Himachal Pradesh Mountains" className="hero-image" />

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <div className="welcome">🏔️ WELCOME TO HIMACHAL PRADESH</div>

          <h1>
            Travel Safe.
            <br />
            <span>Explore Fearlessly.</span>
          </h1>

          <p>
            Your smart safety companion for travelling across the
            beautiful mountains of Himachal Pradesh.
          </p>

          <div className="hero-buttons">
            <button
          className="sos-btn"
          onClick={async () => {
  const confirmCall = window.confirm(
    "SOS Emergency\n\nDo you want to send an SOS request and call Emergency Services?"
  );

  if (confirmCall) {
    const name = window.prompt("Enter your name:");
    const phone = window.prompt("Enter your phone number:");

    if (!name || !phone) {
      alert("Please enter your name and phone number.");
      return;
    }

    let location = "Location not available";

    try {
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });

      location = `${position.coords.latitude}, ${position.coords.longitude}`;
    } catch (error) {
      console.log("Location unavailable");
    }

    try {
      const response = await fetch("https://himachal-tourist-safety-system-new.onrender.com/api/sos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, phone, location })
      });

      if (!response.ok) {
        throw new Error("SOS request failed");
      }

      alert("SOS request sent successfully!");
    } catch (error) {
      alert("SOS request could not be sent. Please try again.");
    }

    //window.location.href = "tel:112";
  }
}}
           >
            <span className="phone-icon">☎</span>
            <strong>SOS Emergency</strong>
              <small>Get immediate help</small>
            </button>
            <button
            className="location-btn"
            onClick={getWeather}
            >
           🌦️
           <strong>Check Weather</strong>
           <small>Current weather</small>
           </button>

            <button className="location-btn" onClick={getLocation}>
              📍 <strong>My Location</strong>
              <small>Find your current location</small>
            </button>
            </div>

<button
  className="location-btn"
  onClick={getNearbyServices}
>
  🚑
  <strong>Nearby Help</strong>
  <small>Find nearby services</small>
</button>

</div>
          {/* Safety Info Bar */}
        <div className="info-bar">
          <div>
            🛡️
            <span>
              <strong>Tourist Safety</strong>
              <small>Our Priority</small>
            </span>
          </div>

          <div>
            👥
            <span>
              <strong>24/7 Support</strong>
              <small>Emergency Services</small>
            </span>
          </div>

          <div>
            📍
            <span>
              <strong>Himachal Pradesh</strong>
              <small>Safe & Secure Travel</small>
            </span>
          </div>
        </div>
      </section>

      {/* Emergency Services */}
      <section className="emergency-section" id="emergency">
        <p className="section-label">QUICK HELP</p>

        <h2>Emergency Services</h2>

        <p className="section-subtitle">
          Get immediate help when you need it.
        </p>

        <div className="emergency-cards">

          <div className="service-card police">
            <div className="service-icon">👮</div>
            <h3>Police</h3>
            <p>Contact police for immediate assistance.</p>
            <a
            href="tel:112"
            onClick={(e) => {
            const confirmCall = window.confirm(
              "🚔 Police Emergency\n\nDo you want to call the police?"
             );

              if (!confirmCall) {
             e.preventDefault();
              }
               }}
                 > 
              📞 Call Police <small>112</small> 
              </a>
          </div>

          <div className="service-card ambulance">
            <div className="service-icon">🚑</div>
            <h3>Ambulance</h3>
            <p>Get medical emergency assistance quickly.</p>
            <a
            href="tel:108"
            onClick={(e) => {
            const confirmCall = window.confirm(
             "🚑 Ambulance Emergency\n\nDo you want to call the ambulance?"
             );

            if (!confirmCall) {
             e.preventDefault();
             }
            }}
            >
           📞 Call Ambulance <small>108</small>
           </a>
          </div>

          <div className="service-card fire">
            <div className="service-icon">🚒</div>
            <h3>Fire & Rescue</h3>
            <p>Report fire or rescue emergencies.</p>
            <a
            href="tel:101"
            onClick={(e) => {
            const confirmCall = window.confirm(
             "🚒 Fire Emergency\n\nDo you want to call the fire service?"
            );

            if (!confirmCall) {
            e.preventDefault();
            }
            }}
            >
            📞 Call Fire Service <small>101</small> 
            </a>
          </div>

          <div className="service-card tourist">
            <div className="service-icon">🧑‍💼</div>
            <h3>Tourist Help</h3>
            <p>Get help and information during your trip.</p>
            <a
            href="tel:1363"
            onClick={(e) => {
             const confirmCall = window.confirm(
            "🏔️ Tourist Help\n\nDo you want to call tourist assistance?"
             );

            if (!confirmCall) {
            e.preventDefault();
            }
            }}
            >
            📞 Get Help <small>1363</small> 
            </a>
          </div>

        </div>
      </section>

      {/* Safety Tips */}
      <section className="safety-section" id="safety">
        <p className="section-label">TRAVEL SMART</p>
        <h2>Safety Tips</h2>

        <div className="tips">
          <div>🏔️ <strong>Check weather before travelling</strong></div>
          <div>📱 <strong>Keep your phone charged</strong></div>
          <div>🗺️ <strong>Share your travel route</strong></div>
          <div>🚗 <strong>Drive carefully in mountain areas</strong></div>
        </div>
      </section>

      {/* Tourist Details */}
<section className="tourist-section" id="tourist">
  <p className="section-label">TRAVELLER INFORMATION</p>
  <h2>Tourist Details</h2>
  <p className="section-subtitle">
    Keep your basic travel information safe and accessible.
  </p>

  <div className="tourist-form">
    <input
  type="text"
  placeholder="Tourist Name"
  value={touristName}
  onChange={(e) => setTouristName(e.target.value)}
/>
    <input
  type="tel"
  placeholder="Mobile Number"
  value={mobile}
  onChange={(e) => setMobile(e.target.value)}
/>
    <input
  type="tel"
  placeholder="Emergency Contact Number"
  value={emergencyContact}
  onChange={(e) => setEmergencyContact(e.target.value)}
/>
    <input
  type="text"
  placeholder="Destination"
  value={destination}
  onChange={(e) => setDestination(e.target.value)}
/>

    <button
  type="button"
  onClick={async () => {
  if (!touristName || !mobile) {
    alert("Please enter Tourist Name and Mobile Number.");
    return;
  }

  try {
    const response = await fetch(`${API}/api/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        tourist_name: touristName,
        mobile: mobile,
        emergency_contact: emergencyContact,
        destination: destination
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Registration failed");
    }

    setSaved(true);
    alert("Tourist details saved successfully!");

  } catch (error) {
  console.error("Tourist Registration Error:", error);
  alert("Registration Error: " + error.message);
}
}}
>
  Save Tourist Details
</button>
<button
  type="button"
  onClick={() => {
    localStorage.removeItem("touristDetails");
    setTouristName("");
    setMobile("");
    setEmergencyContact("");
    setDestination("");
    setSaved(false);
  }}
>
  Clear Tourist Details
</button>
<button
  type="button"
  onClick={() => {
    if (!emergencyContact) {
      alert("Please enter an emergency contact number first.");
      return;
    }

    const confirmCall = window.confirm(
      "📞 Emergency Contact\n\nDo you want to open the dialer?"
    );

    if (confirmCall) {
      window.location.href = `tel:${emergencyContact}`;
    }
  }}
>
  📞 Call Emergency Contact
</button>
{saved && (
  <p style={{ color: "green", fontWeight: "bold", marginTop: "10px" }}>
    ✅ Tourist details saved successfully!
  </p>
)}
  </div>
</section>
{/* Disaster Alerts Section */}
<section className="tourist-section" id="disaster-alerts">

  <p className="section-label">SAFETY WARNINGS</p>

  <h2>Disaster Alerts</h2>

  <p className="section-subtitle">
    Stay informed about weather and disaster warnings in Himachal Pradesh.
  </p>

  {disasterAlerts.length === 0 ? (
    <p>No active disaster alerts at the moment.</p>
  ) : (
    disasterAlerts.map((alert) => (
      <div className="admin-card" key={alert.id}>

        <h3>{alert.alert_type}</h3>

        <p>
          <strong>Location:</strong> {alert.location}
        </p>

        <p>
          <strong>Severity:</strong>{" "}
          <span
            style={{
              color:
                alert.severity === "High"
                  ? "red"
                  : alert.severity === "Medium"
                  ? "orange"
                  : "green",
              fontWeight: "bold"
            }}
          >
            {alert.severity}
          </span>
        </p>

        <p>
          <strong>Description:</strong> {alert.description}
        </p>

        <p>
          <strong>Alert Date:</strong> {alert.alert_date}
        </p>

      </div>
    ))
  )}

</section>
{/* Incident Report Section */}
<section className="tourist-section" id="incident">
  <p className="section-label">REPORT AN INCIDENT</p>
  <h2>Incident Report</h2>
  <p className="section-subtitle">
    Report any accident or emergency during your journey.
  </p>

  <div className="tourist-form">

    <select
      value={incidentType}
      onChange={(e) => setIncidentType(e.target.value)}
    >
      <option value="">Select Incident Type</option>
      <option value="Road Accident">Road Accident</option>
      <option value="Medical Emergency">Medical Emergency</option>
      <option value="Lost Person">Lost Person</option>
      <option value="Landslide">Landslide</option>
      <option value="Other">Other</option>
    </select>

    <input
      type="text"
      placeholder="Incident Location"
      value={incidentLocation}
      onChange={(e) => setIncidentLocation(e.target.value)}
    />

    <textarea
      placeholder="Describe the incident..."
      value={incidentDescription}
      onChange={(e) => setIncidentDescription(e.target.value)}
    />

    <button
      type="button"
      onClick={async () => {
        if (!touristName || !mobile || !incidentType ||
            !incidentLocation || !incidentDescription) {
          alert("Please fill all incident report details.");
          return;
        }

        try {
          const response = await fetch(
            `${API}/api/incidents`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify({
                name: touristName,
                phone: mobile,
                incident_type: incidentType,
                location: incidentLocation,
                description: incidentDescription
              })
            }
          );

          const data = await response.json();

          if (!response.ok) {
            throw new Error(data.message || "Report failed");
          }

          alert("Incident report submitted successfully!");

          setIncidentType("");
          setIncidentLocation("");
          setIncidentDescription("");

        } catch (error) {
          alert("Unable to submit incident report. Please try again.");
        }
      }}
    >
      Submit Incident Report
    </button>

  </div>
</section>

      {/* Contact */}
      <section className="contact-section" id="contact">
        <h2>Need Help?</h2>
        <p>Stay safe while exploring the beautiful mountains of Himachal Pradesh.</p>
      </section>

    </div>
  );
}

export default App;