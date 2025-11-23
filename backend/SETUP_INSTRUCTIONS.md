# Supabase Database Kurulum Talimatları

## 1. Environment Variable Ayarlama

### Yöntem 1: .env Dosyası Oluşturma (Önerilen)

`backend` klasöründe `.env` dosyası oluşturun:

```env
DATABASE_URL=postgresql://postgres.drzlusgujsfdbrnihtej:b2bqzhw5zkqGISJtLv06UT4H0f6rkkOY@aws-1-ap-southeast-2.pooler.supabase.com:6543/postgres?sslmode=require
SECRET_KEY=your-very-secure-secret-key-change-this-in-production
```

**Not:** `.env` dosyası `.gitignore`'da olduğu için Git'e commit edilmeyecektir.

### Yöntem 2: PowerShell'de Environment Variable

```powershell
$env:DATABASE_URL="postgresql://postgres.drzlusgujsfdbrnihtej:b2bqzhw5zkqGISJtLv06UT4H0f6rkkOY@aws-1-ap-southeast-2.pooler.supabase.com:6543/postgres?sslmode=require"
$env:SECRET_KEY="your-secret-key-here"
```

### Yöntem 3: Command Prompt'da

```cmd
set DATABASE_URL=postgresql://postgres.drzlusgujsfdbrnihtej:b2bqzhw5zkqGISJtLv06UT4H0f6rkkOY@aws-1-ap-southeast-2.pooler.supabase.com:6543/postgres?sslmode=require
set SECRET_KEY=your-secret-key-here
```

## 2. Database Tablolarını Oluşturma

### Yöntem 1: Setup Script Kullanma (Önerilen)

```bash
cd backend
python setup_supabase.py
```

Veya direkt URL ile:

```bash
python setup_supabase.py "postgresql://postgres.drzlusgujsfdbrnihtej:b2bqzhw5zkqGISJtLv06UT4H0f6rkkOY@aws-1-ap-southeast-2.pooler.supabase.com:6543/postgres?sslmode=require"
```

### Yöntem 2: Init Script Kullanma

```bash
cd backend
python init_db.py
```

## 3. İlk Admin Kullanıcısı Oluşturma

```bash
cd backend
python create_admin_auto.py
```

Bu script varsayılan admin kullanıcısı oluşturur:
- Email: `admin@kampusthen.com`
- Password: `admin123`

**ÖNEMLİ:** Production'da mutlaka şifreyi değiştirin!

## 4. Backend'i Çalıştırma

```bash
cd backend
uvicorn main:app --reload
```

Backend `http://localhost:8000` adresinde çalışacak.

## 5. Test Etme

API'yi test etmek için:

```bash
# Health check
curl http://localhost:8000/

# API docs
# Tarayıcıda açın: http://localhost:8000/docs
```

## Sorun Giderme

### Connection Error

- Supabase dashboard'da projenizin aktif olduğundan emin olun
- Database URL'in doğru olduğunu kontrol edin
- Firewall ayarlarını kontrol edin

### Table Creation Error

- Supabase SQL Editor'de tabloların oluştuğunu kontrol edin
- `setup_supabase.py` scriptini tekrar çalıştırın

### Authentication Error

- `SECRET_KEY` environment variable'ının ayarlandığından emin olun
- `.env` dosyasının `backend` klasöründe olduğundan emin olun

