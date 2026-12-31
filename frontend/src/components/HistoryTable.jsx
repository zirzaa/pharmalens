import { History, Trash2, CheckCircle2, XCircle } from 'lucide-react';

export default function HistoryTable({ history, onClearHistory }) {
  return (
    <section
      aria-label="Riwayat Inspeksi Sesi"
      className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 p-6 shadow-[0_2px_8px_rgba(61,17,22,0.06)] backdrop-blur-sm transition-all duration-200 hover:border-[#EEDADA] hover:shadow-md"
    >
      {/* Tekstur dot-grid klinis sangat halus */}
      <div
        aria-hidden="true"
        className="card-clinical-dots pointer-events-none absolute inset-0"
      />

      {/* Header */}
      <div className="relative z-10 mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#EEDADA] bg-[#FBF5F5] text-[#7F1D1D]">
            <History className="h-4 w-4" strokeWidth={1.75} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-semibold text-[#1E1B1B]">
                Riwayat Inspeksi Sesi
              </h2>
              <span className="rounded-full border border-[#EEDADA] bg-[#FDF2F4] px-2 py-0.5 text-[11px] font-semibold text-[#7F1D1D] tabular-nums">
                {history.length}
              </span>
            </div>
            <p className="text-xs text-[#6B5E5E]">
              Log prediksi lokal yang tersimpan selama sesi browser aktif.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClearHistory}
          disabled={history.length === 0}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E8DFDF] bg-white px-3 py-1.5 text-xs font-medium text-[#6B5E5E] transition-colors hover:border-[#FECDD3] hover:bg-[#FFF1F2] hover:text-[#9F1239] disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-[#E8DFDF] disabled:hover:bg-white disabled:hover:text-[#6B5E5E]"
        >
          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>Bersihkan Riwayat</span>
        </button>
      </div>

      {/* Empty State or Table */}
      <div className="relative z-10">
      {history.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#E8DFDF] bg-[#FBF5F5]/70 px-4 py-8 text-center">
          <p className="text-xs font-semibold text-[#1E1B1B]">
            Belum ada riwayat inspeksi pada sesi ini.
          </p>
          <p className="mt-1 text-xs text-[#6B5E5E]">
            Setiap citra yang berhasil dianalisis akan otomatis tercatat di sini.
          </p>
        </div>
      ) : (
        <div className="clinical-scroll overflow-x-auto rounded-xl border border-[#E8DFDF]">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#E8DFDF] bg-[#FBF5F5] text-[11px] font-semibold uppercase tracking-wider text-[#6B5E5E]">
                <th className="px-4 py-3">Sampel</th>
                <th className="px-4 py-3">Nama File</th>
                <th className="px-4 py-3">Hasil Prediksi</th>
                <th className="px-4 py-3 text-right">Confidence</th>
                <th className="px-4 py-3 text-right">Latency</th>
                <th className="px-4 py-3 text-right">Jam Inspeksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8DFDF] bg-white">
              {history.map((item) => {
                const isGood = item.label === 'Good';
                return (
                  <tr
                    key={item.id}
                    className="transition-colors hover:bg-[#FBF5F5]/60"
                  >
                    <td className="px-4 py-2.5">
                      <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-[#E8DFDF] bg-[#FAF7F7]">
                        {item.thumbnail ? (
                          <img
                            src={item.thumbnail}
                            alt={item.filename}
                            className="h-full w-full object-contain"
                          />
                        ) : (
                          <span className="text-[9px] font-medium text-[#6B5E5E]">
                            IMG
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="max-w-[220px] px-4 py-2.5">
                      <span
                        className="block truncate font-semibold text-[#1E1B1B]"
                        title={item.filename}
                      >
                        {item.filename}
                      </span>
                    </td>
                    <td className="px-4 py-2.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                          isGood
                            ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]'
                            : 'border-[#FECDD3] bg-[#FFF1F2] text-[#9F1239]'
                        }`}
                      >
                        {isGood ? (
                          <CheckCircle2 className="h-3 w-3" strokeWidth={2} />
                        ) : (
                          <XCircle className="h-3 w-3" strokeWidth={2} />
                        )}
                        {isGood ? 'Good' : 'Defective'}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-right font-semibold text-[#1E1B1B] tabular-nums">
                      {item.confidence.toFixed(2)}%
                    </td>
                    <td className="px-4 py-2.5 text-right text-[#6B5E5E] tabular-nums">
                      {item.inference_time_ms.toFixed(1)} ms
                    </td>
                    <td className="px-4 py-2.5 text-right text-[#6B5E5E] tabular-nums">
                      {item.inspectedAt}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      </div>
    </section>
  );
}
