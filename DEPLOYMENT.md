# Deployment Guide - Kampüsten

## Vercel Deployment

### Frontend Deployment

1. Vercel hesabınıza giriş yapın
2. Yeni proje oluşturun
3. GitHub repository'nizi bağlayın: `https://github.com/gokhandemirci1/kampusthenedtechs`
4. Root directory olarak `frontend` seçin
5. Build settings:
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
6. Environment Variables ekleyin:
   - `NEXT_PUBLIC_API_URL`: Backend API URL'iniz

### Backend Deployment

Backend için iki seçenek var:

#### Seçenek 1: Vercel Serverless Functions (Önerilen)

1. Ayrı bir Vercel projesi oluşturun
2. Root directory olarak `backend` seçin
3. Vercel Python runtime kullanılacak
4. `vercel.json` dosyası zaten mevcut

#### Seçenek 2: Ayrı bir servis (Railway, Render, vb.)

1. Railway veya Render gibi bir platform kullanın
2. PostgreSQL veritabanı ekleyin
3. Environment variables ayarlayın:
   - `DATABASE_URL`: PostgreSQL connection string
   - `SECRET_KEY`: Güvenli bir secret key

## Local Development

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend `http://localhost:8000` adresinde çalışacak.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend `http://localhost:3000` adresinde çalışacak.

## İlk Admin Kullanıcısı Oluşturma

Backend'i ilk çalıştırdığınızda, admin kullanıcısı oluşturmak için:

1. Backend'e direkt olarak kayıt endpoint'ini kullanarak admin kullanıcısı oluşturun
2. Veya veritabanına direkt olarak admin kullanıcısı ekleyin

```python
# Python script ile admin oluşturma
from database import SessionLocal
from models import User
from auth import get_password_hash

db = SessionLocal()
admin = User(
    email="admin@kampusthen.com",
    full_name="Admin User",
    hashed_password=get_password_hash("admin123"),
    role="admin",
    is_approved=True
)
db.add(admin)
db.commit()
```

## GitHub Push

```bash
git init
git add .
git commit -m "Initial commit: Kampüsten eğitim platformu"
git remote add origin https://github.com/gokhandemirci1/kampusthenedtechs.git
git branch -M main
git push -u origin main
```

## Notlar

- Production'da mutlaka güvenli bir `SECRET_KEY` kullanın
- SQLite yerine PostgreSQL kullanmanız önerilir
- CORS ayarlarını production URL'lerinize göre güncelleyin
- Environment variables'ları güvenli bir şekilde saklayın

