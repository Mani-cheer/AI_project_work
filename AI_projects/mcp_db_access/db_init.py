import sqlite3
from datetime import datetime, timedelta
import os

DATABASE_PATH = 'batch_db.sqlite'

def create_database():
    """Create SQLite database with Batch_info table"""
    conn = sqlite3.connect(DATABASE_PATH)
    cursor = conn.cursor()
    
    # Create table with specified schema
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS Batch_info (
            Batch_id INTEGER PRIMARY KEY AUTOINCREMENT,
            Batch_date DATE NOT NULL,
            Batch_status CHAR(20) NOT NULL,
            Batch_start TIMESTAMP NOT NULL,
            Batch_end TIMESTAMP
        )
    ''')
    
    conn.commit()
    print(f"✓ Database table created: {DATABASE_PATH}")
    return conn, cursor

def insert_sample_data(conn, cursor):
    """Insert 10 sample records - 9 completed, 1 in-progress"""
    
    # Clear existing data
    cursor.execute('DELETE FROM Batch_info')
    
    base_date = datetime.now()
    
    # Insert 9 completed records
    for i in range(9):
        batch_date = (base_date - timedelta(days=9-i)).date()
        batch_start = datetime(
            batch_date.year, 
            batch_date.month, 
            batch_date.day, 
            9, 0, 0
        )
        batch_end = batch_start + timedelta(hours=2, minutes=30)
        
        cursor.execute('''
            INSERT INTO Batch_info 
            (Batch_date, Batch_status, Batch_start, Batch_end) 
            VALUES (?, ?, ?, ?)
        ''', (batch_date, 'Completed', batch_start, batch_end))
    
    # Insert 1 in-progress record
    batch_date = base_date.date()
    batch_start = datetime(
        batch_date.year, 
        batch_date.month, 
        batch_date.day, 
        9, 0, 0
    )
    cursor.execute('''
        INSERT INTO Batch_info 
        (Batch_date, Batch_status, Batch_start, Batch_end) 
        VALUES (?, ?, ?, ?)
    ''', (batch_date, 'In-progress', batch_start, None))
    
    conn.commit()
    print(f"✓ Inserted 10 sample records (9 Completed, 1 In-progress)")

def verify_data(cursor):
    """Verify inserted data"""
    cursor.execute('SELECT * FROM Batch_info')
    rows = cursor.fetchall()
    
    print(f"\n✓ Total records: {len(rows)}")
    cursor.execute("SELECT Batch_status, COUNT(*) FROM Batch_info GROUP BY Batch_status")
    for status, count in cursor.fetchall():
        print(f"  - {status}: {count}")

def init_database():
    """Initialize database with schema and sample data"""
    # Remove if exists for clean setup
    if os.path.exists(DATABASE_PATH):
        os.remove(DATABASE_PATH)
    
    conn, cursor = create_database()
    insert_sample_data(conn, cursor)
    verify_data(cursor)
    
    conn.close()
    print("\n✓ Database initialization complete!")

if __name__ == '__main__':
    init_database()
