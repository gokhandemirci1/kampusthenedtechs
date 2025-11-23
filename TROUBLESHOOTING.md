# Sorun Giderme Rehberi

## Network Error - Kayıt/Giriş Yaparken

### 1. Backend Çalışıyor mu?

Backend'in çalıştığından emin olun:

```bash
cd backend
uvicorn main:app --reload
```

Backend `http://localhost:8000` adresinde çalışmalı.

**Test:**
- Tarayıcıda açın: http://localhost:8000
- Veya: http://localhost:8000/docs (API dokümantasyonu)

### 2. CORS Hatası

Backend'de CORS ayarları kontrol edin. `backend/main.py` dosyasında:

```python
allow_origins=[
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    ...
]
```

Frontend'inizin çalıştığı port bu listede olmalı.

### 3. API URL Yapılandırması

Frontend'de API URL'i kontrol edin:

**Yöntem 1: .env.local dosyası oluşturun** (`frontend` klasöründe):

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

**Yöntem 2: Environment variable olarak:**

```bash
# PowerShell
$env:NEXT_PUBLIC_API_URL="http://localhost:8000"

# Command Prompt
set NEXT_PUBLIC_API_URL=http://localhost:8000
```

**Önemli:** `.env.local` dosyası oluşturduktan sonra Next.js'i yeniden başlatın!

### 4. Port Çakışması

Frontend ve Backend farklı portlarda çalışmalı:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8000`

### 5. Firewall/Antivirus

Firewall veya antivirus yazılımı bağlantıyı engelliyor olabilir. Geçici olarak kapatıp test edin.

### 6. Browser Console Kontrolü

Tarayıcı console'unda (F12) hata mesajlarını kontrol edin:
- Network sekmesinde istekleri görüntüleyin
- Console sekmesinde JavaScript hatalarını kontrol edin

### 7. Database Bağlantısı

Backend'in Supabase'e bağlanabildiğinden emin olun:

```bash
cd backend
python setup_supabase.py
```

## Yaygın Hata Mesajları

### "Network Error" veya "ECONNABORTED"
- Backend çalışmıyor olabilir
- API URL yanlış yapılandırılmış olabilir
- CORS sorunu olabilir

### "500 Internal Server Error"
- Database bağlantı sorunu
- Backend loglarını kontrol edin

### "404 Not Found"
- API endpoint yanlış
- Backend route'ları kontrol edin

### "401 Unauthorized"
- Token geçersiz veya eksik
- Login yapıp tekrar deneyin

## Test Adımları

1. **Backend'i başlatın:**
   ```bash
   cd backend
   uvicorn main:app --reload
   ```

2. **Backend'in çalıştığını test edin:**
   - Tarayıcıda: http://localhost:8000/docs

3. **Frontend'i başlatın:**
   ```bash
   cd frontend
   npm run dev
   ```

4. **Frontend'in çalıştığını test edin:**
   - Tarayıcıda: http://localhost:3000

5. **Kayıt/Giriş test edin:**
   - Console'u açık tutun (F12)
   - Network sekmesini izleyin
   - Hata mesajlarını kontrol edin

## Hala Çalışmıyor mu?

1. Tüm servisleri durdurun (Ctrl+C)
2. Backend'i yeniden başlatın
3. Frontend'i yeniden başlatın
4. Tarayıcı cache'ini temizleyin (Ctrl+Shift+Delete)
5. Hard refresh yapın (Ctrl+F5)

