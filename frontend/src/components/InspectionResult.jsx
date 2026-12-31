import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  ShieldAlert,
  Microscope,
  FileImage,
  Loader2,
} from 'lucide-react';
import { BlisterBottleWatermark } from './PharmaWatermarks.jsx';

export default function InspectionResult({ result, isAnalyzing }) {
  const [barWidths, setBarWidths] = useState({ Good: 0, Defective: 0 });

  useEffect(() => {
    if (!result?.probabilities) {
      setBarWidths({ Good: 0, Defective: 0 });
      return undefined;
    }

    // Reset ke 0 lalu animasikan ke lebar akhir ketika hasil baru tiba
    setBarWidths({ Good: 0, Defective: 0 });
    const timer = requestAnimationFrame(() => {
      const inner = requestAnimationFrame(() => {
        setBarWidths({
          Good: Math.min(100, Math.max(0, result.probabilities.Good ?? 0)),
          Defective: Math.min(100, Math.max(0, result.probabilities.Defective ?? 0)),
        });
      });
      return () => cancelAnimationFrame(inner);
    });

    return () => cancelAnimationFrame(timer);
  }, [result]);

  const isGood = result?.label === 'Good';

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 p-6 shadow-[0_2px_8px_rgba(61,17,22,0.06)] backdrop-blur-sm transition-all duration-200 hover:border-[#EEDADA] hover:shadow-md">
      {/* Tekstur dot-grid klinis & watermark blister/botol samar */}
      <div
        aria-hidden="true"
        className="card-clinical-dots pointer-events-none absolute inset-0"
      />
      <BlisterBottleWatermark className="absolute -bottom-3 -right-2 h-36 w-44 text-[#7F1D1D] opacity-[0.095]" />

      {/* Card Header (tanpa duplikasi badge waktu inferensi) */}
      <div className="relative z-10 mb-6">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-5 items-center rounded border border-[#EEDADA] bg-[#FDF2F4] px-1.5 text-[10px] font-bold text-[#7F1D1D] tabular-nums">
            02
          </span>
          <h2 className="text-base font-semibold text-[#1E1B1B]">
            Hasil Inspeksi QC
          </h2>
        </div>
        <p className="mt-1 text-xs text-[#6B5E5E]">
          Klasifikasi probabilistik biner beserta rekomendasi tindak lanjut mutu.
        </p>
      </div>

      {/* Content Area */}
      <div className="relative z-10 flex flex-1 flex-col">
        {isAnalyzing ? (
          <div className="flex min-h-[340px] flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-[#EEDADA] bg-[#FDF2F4]/60 px-6 py-12 text-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#EEDADA] bg-white text-[#7F1D1D] shadow-[0_1px_2px_rgba(127,29,29,0.05)]">
              <Loader2 className="h-6 w-6 animate-spin" strokeWidth={1.75} />
            </div>
            <p className="text-sm font-semibold text-[#1E1B1B]">
              Menjalankan Inferensi Vision Transformer
            </p>
            <p className="mt-1.5 max-w-xs text-xs text-[#6B5E5E]">
              Mengevaluasi representasi visual patch 16×16 pada sediaan obat...
            </p>
          </div>
        ) : !result ? (
          <div className="flex min-h-[340px] flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-[#E8DFDF] bg-[#FBF5F5]/70 px-6 py-12 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#EEDADA] bg-white shadow-[0_1px_2px_rgba(127,29,29,0.05)]">
              <Microscope className="h-6 w-6 text-[#7F1D1D]/70" strokeWidth={1.5} />
            </div>
            <p className="text-sm font-semibold text-[#1E1B1B]">
              Menunggu Sampel Inspeksi
            </p>
            <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[#6B5E5E]">
              Unggah citra tablet atau kapsul di panel kiri, lalu tekan{' '}
              <span className="font-semibold text-[#1E1B1B]">Analisis Kualitas Obat</span>{' '}
              untuk melihat hasil klasifikasi dan rekomendasi QC.
            </p>
          </div>
        ) : (
          <div className="flex flex-1 flex-col space-y-5 animate-fade-in">
            {/* Main Status Banner */}
            <div
              className={`rounded-xl border p-5 transition-colors duration-200 ${
                isGood
                  ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]'
                  : 'border-[#FECDD3] bg-[#FFF1F2] text-[#9F1239]'
              }`}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  {isGood ? (
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0" strokeWidth={2} />
                  ) : (
                    <XCircle className="mt-0.5 h-6 w-6 shrink-0" strokeWidth={2} />
                  )}
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider opacity-85">
                      {result.qc_status}
                    </p>
                    <h3 className="mt-0.5 text-lg font-bold tracking-tight">
                      {isGood ? 'GOOD — LOLOS INSPEKSI' : 'DEFECTIVE — CACAT FISIK'}
                    </h3>
                  </div>
                </div>

                {/* Confidence Highlight */}
                <div className="sm:text-right">
                  <span className="block text-[11px] font-medium uppercase tracking-wider opacity-80">
                    Confidence
                  </span>
                  <span className="text-3xl font-bold leading-none tabular-nums">
                    {result.confidence.toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>

            {/* Filename & Latency Mini Strip */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-xl border border-[#E8DFDF] bg-[#FBF5F5]/75 px-4 py-3">
                <FileImage className="h-4 w-4 shrink-0 text-[#7F1D1D]/70" strokeWidth={1.75} />
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6B5E5E]">
                    Sampel
                  </p>
                  <p
                    className="truncate text-xs font-semibold text-[#1E1B1B]"
                    title={result.filename}
                  >
                    {result.filename}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-[#E8DFDF] bg-[#FBF5F5]/75 px-4 py-3">
                <Clock className="h-4 w-4 shrink-0 text-[#7F1D1D]/70" strokeWidth={1.75} />
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6B5E5E]">
                    Waktu Inferensi
                  </p>
                  <p className="text-xs font-semibold text-[#1E1B1B] tabular-nums">
                    {result.inference_time_ms.toFixed(1)} ms
                  </p>
                </div>
              </div>
            </div>

            {/* Probability Bars */}
            <div className="rounded-xl border border-[#E8DFDF] bg-white p-5">
              <div className="mb-4 flex items-center justify-between">
                <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#6B5E5E]">
                  Distribusi Probabilitas Kelas
                </h4>
                <span className="text-[11px] font-medium text-[#6B5E5E]">
                  Softmax
                </span>
              </div>

              <div className="space-y-4">
                {/* Good Probability Bar */}
                <div>
                  <div className="mb-2 flex items-center justify-between gap-4 text-xs">
                    <span className="inline-flex items-center gap-2 font-medium text-[#1E1B1B]">
                      <span className="h-2 w-2 rounded-full bg-emerald-600" />
                      Good (Normal)
                    </span>
                    <span className="w-16 text-right font-semibold text-[#047857] tabular-nums">
                      {(result.probabilities?.Good ?? 0).toFixed(2)}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F5EFEF]">
                    <div
                      className="h-full rounded-full bg-emerald-600 transition-all duration-700 ease-out"
                      style={{ width: `${barWidths.Good}%` }}
                    />
                  </div>
                </div>

                {/* Defective Probability Bar */}
                <div>
                  <div className="mb-2 flex items-center justify-between gap-4 text-xs">
                    <span className="inline-flex items-center gap-2 font-medium text-[#1E1B1B]">
                      <span className="h-2 w-2 rounded-full bg-[#9F1239]" />
                      Defective (Cacat Fisik)
                    </span>
                    <span className="w-16 text-right font-semibold text-[#9F1239] tabular-nums">
                      {(result.probabilities?.Defective ?? 0).toFixed(2)}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F5EFEF]">
                    <div
                      className="h-full rounded-full bg-[#9F1239] transition-all duration-700 ease-out"
                      style={{ width: `${barWidths.Defective}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* QC Recommendation Block */}
            <div
              className={`rounded-r-xl border border-l-4 p-4 sm:p-5 ${
                isGood
                  ? 'border-[#A7F3D0] border-l-emerald-600 bg-[#ECFDF5]/70'
                  : 'border-[#FECDD3] border-l-[#9F1239] bg-[#FFF1F2]/70'
              }`}
            >
              <div className="mb-1.5 flex items-center gap-2">
                {isGood ? (
                  <ShieldCheck className="h-4 w-4 text-[#047857]" strokeWidth={2} />
                ) : (
                  <ShieldAlert className="h-4 w-4 text-[#9F1239]" strokeWidth={2} />
                )}
                <h4
                  className={`text-[11px] font-semibold uppercase tracking-wider ${
                    isGood ? 'text-[#047857]' : 'text-[#9F1239]'
                  }`}
                >
                  Rekomendasi Quality Control (QC)
                </h4>
              </div>
              <p className="text-xs leading-relaxed text-[#1E1B1B]/90">
                {result.recommendation}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
