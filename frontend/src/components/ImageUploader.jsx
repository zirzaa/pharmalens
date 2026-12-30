import { useRef, useState } from 'react';
import {
  UploadCloud,
  Image as ImageIcon,
  RotateCcw,
  Loader2,
  ScanLine,
  AlertTriangle,
} from 'lucide-react';

function formatBytes(bytes) {
  if (!bytes) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ImageUploader({
  file,
  previewUrl,
  imageMeta,
  isAnalyzing,
  error,
  onFileSelect,
  onReset,
  onAnalyze,
}) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    const droppedFile = event.dataTransfer?.files?.[0];
    if (droppedFile) {
      onFileSelect(droppedFile);
    }
  };

  const handleInputChange = (event) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      onFileSelect(selectedFile);
    }
    event.target.value = '';
  };

  const openFilePicker = () => {
    if (!isAnalyzing) {
      inputRef.current?.click();
    }
  };

  return (
    <div className="flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-200 hover:border-slate-300">
      {/* Card Header */}
      <div className="mb-6 flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 items-center rounded border border-slate-200 bg-slate-50 px-1.5 font-mono text-[10px] font-semibold text-[#64748B]">
              01
            </span>
            <h2 className="text-base font-semibold text-[#0F172A]">
              Input Citra Sediaan Obat
            </h2>
          </div>
          <p className="mt-1 text-xs text-[#64748B]">
            Unggah foto close-up tablet atau kapsul untuk inspeksi visual otomatis.
          </p>
        </div>

        {file && (
          <button
            type="button"
            onClick={onReset}
            disabled={isAnalyzing}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-transparent px-2.5 py-1.5 text-xs font-medium text-[#64748B] transition-colors hover:border-[#E2E8F0] hover:bg-slate-50 hover:text-[#0F172A] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Hidden File Input */}
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
        className="hidden"
        onChange={handleInputChange}
      />

      {/* Dropzone or Compact Unified Preview */}
      <div className="flex flex-1 flex-col justify-center">
        {!file ? (
          <button
            type="button"
            onClick={openFilePicker}
            onDragOver={handleDragOver}
            onDragEnter={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`group flex min-h-[340px] w-full flex-col items-center justify-center rounded-xl border border-dashed px-6 py-10 text-center transition-all duration-200 ${
              isDragging
                ? 'border-[#2563EB] bg-[#EFF6FF]'
                : 'border-slate-300 bg-[#F8FAFC] hover:border-[#2563EB]/60 hover:bg-[#EFF6FF]/40'
            }`}
          >
            <div
              className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl border transition-colors duration-200 ${
                isDragging
                  ? 'border-blue-200 bg-white text-[#2563EB]'
                  : 'border-[#E2E8F0] bg-white text-slate-500 shadow-[0_1px_2px_rgba(15,23,42,0.04)] group-hover:border-blue-200 group-hover:text-[#2563EB]'
              }`}
            >
              <UploadCloud className="h-6 w-6" strokeWidth={1.6} />
            </div>

            <p className="text-sm font-semibold text-[#0F172A]">
              {isDragging
                ? 'Lepaskan gambar di sini'
                : 'Tarik & lepas citra di sini, atau klik untuk memilih'}
            </p>
            <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#64748B]">
              Citra akan otomatis di-resize ke{' '}
              <span className="font-mono text-[#0F172A]">224×224</span> dan
              dinormalisasi sesuai konfigurasi Experiment 7.
            </p>

            <div className="mt-5 flex items-center gap-2">
              {['JPG', 'JPEG', 'PNG', 'WEBP'].map((fmt) => (
                <span
                  key={fmt}
                  className="rounded-md border border-[#E2E8F0] bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-[#64748B]"
                >
                  {fmt}
                </span>
              ))}
            </div>
          </button>
        ) : (
          <div className="mx-auto w-full max-w-sm">
            {/* Unified Image Frame + File Info Bar */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`overflow-hidden rounded-xl border bg-white transition-colors duration-200 ${
                isDragging
                  ? 'border-dashed border-[#2563EB] ring-2 ring-[#2563EB]/15'
                  : 'border-slate-200'
              }`}
            >
              {/* Proportional Square Photo Frame */}
              <div className="relative aspect-square w-full overflow-hidden bg-slate-50">
                <img
                  src={previewUrl}
                  alt={`Preview ${file.name}`}
                  className="h-full w-full object-contain"
                />

                {isAnalyzing && (
                  <div className="absolute inset-0 flex items-center justify-center bg-white/75 backdrop-blur-[2px]">
                    <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-[#0F172A] shadow-sm">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[#2563EB]" />
                      <span>Menganalisis citra...</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Integrated File Info Footer */}
              <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-white px-3.5 py-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-500">
                    <ImageIcon className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0">
                    <p
                      className="truncate text-xs font-semibold text-[#0F172A]"
                      title={file.name}
                    >
                      {file.name}
                    </p>
                    <p className="font-mono text-[11px] text-[#64748B] tabular-nums">
                      {formatBytes(file.size)}
                      {imageMeta?.width && imageMeta?.height
                        ? ` · ${imageMeta.width}×${imageMeta.height}`
                        : ''}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={openFilePicker}
                  disabled={isAnalyzing}
                  className="shrink-0 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-[#0F172A] transition-colors hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Ganti
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Inline Error Alert */}
      {error && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#FECDD3] bg-[#FFF1F2] px-3.5 py-3 text-xs leading-relaxed text-[#BE123C]"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
          <p>{error}</p>
        </div>
      )}

      {/* Primary Action Button */}
      <button
        type="button"
        onClick={onAnalyze}
        disabled={!file || isAnalyzing}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
      >
        {isAnalyzing ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Menganalisis Kualitas Obat...</span>
          </>
        ) : (
          <>
            <ScanLine className="h-4 w-4" strokeWidth={2} />
            <span>Analisis Kualitas Obat</span>
          </>
        )}
      </button>
    </div>
  );
}
