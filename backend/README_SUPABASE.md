# Supabase Setup Guide

## 1. Supabase Projesi Oluşturma

1. [Supabase](https://supabase.com) hesabınıza giriş yapın
2. Yeni bir proje oluşturun
3. Proje ayarlarından Database URL'ini kopyalayın

## 2. Database URL Formatı

Supabase'den aldığınız connection string şu formatta olmalı:

```
postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
```

Veya pooler kullanıyorsanız:

```
postgresql://postgres.[PROJECT-REF]:[YOUR-PASSWORD]@aws-0-eu-central-1.pooler.supabase.com:6543/postgres
```

## 3. Environment Variables Ayarlama

### Local Development

`.env` dosyası oluşturun (backend klasöründe):

```bash
DATABASE_URL=postgresql://postgres:your-password@db.xxxxx.supabase.co:5432/postgres
SECRET_KEY=your-very-secure-secret-key-here
```

### Vercel/Production

Vercel dashboard'da Environment Variables ekleyin:
- `DATABASE_URL`: Supabase connection string
- `SECRET_KEY`: Güvenli bir secret key

## 4. Database Tablolarını Oluşturma

İlk kez çalıştırırken:

```bash
cd backend
python init_db.py
```

Bu script tüm tabloları Supabase'de oluşturacaktır.

## 5. İlk Admin Kullanıcısı Oluşturma

```bash
python create_admin_auto.py
```

Veya manuel olarak:

```bash
python create_admin.py
```

## 6. Backend'i Çalıştırma

```bash
uvicorn main:app --reload
```

## Troubleshooting

### Connection Error

- Supabase dashboard'da Database > Connection Pooling ayarlarını kontrol edin
- Connection string'in doğru formatta olduğundan emin olun
- Firewall ayarlarını kontrol edin

### Table Creation Error

- Supabase SQL Editor'de tabloların oluştuğunu kontrol edin
- `init_db.py` scriptini tekrar çalıştırın

### Authentication Error

- SECRET_KEY'in ayarlandığından emin olun
- Environment variable'ların doğru yüklendiğini kontrol edin

