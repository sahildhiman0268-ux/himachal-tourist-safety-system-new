from flask import Flask, jsonify, request
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app)


# Database Connection
def get_db_connection():
    conn = sqlite3.connect("database.db")
    conn.row_factory = sqlite3.Row
    return conn


# Create Tourists Table
def create_tourists_table():
    conn = get_db_connection()

    conn.execute("""
        CREATE TABLE IF NOT EXISTS tourists (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            tourist_name TEXT NOT NULL,
            mobile TEXT NOT NULL,
            emergency_contact TEXT,
            destination TEXT,
            registration_date TEXT DEFAULT CURRENT_TIMESTAMP
        )
    """)

    conn.commit()
    conn.close()


create_tourists_table()


# Create SOS Table
def create_sos_table():
    conn = get_db_connection()

    conn.execute("""
        CREATE TABLE IF NOT EXISTS sos_requests (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            phone TEXT NOT NULL,
            location TEXT,
            status TEXT DEFAULT 'Pending'
        )
    """)

    conn.commit()
    conn.close()


create_sos_table()


# Create Incident Reports Table
def create_incident_table():
    conn = get_db_connection()

    conn.execute("""
        CREATE TABLE IF NOT EXISTS incident_reports (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            phone TEXT NOT NULL,
            incident_type TEXT NOT NULL,
            location TEXT,
            description TEXT,
            status TEXT DEFAULT 'Pending',
            report_date TEXT DEFAULT CURRENT_TIMESTAMP
        )
    """)

    conn.commit()
    conn.close()


create_incident_table()


# Create Disaster Alerts Table
def create_disaster_table():
    conn = get_db_connection()

    conn.execute("""
        CREATE TABLE IF NOT EXISTS disaster_alerts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            alert_type TEXT NOT NULL,
            location TEXT NOT NULL,
            severity TEXT NOT NULL,
            description TEXT,
            alert_date TEXT DEFAULT CURRENT_TIMESTAMP,
            expires_at TEXT
        )
    """)

    columns = [
        row[1] for row in conn.execute(
            "PRAGMA table_info(disaster_alerts)"
        ).fetchall()
    ]

    if "expires_at" not in columns:
        conn.execute(
            "ALTER TABLE disaster_alerts ADD COLUMN expires_at TEXT"
        )

    conn.execute("""
        UPDATE disaster_alerts
        SET expires_at = datetime('now', '+24 hours')
        WHERE expires_at IS NULL
    """)

    conn.commit()
    conn.close()


create_disaster_table()


# Home API
@app.route('/')
def home():
    return jsonify({
        "message": "Himachal Tourist Safety Backend is Running!"
    })


# Health Check API
@app.route('/api/health')
def health():
    return jsonify({
        "status": "success",
        "message": "Backend is working properly"
    })


# Tourist Registration API
@app.route('/api/register', methods=['POST'])
def register_tourist():
    data = request.get_json()

    if not data:
        return jsonify({
            "status": "error",
            "message": "Invalid request data"
        }), 400

    tourist_name = data.get("tourist_name")
    mobile = data.get("mobile")
    emergency_contact = data.get("emergency_contact")
    destination = data.get("destination")

    if not tourist_name or not mobile:
        return jsonify({
            "status": "error",
            "message": "Tourist name and mobile are required"
        }), 400

    conn = get_db_connection()

    conn.execute("""
        INSERT INTO tourists
        (tourist_name, mobile, emergency_contact, destination)
        VALUES (?, ?, ?, ?)
    """, (
        tourist_name,
        mobile,
        emergency_contact,
        destination
    ))

    conn.commit()
    conn.close()

    return jsonify({
        "status": "success",
        "message": "Tourist registered successfully!"
    }), 201


# Get All Tourists API
@app.route('/api/tourists', methods=['GET'])
def get_tourists():
    conn = get_db_connection()

    tourists = conn.execute(
        "SELECT * FROM tourists ORDER BY id DESC"
    ).fetchall()

    conn.close()

    return jsonify([dict(row) for row in tourists])


# Delete Tourist API
@app.route('/api/tourists/<int:tourist_id>', methods=['DELETE'])
def delete_tourist(tourist_id):
    conn = get_db_connection()

    cursor = conn.execute(
        "DELETE FROM tourists WHERE id = ?",
        (tourist_id,)
    )

    conn.commit()
    deleted = cursor.rowcount
    conn.close()

    if deleted == 0:
        return jsonify({
            "status": "error",
            "message": "Tourist not found"
        }), 404

    return jsonify({
        "status": "success",
        "message": "Tourist deleted successfully"
    })


# Submit SOS Request API
@app.route('/api/sos', methods=['POST'])
def submit_sos():
    data = request.get_json()

    if not data:
        return jsonify({
            "status": "error",
            "message": "Invalid request data"
        }), 400

    name = data.get("name")
    phone = data.get("phone")
    location = data.get("location", "Location not available")

    if not name or not phone:
        return jsonify({
            "status": "error",
            "message": "Name and phone are required"
        }), 400

    conn = get_db_connection()

    cursor = conn.execute("""
        INSERT INTO sos_requests (name, phone, location)
        VALUES (?, ?, ?)
    """, (name, phone, location))

    conn.commit()
    sos_id = cursor.lastrowid
    conn.close()

    return jsonify({
        "status": "success",
        "message": "SOS request saved successfully!",
        "id": sos_id
    }), 201


# Get All SOS Requests API
@app.route('/api/sos', methods=['GET'])
def get_sos_requests():
    conn = get_db_connection()

    requests_data = conn.execute(
        "SELECT * FROM sos_requests ORDER BY id DESC"
    ).fetchall()

    conn.close()

    return jsonify([dict(row) for row in requests_data])


# Update SOS Request Status API
@app.route('/api/sos/<int:sos_id>', methods=['PUT'])
def update_sos_status(sos_id):
    data = request.get_json() or {}
    status = data.get("status")

    if status not in ['Pending', 'Resolved']:
        return jsonify({
            "status": "error",
            "message": "Invalid status"
        }), 400

    conn = get_db_connection()

    cursor = conn.execute(
        "UPDATE sos_requests SET status = ? WHERE id = ?",
        (status, sos_id)
    )

    conn.commit()
    updated = cursor.rowcount
    conn.close()

    if updated == 0:
        return jsonify({
            "status": "error",
            "message": "SOS request not found"
        }), 404

    return jsonify({
        "message": "SOS status updated successfully",
        "status": status
    })


# Delete SOS Request API
@app.route('/api/sos/<int:sos_id>', methods=['DELETE'])
def delete_sos(sos_id):
    conn = get_db_connection()

    cursor = conn.execute(
        "DELETE FROM sos_requests WHERE id = ?",
        (sos_id,)
    )

    conn.commit()
    deleted = cursor.rowcount
    conn.close()

    if deleted == 0:
        return jsonify({
            "status": "error",
            "message": "SOS request not found"
        }), 404

    return jsonify({
        "message": "SOS request deleted successfully"
    }), 200


# Submit Incident Report API
@app.route('/api/incidents', methods=['POST'])
def submit_incident():
    data = request.get_json()

    if not data:
        return jsonify({
            "status": "error",
            "message": "Invalid request data"
        }), 400

    name = data.get("name")
    phone = data.get("phone")
    incident_type = data.get("incident_type")
    location = data.get("location")
    description = data.get("description")

    if not name or not phone or not incident_type:
        return jsonify({
            "status": "error",
            "message": "Name, phone and incident type are required"
        }), 400

    conn = get_db_connection()

    conn.execute("""
        INSERT INTO incident_reports
        (name, phone, incident_type, location, description)
        VALUES (?, ?, ?, ?, ?)
    """, (
        name,
        phone,
        incident_type,
        location,
        description
    ))

    conn.commit()
    conn.close()

    return jsonify({
        "status": "success",
        "message": "Incident reported successfully!"
    }), 201


# Get All Incident Reports API
@app.route('/api/incidents', methods=['GET'])
def get_incidents():
    conn = get_db_connection()

    incidents = conn.execute(
        "SELECT * FROM incident_reports ORDER BY id DESC"
    ).fetchall()

    conn.close()

    return jsonify([dict(row) for row in incidents])


# Update Incident Report Status API
@app.route('/api/incidents/<int:incident_id>', methods=['PUT'])
def update_incident_status(incident_id):
    data = request.get_json() or {}
    status = data.get("status")

    if status not in ["Pending", "Resolved"]:
        return jsonify({
            "status": "error",
            "message": "Invalid status"
        }), 400

    conn = get_db_connection()

    cursor = conn.execute(
        "UPDATE incident_reports SET status = ? WHERE id = ?",
        (status, incident_id)
    )

    conn.commit()
    updated = cursor.rowcount
    conn.close()

    if updated == 0:
        return jsonify({
            "status": "error",
            "message": "Incident not found"
        }), 404

    return jsonify({
        "status": "success",
        "message": "Incident status updated successfully!"
    })


# Delete Incident Report API
@app.route('/api/incidents/<int:incident_id>', methods=['DELETE'])
def delete_incident(incident_id):
    conn = get_db_connection()

    cursor = conn.execute(
        "DELETE FROM incident_reports WHERE id = ?",
        (incident_id,)
    )

    conn.commit()
    deleted = cursor.rowcount
    conn.close()

    if deleted == 0:
        return jsonify({
            "status": "error",
            "message": "Incident not found"
        }), 404

    return jsonify({
        "status": "success",
        "message": "Incident report deleted successfully"
    }), 200


# Submit Disaster Alert API
@app.route('/api/disasters', methods=['POST'])
def submit_disaster():
    data = request.get_json()

    if not data:
        return jsonify({
            "status": "error",
            "message": "Invalid request data"
        }), 400

    alert_type = data.get("alert_type")
    location = data.get("location")
    severity = data.get("severity")
    description = data.get("description")
    expiry_hours = data.get("expiry_hours", 24)

    if type(expiry_hours) is not int or expiry_hours not in [24, 72, 168]:
        return jsonify({
            "status": "error",
            "message": "Invalid expiry duration"
        }), 400

    if not alert_type or not location or not severity:
        return jsonify({
            "status": "error",
            "message": "Required fields are missing"
        }), 400

    conn = get_db_connection()

    conn.execute("""
        INSERT INTO disaster_alerts
        (alert_type, location, severity, description, expires_at)
        VALUES (?, ?, ?, ?, datetime('now', '+' || ? || ' hours'))
    """, (
        alert_type,
        location,
        severity,
        description,
        expiry_hours
    ))

    conn.commit()
    conn.close()

    return jsonify({
        "status": "success",
        "message": "Disaster alert added successfully!"
    }), 201


# Get All Disaster Alerts API (Admin)
@app.route('/api/disasters', methods=['GET'])
def get_disasters():
    conn = get_db_connection()

    disasters = conn.execute(
        "SELECT * FROM disaster_alerts ORDER BY id DESC"
    ).fetchall()

    conn.close()

    return jsonify([dict(row) for row in disasters])


# Get Active Disaster Alerts API (Homepage)
@app.route('/api/disasters/active', methods=['GET'])
def get_active_disasters():
    conn = get_db_connection()

    disasters = conn.execute("""
        SELECT * FROM disaster_alerts
        WHERE expires_at > datetime('now')
        ORDER BY id DESC
    """).fetchall()

    conn.close()

    return jsonify([dict(row) for row in disasters])


# Delete Disaster Alert API
@app.route('/api/disasters/<int:alert_id>', methods=['DELETE'])
def delete_disaster(alert_id):
    conn = get_db_connection()

    cursor = conn.execute(
        "DELETE FROM disaster_alerts WHERE id = ?",
        (alert_id,)
    )

    conn.commit()
    deleted = cursor.rowcount
    conn.close()

    if deleted == 0:
        return jsonify({
            "status": "error",
            "message": "Alert not found"
        }), 404

    return jsonify({
        "status": "success",
        "message": "Disaster alert deleted successfully"
    }), 200


if __name__ == '__main__':
    app.run(debug=True, port=5000)