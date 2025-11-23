"""
Otomatik admin kullanıcısı oluşturma scripti (varsayılan değerlerle)
"""
from database import SessionLocal
from models import User
from auth import get_password_hash

def create_default_admin():
    db = SessionLocal()
    try:
        # Kontrol et - zaten admin var mı?
        existing_admin = db.query(User).filter(User.role == "admin").first()
        if existing_admin:
            print("Zaten bir admin kullanıcısı mevcut!")
            return
        
        # Varsayılan admin oluştur
        admin = User(
            email="admin@kampusthen.com",
            full_name="Admin User",
            hashed_password=get_password_hash("admin123"),
            role="admin",
            is_approved=True
        )
        
        db.add(admin)
        db.commit()
        print("Varsayılan admin kullanıcısı oluşturuldu!")
        print("E-posta: admin@kampusthen.com")
        print("Şifre: admin123")
        print("LÜTFEN PRODUCTION'DA ŞİFREYİ DEĞİŞTİRİN!")
    except Exception as e:
        print(f"Hata: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    create_default_admin()

