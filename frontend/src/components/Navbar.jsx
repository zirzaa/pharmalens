import { ScanSearch, Cpu, AlertCircle } from 'lucide-react';

export default function Navbar({ healthStatus, apiUrl }) {
  const { state, device, modelLoaded, error } = healthStatus;

  const isConnected = state === 'connected';
  const isChecking = state === 'checking';

  let badgeClass = 'bg-slate-100 text-slate-600 border-slate-200';
  let dotClass = 'bg-slate-400';
  let statusLabel = 'Memeriksa...';

  if (isConnected) {
    badgeClass = 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]';
    dotClass = 'bg-emerald-500 animate-pulse';
    statusLabel = 'Connected';
  } else if (state === 'offline') {
    badgeClass = 'bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3]';
    dotClass = 'bg-rose-500';
    statusLabel = 'Offline';
  }

  return (
    <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white ring-4 ring-blue-50">
            <ScanSearch className="h-5 w-5" strokeWidth={2} />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold tracking-tight text-[#0F172A] sm:text-lg">
                PharmaLens
              </h1>
              <span className="hidden rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide text-[#64748B] sm:inline-block">
                QC v1.0
              </span>
            </div>
            <p className="text-xs text-[#64748B]">
              AI Pharmaceutical Visual Quality Control
            </p>
          </div>
        </div>

        {/* Backend Status Indicators */}
        <div className="flex items-center gap-2.5">
          {isConnected && device && (
            <div
              className="hidden items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs font-medium text-[#64748B] sm:flex"
              title={`Endpoint API: ${apiUrl}`}
            >
              <Cpu className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.75} />
              <span className="font-mono uppercase">{device}</span>
            </div>
          )}

          {isConnected && !modelLoaded && (
            <div
              className="hidden items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800 md:flex"
              title={error || 'Bobot exp7_vit_best.pth belum ditemukan di folder backend/'}
            >
              <AlertCircle className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Model Missing</span>
            </div>
          )}

          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-200 ${badgeClass}`}
            title={
              isConnected
                ? `Backend terhubung (${apiUrl})`
                : isChecking
                  ? `Menghubungi ${apiUrl}`
                  : `Tidak dapat terhubung ke ${apiUrl}`
            }
          >
            <span className={`h-2 w-2 rounded-full ${dotClass}`} />
            <span>{statusLabel}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
