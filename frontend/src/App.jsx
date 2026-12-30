import { useCallback, useEffect, useState } from 'react';
import BackgroundSlideshow, {
  BACKGROUND_SLIDES,
} from './components/BackgroundSlideshow.jsx';
import Navbar from './components/Navbar.jsx';
import MetricCards from './components/MetricCards.jsx';
import ImageUploader from './components/ImageUploader.jsx';
import InspectionResult from './components/InspectionResult.jsx';
import HistoryTable from './components/HistoryTable.jsx';

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:8000'
).replace(/\/+$/, '');

const HISTORY_STORAGE_KEY = 'pharmalens_inspection_history_v1';
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);
const ALLOWED_EXT_REGEX = /\.(jpe?g|png|webp)$/i;
const MAX_HISTORY_ITEMS = 50;
const SLIDE_INTERVAL_MS = 6000;

function loadSavedHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function createThumbnailDataUrl(imgElement, maxSize = 96) {
  try {
    const { naturalWidth, naturalHeight } = imgElement;
    if (!naturalWidth || !naturalHeight) return null;

    const scale = Math.min(maxSize / naturalWidth, maxSize / naturalHeight, 1);
    const width = Math.max(1, Math.round(naturalWidth * scale));
    const height = Math.max(1, Math.round(naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#F1F5F9';
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(imgElement, 0, 0, width, height);
    return canvas.toDataURL('image/jpeg', 0.72);
  } catch {
    return null;
  }
}

function formatCurrentTime() {
  return new Date().toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

export default function App() {
  const [healthStatus, setHealthStatus] = useState({
    state: 'checking',
    device: null,
    modelLoaded: false,
    error: null,
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [imageMeta, setImageMeta] = useState(null);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const [history, setHistory] = useState(loadSavedHistory);
  const [activeSlide, setActiveSlide] = useState(0);

  // Pergantian slide background otomatis setiap 6 detik (reset saat dipilih manual)
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveSlide((prev) => (prev + 1) % BACKGROUND_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => clearTimeout(timer);
  }, [activeSlide]);

  // Simpan riwayat inspeksi ke localStorage
  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Abaikan jika kuota localStorage penuh
    }
  }, [history]);

  // Bersihkan Object URL saat gambar diganti atau komponen dilepas
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  // Polling ringan status backend ke GET /health
  const checkBackendHealth = useCallback(async () => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4500);

    try {
      const response = await fetch(`${API_BASE_URL}/health`, {
        method: 'GET',
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      setHealthStatus({
        state: 'connected',
        device: data.device || null,
        modelLoaded: Boolean(data.model_loaded),
        error: data.error || null,
      });
    } catch {
      setHealthStatus({
        state: 'offline',
        device: null,
        modelLoaded: false,
        error: null,
      });
    } finally {
      clearTimeout(timeoutId);
    }
  }, []);

  useEffect(() => {
    checkBackendHealth();
    const intervalId = setInterval(checkBackendHealth, 12000);
    return () => clearInterval(intervalId);
  }, [checkBackendHealth]);

  const handleFileSelect = useCallback((file) => {
    setError(null);
    setResult(null);

    const isValidMime = file.type && ALLOWED_MIME_TYPES.has(file.type.toLowerCase());
    const isValidExt = ALLOWED_EXT_REGEX.test(file.name || '');

    if (!isValidMime && !isValidExt) {
      setError(
        'Format file tidak didukung. Silakan unggah citra tablet/kapsul berformat JPG, JPEG, PNG, atau WEBP.'
      );
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setSelectedFile(file);
    setPreviewUrl(objectUrl);
    setImageMeta(null);

    // Baca dimensi gambar & buat thumbnail ringan untuk riwayat
    const img = new Image();
    img.onload = () => {
      setImageMeta({
        width: img.naturalWidth,
        height: img.naturalHeight,
        thumbnail: createThumbnailDataUrl(img, 96),
      });
    };
    img.src = objectUrl;
  }, []);

  const handleReset = useCallback(() => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setImageMeta(null);
    setResult(null);
    setError(null);
  }, []);

  const handleAnalyze = useCallback(async () => {
    if (!selectedFile || isAnalyzing) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);

      const response = await fetch(`${API_BASE_URL}/predict`, {
        method: 'POST',
        body: formData,
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        const message =
          payload?.detail ||
          `Server mengembalikan kesalahan (HTTP ${response.status}).`;
        throw new Error(message);
      }

      setResult(payload);

      // Catat hasil ke riwayat sesi
      const entry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        filename: payload.filename || selectedFile.name,
        label: payload.label,
        qc_status: payload.qc_status,
        confidence: payload.confidence,
        inference_time_ms: payload.inference_time_ms,
        inspectedAt: formatCurrentTime(),
        thumbnail: imageMeta?.thumbnail || null,
      };
      setHistory((prev) => [entry, ...prev].slice(0, MAX_HISTORY_ITEMS));

      // Sinkronkan status backend jika sebelumnya offline
      if (healthStatus.state !== 'connected' || !healthStatus.modelLoaded) {
        checkBackendHealth();
      }
    } catch (err) {
      if (err instanceof TypeError) {
        setError(
          `Tidak dapat menghubungi backend di ${API_BASE_URL}. Pastikan server FastAPI sedang berjalan.`
        );
        setHealthStatus((prev) => ({
          ...prev,
          state: 'offline',
          modelLoaded: false,
        }));
      } else {
        setError(err?.message || 'Terjadi kesalahan saat menganalisis citra.');
      }
    } finally {
      setIsAnalyzing(false);
    }
  }, [
    selectedFile,
    isAnalyzing,
    imageMeta,
    healthStatus.state,
    healthStatus.modelLoaded,
    checkBackendHealth,
  ]);

  const handleClearHistory = useCallback(() => {
    setHistory([]);
    try {
      localStorage.removeItem(HISTORY_STORAGE_KEY);
    } catch {
      // Abaikan
    }
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col">
      <BackgroundSlideshow activeIndex={activeSlide} />
      <Navbar healthStatus={healthStatus} apiUrl={API_BASE_URL} />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-5 px-4 py-7 sm:px-6 lg:px-8">
        {/* Hero Intro — gaya 2 baris modern dengan indikator slide di kanan */}
        <div className="flex flex-col justify-between gap-4 pb-1 sm:flex-row sm:items-end">
          <div className="relative">
            <h2 className="text-3xl font-bold leading-[1.15] tracking-tight text-white drop-shadow-sm md:text-4xl">
              <span className="block">Deteksi cacat fisik obat</span>
              <span className="block">
                lebih <span className="text-rose-200">cepat dan presisi</span>
              </span>
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-white/90 drop-shadow-sm md:text-base">
              Unggah foto close-up tablet atau kapsul untuk inspeksi visual otomatis berbasis Vision Transformer. Hasil klasifikasi Good atau Defective langsung keluar lengkap dengan rekomendasi quality control.
            </p>
          </div>

          {/* 4 titik indikator slide background (klik untuk pindah manual) */}
          <div
            role="tablist"
            aria-label="Pilih latar belakang"
            className="flex shrink-0 items-center gap-2 sm:pb-1.5"
          >
            {BACKGROUND_SLIDES.map((slide, index) => {
              const isActive = index === activeSlide;
              return (
                <button
                  key={slide.alt}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Tampilkan latar ${index + 1}: ${slide.alt}`}
                  title={slide.alt}
                  onClick={() => setActiveSlide(index)}
                  className={`h-2 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#4A141B] ${
                    isActive
                      ? 'w-6 bg-white'
                      : 'w-2 bg-white/40 hover:bg-white/70'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Hero Metric Cards */}
        <MetricCards />

        {/* Main 2-Column Workspace */}
        <section
          aria-label="Workspace Inspeksi Kualitas Obat"
          className="grid grid-cols-1 gap-6 lg:grid-cols-2"
        >
          <ImageUploader
            file={selectedFile}
            previewUrl={previewUrl}
            imageMeta={imageMeta}
            isAnalyzing={isAnalyzing}
            error={error}
            onFileSelect={handleFileSelect}
            onReset={handleReset}
            onAnalyze={handleAnalyze}
          />
          <InspectionResult result={result} isAnalyzing={isAnalyzing} />
        </section>

        {/* Session History Table */}
        <HistoryTable history={history} onClearHistory={handleClearHistory} />
      </main>

      <footer className="mt-8 border-t border-white/15 bg-[#4A141B]/55 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-xs text-white/85 sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p className="font-medium text-white">
            PharmaLens: Klasifikasi Citra Kualitas Fisik Obat Sediaan Tablet dan Kapsul Berbasis Deep Learning
          </p>
          <p className="shrink-0 text-[11px] font-medium text-[#FCE7EB]">
            Informatika UIN Sunan Kalijaga Yogyakarta
          </p>
        </div>
      </footer>
    </div>
  );
}
