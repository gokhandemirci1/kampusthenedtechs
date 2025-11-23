"""
Test Supabase database connection
"""
import os
from sqlalchemy import create_engine, text
from database import DATABASE_URL, engine

def test_connection():
    print("Testing Supabase database connection...")
    print(f"Database URL: {DATABASE_URL[:50]}...")  # İlk 50 karakteri göster
    
    try:
        # Test connection
        with engine.connect() as connection:
            result = connection.execute(text("SELECT version();"))
            version = result.fetchone()[0]
            print("[SUCCESS] Connection successful!")
            print(f"PostgreSQL version: {version[:50]}...")
            return True
    except Exception as e:
        print(f"[ERROR] Connection failed: {e}")
        print("\nTroubleshooting:")
        print("1. Check your DATABASE_URL in .env file")
        print("2. Verify your Supabase project is active")
        print("3. Check firewall/network settings")
        return False

if __name__ == "__main__":
    # Set the database URL from command line or use environment variable
    import sys
    if len(sys.argv) > 1:
        os.environ["DATABASE_URL"] = sys.argv[1]
        # Re-import to get updated URL
        import importlib
        import database
        importlib.reload(database)
        from database import engine
    
    test_connection()

