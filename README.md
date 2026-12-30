# PharmaLens

**Sistem Inspeksi Kualitas Fisik Obat Sediaan Tablet dan Kapsul Berbasis Deep Learning**

PharmaLens adalah aplikasi web full-stack berarsitektur monorepo (`backend/` dan `frontend/`) untuk melakukan *Quality Control* (QC) visual otomatis pada sediaan obat tablet dan kapsul menggunakan klasifikasi citra biner (**Good** vs **Defective**).

---

## 1. Deskripsi & Profil Proyek

- **Tujuan:** Membantu proses inspeksi kualitas fisik sediaan farmasi dengan mendeteksi cacat visual seperti retak, gumpil, noda warna, goresan, atau deformasi/penyet secara cepat dan objektif.
- **Model AI:** Fine-tuned **Vision Transformer** (`google/vit-base-patch16-224`) dari Hugging Face Transformers (`num_labels=2`).
- **Kelas Klasifikasi:**
  - `0` — **Good** (Normal / Lolos Inspeksi)
  - `1` — **Defective** (Cacat Fisik / Ditolak atau Perlu Cek Manual)
- **Performa Model (Test Set 118 citra MVTec AD):**
  - **Overall Test Accuracy:** `91.53%`
  - **Macro F1-Score:** `0.8819`
  - **Total Parameters:** `85.8M`
- **Penyusun:** **Muhammad Apzirza Rafi** (`24106050077`) — Project-Based Learning (PBL) Computer Vision.

---

## 2. Struktur Folder & Keterangan File

```text
pharmalens/
├── .gitignore                      # Mengabaikan *.pth, venv/, node_modules/, .env, dll.
├── README.md                       # Dokumentasi proyek & panduan menjalankan aplikasi
├── backend/
│   ├── app.py                      # Server FastAPI, load model ViT, preprocessing & endpoint QC
│   ├── requirements.txt            # Daftar dependensi Python backend
│   └── exp7_vit_best.pth           # (Lokal) Bobot hasil fine-tuning — tidak di-commit ke Git
└── frontend/
    ├── .env.example                # Template variabel lingkungan VITE_API_URL
    ├── index.html                  # Entry HTML, Google Fonts (Inter & JetBrains Mono)
    ├── package.json                # Konfigurasi & dependensi React/Vite/Tailwind/Lucide
    ├── postcss.config.js           # Konfigurasi PostCSS
    ├── tailwind.config.js          # Konfigurasi tema, font, & animasi Tailwind CSS
    ├── vite.config.js              # Konfigurasi Vite dev server (port 5173)
    └── src/
        ├── main.jsx                # Root render React
        ├── index.css               # Gaya global & background dot pattern klinis
        ├── App.jsx                 # Orchestrator state, health polling, API & riwayat lokal
        └── components/
            ├── Navbar.jsx          # Navbar sticky + indikator koneksi backend real-time
            ├── MetricCards.jsx     # 4 kartu metrik performa model
            ├── ImageUploader.jsx   # Dropzone drag-and-drop, preview & tombol analisis
            ├── InspectionResult.jsx# Badge status, confidence, progress bar & rekomendasi QC
            └── HistoryTable.jsx    # Tabel riwayat inspeksi sesi (localStorage)
```

> **Catatan Penting:**
> - Letakkan file bobot model **`exp7_vit_best.pth`** secara lokal di dalam folder **`backend/`** (`backend/exp7_vit_best.pth`). File ini sengaja diabaikan oleh `.gitignore` agar repositori GitHub bebas dari error batas ukuran file 100 MB.
> - **Dataset MVTec AD tidak diperlukan** di dalam folder proyek karena seluruh representasi fitur telah tersimpan di dalam file `.pth`.
> - Saat pertama kali backend dijalankan dengan internet aktif, Hugging Face Transformers akan mengunduh konfigurasi arsitektur `google/vit-base-patch16-224` ke cache lokal, lalu menimpa bobotnya dengan `exp7_vit_best.pth`.

---

## 3. Prasyarat & Instalasi

### Prasyarat
- **Python:** versi `3.10` – `3.12` (disarankan `3.11`)
- **Node.js:** versi `18+` (disarankan LTS `20+` atau lebih baru) dan `npm`
- **File bobot model:** `backend/exp7_vit_best.pth`

### Langkah Instalasi Backend
Buka terminal pada root folder `pharmalens`:

```powershell
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install --upgrade pip
pip install -r requirements.txt
```

*(Untuk macOS/Linux, aktifkan virtual environment dengan `source venv/bin/activate`.)*

### Langkah Instalasi Frontend
Buka terminal baru pada root folder `pharmalens`:

```powershell
cd frontend
npm install
```

*(Opsional)* Salin file `.env.example` menjadi `.env` jika ingin mengubah alamat API secara eksplisit:

```powershell
copy .env.example .env
```

---

## 4. Cara Menjalankan secara Localhost

Jalankan backend dan frontend di **dua terminal terpisah**.

### Terminal 1 — Backend (`http://localhost:8000`)
```powershell
cd backend
.\venv\Scripts\activate
uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

Endpoint yang tersedia:
- `GET /` atau `GET /health` — status server, device (`cpu`/`cuda`), status model loaded, dan metrik akurasi `91.53%`.
- `POST /predict` — unggah file gambar (`multipart/form-data`, field `file`) untuk mendapatkan hasil klasifikasi JSON lengkap beserta probabilitas, status QC, rekomendasi, dan waktu inferensi (`ms`).
- Dokumentasi interaktif Swagger UI: `http://localhost:8000/docs`

### Terminal 2 — Frontend (`http://localhost:5173`)
```powershell
cd frontend
npm run dev
```

Buka browser dan akses **`http://localhost:5173`**. Indikator pada pojok kanan atas akan berubah menjadi **`Connected`** berwarna hijau saat backend sudah aktif.

---

## 5. Catatan Deployment Masa Depan (Cloud Ready)

Arsitektur monorepo terpisah memudahkan migrasi dari localhost ke cloud tanpa perlu mengubah kode sumber aplikasi:

1. **Backend (`backend/`):**
   - Deploy ke layanan dengan dukungan PyTorch/CPU atau GPU (misalnya Hugging Face Spaces, Railway, Render, atau VM Cloud/Docker).
   - Sertakan `exp7_vit_best.pth` ke storage server (atau unduh dari object storage saat container start) dan opsional atur environment variable `MODEL_PATH` jika lokasi file berbeda.
   - CORS sudah dikonfigurasi di `backend/app.py` (disarankan mempersempit `allow_origins` ke domain produksi frontend saat sudah live).

2. **Frontend (`frontend/`):**
   - Deploy ke Vercel, Netlify, atau Cloudflare Pages dengan root directory `frontend/`.
   - Cukup atur satu environment variable:
     ```env
     VITE_API_URL=https://api-pharmalens.domain-anda.com
     ```
   - Build command: `npm run build` | Output directory: `dist`.

---

*PharmaLens — Project-Based Learning Computer Vision | Muhammad Apzirza Rafi (24106050077)*
