# Kampüsten - Eğitim Platformu

Modern bir eğitim platformu. Admin, Öğretmen ve Öğrenci rolleri ile eğitim içeriklerine erişim sağlar.

## Proje Yapısı

- `frontend/` - Next.js ile oluşturulmuş modern frontend
- `backend/` - FastAPI ile oluşturulmuş Python backend

## Özellikler

- ✅ Ücretsiz kayıt sistemi
- ✅ Admin, Öğretmen ve Öğrenci rolleri
- ✅ Öğretmen kayıtları admin onayı gerektirir
- ✅ Öğrenci dashboard'da hizmetler ve öğretmenler
- ✅ Öğretmen dashboard'da atanan dersler ve ücretler
- ✅ Admin paneli ile ders atama ve öğretmen onaylama
- ✅ Modern ve responsive UI tasarımı

## Kurulum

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

### İlk Admin Kullanıcısı Oluşturma

İlk admin kullanıcısını oluşturmak için:

```bash
cd backend
python create_admin.py
```

Veya manuel olarak kayıt sayfasından admin rolü ile kayıt olun (ilk kullanıcı için).

## Deployment

Detaylı deployment bilgileri için `DEPLOYMENT.md` dosyasına bakın.

- Frontend: Vercel
- Backend: Vercel Serverless Functions veya ayrı bir servis (Railway, Render, vb.)

## GitHub

Proje: https://github.com/gokhandemirci1/kampusthenedtechs

## Teknolojiler

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: FastAPI, Python, SQLAlchemy, SQLite/PostgreSQL
- **Authentication**: JWT (JSON Web Tokens)
- **Deployment**: Vercel

