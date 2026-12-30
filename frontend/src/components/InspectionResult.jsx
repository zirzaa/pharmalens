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
    <div className="flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6">
      {/* Card Header */}
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 items-center rounded border border-slate-200 bg-slate-50 px-1.5 font-mono text-[10px] font-semibold text-[#64748B]">
              02
            </span>
            <h2 className="text-base font-semibold text-[#0F172A]">
              Hasil Inspeksi QC
            </h2>
          </div>
          <p className="mt-1 text-xs text-[#64748B]">
            Klasifikasi probabilistik biner beserta rekomendasi tindak lanjut mutu.
          </p>
        </div>

        {result && !isAnalyzing && (
          <div
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-[11px] font-medium text-[#64748B] tabular-nums"
            title="Waktu inferensi model pada server"
          >
            <Clock className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.75} />
            <span>{result.inference_time_ms.toFixed(1)} ms</span>
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="flex flex-1 flex-col">
        {isAnalyzing ? (
          <div className="flex flex-1 min-h-[290px] flex-col items-center justify-center rounded-xl border border-dashed border-blue-200 bg-[#EFF6FF]/40 px-6 py-12 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-200 bg-white text-[#2563EB]">
              <Loader2 className="h-7 w-7 animate-spin" strokeWidth={1.75} />
            </div>
            <p className="text-sm font-semibold text-[#0F172A]">
              Menjalankan Inferensi Vision Transformer
            </p>
            <p className="mt-1.5 max-w-xs text-xs text-[#64748B]">
              Mengekstraksi representasi patch 16×16 untuk mendeteksi anomali fisik pada sediaan obat...
            </p>
          </div>
        ) : !result ? (
          <div className="flex flex-1 min-h-[290px] flex-col items-center justify-center rounded-xl border border-dashed border-[#E2E8F0] bg-[#F8FAFC] px-6 py-12 text-center">
            <div className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#E2E8F0] bg-white">
              <div className="absolute inset-1.5 rounded-full border border-dashed border-slate-200" />
              <Microscope className="h-7 w-7 text-slate-400" strokeWidth={1.4} />
            </div>
            <p className="text-sm font-semibold text-slate-700">
              Menunggu Sampel Inspeksi
            </p>
            <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[#64748B]">
              Unggah citra tablet atau kapsul di panel kiri, lalu tekan{' '}
              <span className="font-medium text-[#0F172A]">Analisis Kualitas Obat</span>{' '}
              untuk melihat hasil klasifikasi dan rekomendasi QC.
            </p>
          </div>
        ) : (
          <div className="flex flex-1 flex-col gap-5 transition-all duration-300 animate-fade-in">
            {/* Main Status Badge */}
            <div
              className={`rounded-xl border p-4 transition-all duration-300 ${
                isGood
                  ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]'
                  : 'border-[#FECDD3] bg-[#FFF1F2] text-[#BE123C]'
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
                    <p className="text-xs font-semibold uppercase tracking-wider opacity-85">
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
                  <span className="font-mono text-2xl font-bold leading-none tabular-nums sm:text-3xl">
                    {result.confidence.toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>

            {/* Filename & Latency Mini Strip */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5">
                <FileImage className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={1.75} />
                <div className="min-w-0">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-[#64748B]">
                    Sampel
                  </p>
                  <p
                    className="truncate text-xs font-medium text-[#0F172A]"
                    title={result.filename}
                  >
                    {result.filename}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5">
                <Clock className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={1.75} />
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-wider text-[#64748B]">
                    Waktu Inferensi
                  </p>
                  <p className="font-mono text-xs font-semibold text-[#0F172A] tabular-nums">
                    {result.inference_time_ms.toFixed(2)} ms
                  </p>
                </div>
              </div>
            </div>

            {/* Probability Bars */}
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="mb-3 flex items-center justify-between">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  Distribusi Probabilitas Kelas
                </h4>
                <span className="font-mono text-[11px] text-[#64748B]">
                  Softmax (2 kelas)
                </span>
              </div>

              <div className="space-y-3.5">
                {/* Good Probability Bar */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A]">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      Good (Normal)
                    </span>
                    <span className="font-mono font-semibold text-[#047857] tabular-nums">
                      {(result.probabilities?.Good ?? 0).toFixed(2)}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F1F5F9]">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all duration-700 ease-out"
                      style={{ width: `${barWidths.Good}%` }}
                    />
                  </div>
                </div>

                {/* Defective Probability Bar */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A]">
                      <span className="h-2 w-2 rounded-full bg-rose-500" />
                      Defective (Cacat Fisik)
                    </span>
                    <span className="font-mono font-semibold text-[#BE123C] tabular-nums">
                      {(result.probabilities?.Defective ?? 0).toFixed(2)}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F1F5F9]">
                    <div
                      className="h-full rounded-full bg-rose-500 transition-all duration-700 ease-out"
                      style={{ width: `${barWidths.Defective}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* QC Recommendation Block */}
            <div
              className={`rounded-r-xl border border-l-4 p-4 ${
                isGood
                  ? 'border-[#A7F3D0] border-l-emerald-500 bg-[#ECFDF5]/60'
                  : 'border-[#FECDD3] border-l-rose-500 bg-[#FFF1F2]/60'
              }`}
            >
              <div className="mb-1.5 flex items-center gap-2">
                {isGood ? (
                  <ShieldCheck className="h-4 w-4 text-[#047857]" strokeWidth={2} />
                ) : (
                  <ShieldAlert className="h-4 w-4 text-[#BE123C]" strokeWidth={2} />
                )}
                <h4
                  className={`text-xs font-semibold uppercase tracking-wider ${
                    isGood ? 'text-[#047857]' : 'text-[#BE123C]'
                  }`}
                >
                  Rekomendasi Quality Control (QC)
                </h4>
              </div>
              <p className="text-xs leading-relaxed text-[#0F172A]/90">
                {result.recommendation}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
