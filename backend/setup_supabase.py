"""
Supabase Database Setup Script
Bu script database bağlantısını test eder ve tabloları oluşturur.
"""
import os
import sys
from sqlalchemy import create_engine, text
from database import Base, engine
from models import User, Course, TeacherCourse

def setup_database():
    # Database URL kontrolü
    database_url = os.getenv("DATABASE_URL")
    
    if not database_url:
        print("[ERROR] DATABASE_URL environment variable not set!")
        print("\nPlease set it using one of these methods:")
        print("1. Create a .env file in the backend folder with:")
        print("   DATABASE_URL=postgresql://...")
        print("2. Set it in PowerShell:")
        print('   $env:DATABASE_URL="postgresql://..."')
        print("3. Set it in Command Prompt:")
        print('   set DATABASE_URL=postgresql://...')
        return False
    
    print("Testing database connection...")
    print(f"Database URL: {database_url[:60]}...")
    
    # Test connection
    try:
        with engine.connect() as connection:
            result = connection.execute(text("SELECT version();"))
            version = result.fetchone()[0]
            print("[SUCCESS] Database connection successful!")
            print(f"PostgreSQL version: {version.split(',')[0]}")
    except Exception as e:
        print(f"[ERROR] Database connection failed: {e}")
        print("\nTroubleshooting:")
        print("1. Check your DATABASE_URL is correct")
        print("2. Verify your Supabase project is active")
        print("3. Check network/firewall settings")
        return False
    
    # Create tables
    print("\nCreating database tables...")
    try:
        Base.metadata.create_all(bind=engine)
        print("[SUCCESS] Database tables created successfully!")
        print("\nTables created:")
        print("  - users")
        print("  - courses")
        print("  - teacher_courses")
        return True
    except Exception as e:
        print(f"[ERROR] Error creating tables: {e}")
        return False

if __name__ == "__main__":
    # Eğer command line'dan URL verilmişse kullan
    if len(sys.argv) > 1:
        os.environ["DATABASE_URL"] = sys.argv[1]
        # Re-import database module to get updated URL
        import importlib
        import database
        importlib.reload(database)
        from database import engine, Base
    
    success = setup_database()
    if success:
        print("\n" + "="*50)
        print("Setup completed successfully!")
        print("You can now run the backend server:")
        print("  uvicorn main:app --reload")
        print("="*50)
    else:
        print("\n" + "="*50)
        print("Setup failed. Please check the errors above.")
        print("="*50)
    
    sys.exit(0 if success else 1)

