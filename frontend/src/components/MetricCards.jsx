import { Cpu, Target, Activity, Layers } from 'lucide-react';

const METRICS = [
  {
    label: 'Architecture',
    value: 'ViT-Base',
    detail: 'patch16-224',
    sublabel: 'Fine-tuned Hugging Face ViT',
    icon: Cpu,
  },
  {
    label: 'Test Accuracy',
    value: '91.53%',
    detail: null,
    sublabel: 'Evaluasi 118 citra MVTec AD',
    icon: Target,
  },
  {
    label: 'Macro F1-Score',
    value: '0.8819',
    detail: null,
    sublabel: 'Klasifikasi biner Good / Defective',
    icon: Activity,
  },
  {
    label: 'Total Parameters',
    value: '85.8M',
    detail: null,
    sublabel: 'Full fine-tuning 2 kelas',
    icon: Layers,
  },
];

export default function MetricCards() {
  return (
    <section
      aria-label="Metrik Performa Model"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      {METRICS.map((metric) => {
        const Icon = metric.icon;
        return (
          <div
            key={metric.label}
            className="flex h-full flex-col justify-between rounded-2xl border border-[#E8DFDF] bg-white/90 p-6 shadow-[0_1px_2px_rgba(127,29,29,0.05)] backdrop-blur-md transition-colors duration-200 hover:border-[#D8C5C5]"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6B5E5E]">
                {metric.label}
              </span>
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#EEDADA] bg-[#FBF5F5] text-[#7F1D1D]">
                <Icon className="h-4 w-4" strokeWidth={1.75} />
              </div>
            </div>

            <div className="mt-4">
              <div className="flex flex-wrap items-baseline gap-1.5">
                <span className="text-[28px] font-bold leading-none tracking-tight text-[#1E1B1B] tabular-nums">
                  {metric.value}
                </span>
                {metric.detail && (
                  <span className="text-xs font-medium text-[#6B5E5E]">
                    ({metric.detail})
                  </span>
                )}
              </div>
              <p className="mt-2 text-xs text-[#6B5E5E]">{metric.sublabel}</p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
