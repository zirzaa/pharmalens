import { Cpu, Target, Activity, Layers } from 'lucide-react';
import { MetricCardWatermark } from './PharmaWatermarks.jsx';

const METRICS = [
  {
    label: 'Architecture',
    value: 'ViT-Base',
    detail: 'patch16-224',
    sublabel: 'Fine-tuned Hugging Face ViT',
    icon: Cpu,
    watermark: 'molecule',
  },
  {
    label: 'Test Accuracy',
    value: '91.53%',
    detail: null,
    sublabel: 'Evaluasi 118 citra MVTec AD',
    icon: Target,
    watermark: 'tablet',
  },
  {
    label: 'Macro F1-Score',
    value: '0.8819',
    detail: null,
    sublabel: 'Klasifikasi biner Good / Defective',
    icon: Activity,
    watermark: 'capsule',
  },
  {
    label: 'Total Parameters',
    value: '85.8M',
    detail: null,
    sublabel: 'Full fine-tuning 2 kelas',
    icon: Layers,
    watermark: 'bottle',
  },
];

export default function MetricCards() {
  return (
    <section
      aria-label="Metrik Performa Model"
      className="grid grid-cols-2 gap-3 lg:grid-cols-4"
    >
      {METRICS.map((metric) => {
        const Icon = metric.icon;
        return (
          <div
            key={metric.label}
            className="relative flex items-center justify-between gap-3 overflow-hidden rounded-xl border border-slate-200/80 bg-white/95 px-4 py-3 shadow-[0_2px_8px_rgba(61,17,22,0.06)] backdrop-blur-sm transition-all duration-200 hover:border-[#EEDADA] hover:shadow-md"
          >
            {/* Tekstur dot-grid klinis & watermark farmasi samar */}
            <div
              aria-hidden="true"
              className="card-clinical-dots pointer-events-none absolute inset-0"
            />
            <MetricCardWatermark
              variant={metric.watermark}
              className="absolute -bottom-3 -right-2 h-16 w-16 text-[#7F1D1D] opacity-[0.035]"
            />

            <div className="relative z-10 min-w-0">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#6B5E5E]">
                {metric.label}
              </span>
              <div className="mt-1 flex flex-wrap items-baseline gap-1">
                <span className="text-xl font-bold leading-none tracking-tight text-[#1E1B1B] tabular-nums">
                  {metric.value}
                </span>
                {metric.detail && (
                  <span className="text-[11px] font-medium text-[#6B5E5E]">
                    ({metric.detail})
                  </span>
                )}
              </div>
              <p className="mt-1 truncate text-[11px] text-[#6B5E5E]">
                {metric.sublabel}
              </p>
            </div>

            <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#EEDADA] bg-[#FBF5F5] text-[#7F1D1D]">
              <Icon className="h-4 w-4" strokeWidth={1.75} />
            </div>
          </div>
        );
      })}
    </section>
  );
}
