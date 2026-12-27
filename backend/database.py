import sqlite3

def create_database():
    conn = sqlite3.connect("database.db")
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS tourists (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            tourist_name TEXT NOT NULL,
            mobile TEXT NOT NULL,
            emergency_contact TEXT,
            destination TEXT,
registration_date TEXT DEFAULT CURRENT_TIMESTAMP
        )
    """)
    columns = [row[1] for row in cursor.execute(
        "PRAGMA table_info(tourists)"
    ).fetchall()]

    if "registration_date" not in columns:
        cursor.execute("""
            ALTER TABLE tourists
            ADD COLUMN registration_date TEXT
        """)

    cursor.execute("""
        UPDATE tourists
        SET registration_date = CURRENT_TIMESTAMP
        WHERE registration_date IS NULL
    """)

    conn.commit()
    conn.close()

    print("Database created successfully!")

if __name__ == "__main__":
    create_database()