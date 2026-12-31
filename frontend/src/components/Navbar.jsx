import logoImg from '../assets/logo.png';

export default function Navbar({ healthStatus, apiUrl }) {
  const { state } = healthStatus;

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
    <header className="sticky top-0 z-30 overflow-hidden border-b border-[#881337]/12 bg-white/90 shadow-[0_1px_12px_rgba(136,19,55,0.06)] backdrop-blur-md">
      {/* Gradasi horizontal halus putih ke soft rose */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-[#FDF7F7]/95 to-[#FCEEEF]/95"
      />
      {/* Pola ilustrasi garis farmasi */}
      <div
        aria-hidden="true"
        className="navbar-pharma-pattern pointer-events-none absolute inset-0 opacity-[0.14]"
      />

      <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Identity with Custom Logo & soft fading white halo */}
        <div className="relative flex items-center gap-3 py-0.5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -inset-y-3 rounded-full bg-[radial-gradient(ellipse_at_40%_50%,rgba(255,255,255,0.98)_0%,rgba(255,255,255,0.9)_55%,rgba(255,255,255,0)_100%)] blur-[2px]"
          />
          <img
            src={logoImg}
            alt="Logo PharmaLens"
            className="relative z-10 h-9 w-auto shrink-0 object-contain"
          />
          <div className="relative z-10 leading-tight">
            <h1 className="text-base font-bold tracking-tight text-[#1E1B1B] sm:text-lg">
              PharmaLens
            </h1>
            <p className="text-xs text-[#6B5E5E]">
              AI Pharmaceutical Visual Quality Control
            </p>
          </div>
        </div>

        {/* Backend Status Indicator */}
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
    </header>
  );
}
