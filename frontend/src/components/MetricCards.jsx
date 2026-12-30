import { Cpu, Target, Activity, Layers } from 'lucide-react';

const METRICS = [
  {
    label: 'Architecture',
    value: 'ViT-Base',
    detail: 'patch16-224',
    sublabel: 'Fine-tuned Hugging Face ViT',
    icon: Cpu,
    iconBg: 'bg-blue-50 text-[#2563EB] border-blue-100',
  },
  {
    label: 'Test Accuracy',
    value: '91.53%',
    detail: null,
    sublabel: 'Evaluasi 118 citra MVTec AD',
    icon: Target,
    iconBg: 'bg-emerald-50 text-[#047857] border-emerald-100',
  },
  {
    label: 'Macro F1-Score',
    value: '0.8819',
    detail: null,
    sublabel: 'Klasifikasi biner Good / Defective',
    icon: Activity,
    iconBg: 'bg-indigo-50 text-indigo-600 border-indigo-100',
  },
  {
    label: 'Total Parameters',
    value: '85.8M',
    detail: null,
    sublabel: 'Full fine-tuning 2 kelas',
    icon: Layers,
    iconBg: 'bg-slate-100 text-slate-700 border-slate-200',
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
            className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 transition-colors duration-200 hover:border-slate-300"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="text-xs font-medium uppercase tracking-wider text-[#64748B]">
                {metric.label}
              </span>
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${metric.iconBg}`}
              >
                <Icon className="h-4 w-4" strokeWidth={1.75} />
              </div>
            </div>

            <div className="mt-3">
              <div className="flex flex-wrap items-baseline gap-1.5">
                <span className="font-mono text-2xl font-bold tracking-tight text-[#0F172A] tabular-nums">
                  {metric.value}
                </span>
                {metric.detail && (
                  <span className="font-mono text-xs font-medium text-[#64748B]">
                    ({metric.detail})
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-[#64748B]">{metric.sublabel}</p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
