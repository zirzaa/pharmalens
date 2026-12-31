import { useRef, useState } from 'react';
import {
  UploadCloud,
  Image as ImageIcon,
  RotateCcw,
  Loader2,
  ScanLine,
  AlertTriangle,
} from 'lucide-react';
import { CapsuleTabletWatermark } from './PharmaWatermarks.jsx';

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
    <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 p-6 shadow-[0_2px_8px_rgba(61,17,22,0.06)] backdrop-blur-sm transition-all duration-200 hover:border-[#EEDADA] hover:shadow-md">
      {/* Tekstur dot-grid klinis & watermark kapsul/tablet samar */}
      <div
        aria-hidden="true"
        className="card-clinical-dots pointer-events-none absolute inset-0"
      />
      <CapsuleTabletWatermark className="absolute -bottom-4 -right-3 h-36 w-44 text-[#7F1D1D] opacity-[0.095]" />

      {/* Card Header */}
      <div className="relative z-10 mb-6 flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 items-center rounded border border-[#EEDADA] bg-[#FDF2F4] px-1.5 text-[10px] font-bold text-[#7F1D1D] tabular-nums">
              01
            </span>
            <h2 className="text-base font-semibold text-[#1E1B1B]">
              Input Citra Sediaan Obat
            </h2>
          </div>
          <p className="mt-1 text-xs text-[#6B5E5E]">
            Unggah foto close-up tablet atau kapsul untuk inspeksi visual otomatis.
          </p>
        </div>

        {file && (
          <button
            type="button"
            onClick={onReset}
            disabled={isAnalyzing}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-transparent px-2.5 py-1.5 text-xs font-medium text-[#6B5E5E] transition-colors hover:border-[#EEDADA] hover:bg-[#FBF5F5] hover:text-[#7F1D1D] disabled:cursor-not-allowed disabled:opacity-50"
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
      <div className="relative z-10 flex flex-1 flex-col justify-center">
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
                ? 'border-[#7F1D1D] bg-[#FDF2F4]'
                : 'border-[#D8C5C5] bg-[#FBF5F5]/70 hover:border-[#7F1D1D]/70 hover:bg-[#FDF2F4]/80'
            }`}
          >
            <div
              className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl border transition-colors duration-200 ${
                isDragging
                  ? 'border-[#EEDADA] bg-white text-[#7F1D1D]'
                  : 'border-[#E8DFDF] bg-white text-[#6B5E5E] shadow-[0_1px_2px_rgba(127,29,29,0.05)] group-hover:border-[#EEDADA] group-hover:text-[#7F1D1D]'
              }`}
            >
              <UploadCloud className="h-6 w-6" strokeWidth={1.6} />
            </div>

            <p className="text-sm font-semibold text-[#1E1B1B]">
              {isDragging
                ? 'Lepaskan gambar di sini'
                : 'Tarik & lepas citra di sini, atau klik untuk memilih'}
            </p>
            <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#6B5E5E]">
              Citra akan otomatis di-resize ke{' '}
              <span className="font-semibold text-[#1E1B1B] tabular-nums">
                224×224
              </span>{' '}
              dan dinormalisasi sesuai konfigurasi Experiment 7.
            </p>

            <div className="mt-5 flex items-center gap-2">
              {['JPG', 'JPEG', 'PNG', 'WEBP'].map((fmt) => (
                <span
                  key={fmt}
                  className="rounded-md border border-[#EEDADA] bg-white px-2 py-0.5 text-[10px] font-semibold text-[#6B5E5E]"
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
                  ? 'border-dashed border-[#7F1D1D] ring-2 ring-[#7F1D1D]/15'
                  : 'border-[#E8DFDF]'
              }`}
            >
              {/* Proportional Square Photo Frame */}
              <div className="relative aspect-square w-full overflow-hidden bg-[#FAF7F7]">
                <img
                  src={previewUrl}
                  alt={`Preview ${file.name}`}
                  className="h-full w-full object-contain"
                />

                {isAnalyzing && (
                  <div className="absolute inset-0 flex items-center justify-center bg-white/75 backdrop-blur-[2px]">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#EEDADA] bg-white px-3.5 py-1.5 text-xs font-medium text-[#1E1B1B] shadow-[0_1px_2px_rgba(127,29,29,0.06)]">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[#7F1D1D]" />
                      <span>Menganalisis citra...</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Integrated File Info Footer */}
              <div className="flex items-center justify-between gap-3 border-t border-[#E8DFDF] bg-white px-3.5 py-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#EEDADA] bg-[#FBF5F5] text-[#7F1D1D]">
                    <ImageIcon className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0">
                    <p
                      className="truncate text-xs font-semibold text-[#1E1B1B]"
                      title={file.name}
                    >
                      {file.name}
                    </p>
                    <p className="text-[11px] text-[#6B5E5E] tabular-nums">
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
                  className="shrink-0 rounded-md border border-[#EEDADA] bg-[#FBF5F5] px-2.5 py-1 text-xs font-medium text-[#7F1D1D] transition-colors hover:bg-[#FDF2F4] disabled:cursor-not-allowed disabled:opacity-50"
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
          className="relative z-10 mt-4 flex items-start gap-2.5 rounded-xl border border-[#FECDD3] bg-[#FFF1F2] px-3.5 py-3 text-xs leading-relaxed text-[#9F1239]"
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
        className="relative z-10 mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#7F1D1D] px-4 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#6B1717] focus:outline-none focus:ring-2 focus:ring-[#7F1D1D]/30 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-[#EFE8E8] disabled:text-[#9A8C8C]"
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
