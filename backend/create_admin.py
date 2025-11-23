"""
Admin kullanıcısı oluşturma scripti
"""
from database import SessionLocal
from models import User
from auth import get_password_hash

def create_admin():
    db = SessionLocal()
    try:
        # Kontrol et - zaten admin var mı?
        existing_admin = db.query(User).filter(User.role == "admin").first()
        if existing_admin:
            print("Zaten bir admin kullanıcısı mevcut!")
            return
        
        # Admin oluştur
        email = input("Admin e-posta adresi: ")
        full_name = input("Admin ad soyad: ")
        password = input("Admin şifresi: ")
        
        admin = User(
            email=email,
            full_name=full_name,
            hashed_password=get_password_hash(password),
            role="admin",
            is_approved=True
        )
        
        db.add(admin)
        db.commit()
        print(f"Admin kullanıcısı başarıyla oluşturuldu: {email}")
    except Exception as e:
        print(f"Hata: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    create_admin()

