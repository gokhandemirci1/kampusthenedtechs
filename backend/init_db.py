"""
Database initialization script for Supabase
Run this once to create all tables in your Supabase database
"""
from database import engine, Base
from models import User, Course, TeacherCourse
import sys

def init_database():
    try:
        print("Creating database tables...")
        Base.metadata.create_all(bind=engine)
        print("[SUCCESS] Database tables created successfully!")
        print("\nTables created:")
        print("  - users")
        print("  - courses")
        print("  - teacher_courses")
        return True
    except Exception as e:
        print(f"[ERROR] Error creating tables: {e}")
        print("\nTroubleshooting:")
        print("1. Check your DATABASE_URL environment variable")
        print("2. Make sure your Supabase database is accessible")
        print("3. Verify your connection string format:")
        print("   postgresql://postgres:password@host:port/database")
        return False

if __name__ == "__main__":
    success = init_database()
    sys.exit(0 if success else 1)

