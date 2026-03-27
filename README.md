# MYOders — Ege Meslek Yüksekokulu Uzaktan Eğitim Platformu

Udemy + Ege Ders karışımı, MYO'ya özel video tabanlı eğitim platformu.

## Özellikler

- Öğrenci girişi (öğrenci numarası + şifre)
- Öğretmen girişi (sicil numarası + şifre)
- İlk giriş akışı (TC kimlik doğrulama + şifre oluşturma)
- 4 MYO programı: Bilgisayar Teknolojileri, Muhasebe & Vergi, Elektrik & Elektronik, Turizm & Otelcilik
- Video ders sistemi (izleme ilerlemesi otomatik kaydedilir)
- Kurs tamamlanınca otomatik sertifika
- PDF sertifika indirme
- Öğretmen paneli (kurs oluşturma, ders ekleme, öğrenci takibi)

---

## Kurulum

### 1. Bağımlılıkları yükle

```bash
npm install
```

### 2. Ortam değişkenlerini ayarla

`.env.local.example` dosyasını kopyalayıp düzenle:

```bash
cp .env.local.example .env.local
```

`.env.local` içini doldur:
```env
DATABASE_URL="postgresql://kullanici:sifre@localhost:5432/myoders"
NEXTAUTH_SECRET="rastgele-uzun-bir-string"
NEXTAUTH_URL="http://localhost:3000"
CLOUDINARY_CLOUD_NAME="..."
CLOUDINARY_API_KEY="..."
CLOUDINARY_API_SECRET="..."
```

> **NEXTAUTH_SECRET** için terminalde şu komutu çalıştır:
> ```bash
> openssl rand -base64 32
> ```

### 3. Veritabanını oluştur

PostgreSQL kurulu olmalı. Veritabanı oluştur:

```sql
CREATE DATABASE myoders;
```

Prisma şemasını veritabanına uygula:

```bash
npm run db:push
```

### 4. Test verisi ekle (seed)

```bash
npm run db:seed
```

Bu komut şunları oluşturur:
- 2 öğretmen + 2 kurs + örnek dersler
- 1 test öğrencisi

**Test hesapları:**
| Rol | No | Şifre |
|-----|-----|-------|
| Öğrenci | `2023104056` | `sifre123` |
| Öğretmen | `OG-2019-0001` | `sifre123` |

### 5. Geliştirme sunucusunu başlat

```bash
npm run dev
```

Tarayıcıda aç: [http://localhost:3000](http://localhost:3000)

---

## Proje yapısı

```
app/
├── (auth)/login          → Giriş sayfası
├── (auth)/ilk-giris      → İlk giriş / şifre oluştur
├── (student)/            → Öğrenci sayfaları
│   ├── dashboard         → Ana sayfa
│   ├── derslerim         → Kayıtlı dersler
│   ├── ders/[dersId]     → Video izleme
│   ├── bolumler          → Tüm kurslar
│   └── sertifikalar      → Kazanılan sertifikalar
├── (teacher)/ogretmen/   → Öğretmen sayfaları
│   ├── dashboard         → Genel bakış
│   ├── derslerim         → Kurs yönetimi
│   ├── yukle             → Ders ekleme
│   └── ogrenciler        → Öğrenci listesi
└── api/                  → API endpoint'leri
```

---

## Video yükleme (Cloudinary)

1. [cloudinary.com](https://cloudinary.com) ücretsiz hesap aç
2. Dashboard'dan `cloud_name`, `api_key`, `api_secret` al
3. `.env.local`'e ekle
4. Öğretmen panelindeki "Ders yükle" sayfasında video URL'sini gir

---

## Deploy (Vercel + Supabase)

### Veritabanı (Supabase)

1. [supabase.com](https://supabase.com) ücretsiz proje aç
2. Project Settings → Database → Connection string'i kopyala
3. `.env.local`'deki `DATABASE_URL`'i güncelle

### Uygulama (Vercel)

```bash
npm install -g vercel
vercel
```

Ortam değişkenlerini Vercel dashboard'dan ekle.

---

## Teknoloji yığını

| Alan | Teknoloji |
|------|-----------|
| Framework | Next.js 14 (App Router) |
| Dil | TypeScript |
| Stil | Tailwind CSS |
| Auth | NextAuth.js |
| Veritabanı | PostgreSQL + Prisma |
| Video | Cloudinary + HTML5 video |
| Sertifika | @react-pdf/renderer |
| Deploy | Vercel + Supabase |
