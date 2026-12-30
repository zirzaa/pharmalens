import { Cpu, AlertCircle } from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function Navbar({ healthStatus, apiUrl }) {
  const { state, device, modelLoaded, error } = healthStatus;

  const isConnected = state === 'connected';
  const isChecking = state === 'checking';

  let badgeClass = 'bg-[#FBF5F5] text-[#6B5E5E] border-[#E8DFDF]';
  let dotClass = 'bg-[#6B5E5E]/50';
  let statusLabel = 'Memeriksa...';

  if (isConnected) {
    badgeClass = 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]';
    dotClass = 'bg-emerald-500 animate-pulse';
    statusLabel = 'Connected';
  } else if (state === 'offline') {
    badgeClass = 'bg-[#FFF1F2] text-[#9F1239] border-[#FECDD3]';
    dotClass = 'bg-[#9F1239]';
    statusLabel = 'Offline';
  }

  return (
    <header className="sticky top-0 z-30 border-b border-white/60 bg-white/95 shadow-[0_1px_3px_rgba(61,17,22,0.08)] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Identity with Custom Logo */}
        <div className="flex items-center gap-3">
          <img
            src={logoImg}
            alt="Logo PharmaLens"
            className="h-9 w-auto shrink-0 object-contain"
          />
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold tracking-tight text-[#1E1B1B] sm:text-lg">
                PharmaLens
              </h1>
              <span className="hidden rounded-md border border-[#EEDADA] bg-[#FDF2F4] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#7F1D1D] sm:inline-block">
                QC v1.0
              </span>
            </div>
            <p className="text-xs text-[#6B5E5E]">
              AI Pharmaceutical Visual Quality Control
            </p>
          </div>
        </div>

        {/* Backend Status Indicators */}
        <div className="flex items-center gap-2.5">
          {isConnected && device && (
            <div
              className="hidden items-center gap-1.5 rounded-full border border-[#E8DFDF] bg-white/90 px-2.5 py-1 text-xs font-medium text-[#6B5E5E] sm:flex"
              title={`Endpoint API: ${apiUrl}`}
            >
              <Cpu className="h-3.5 w-3.5 text-[#7F1D1D]/70" strokeWidth={1.75} />
              <span className="uppercase tabular-nums">{device}</span>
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
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold transition-colors duration-200 ${badgeClass}`}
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
