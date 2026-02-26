import { features } from "@/data/features";
import { FeatureIcon, CheckIcon, getIconBoxClass } from "@/components/Icons";

export default function SummarySlide() {
  const completedCount = features.filter((f) => f.status === "completed").length;

  return (
    <div>
      <div className="anim inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-accent-green mb-5">
        <span className="w-1.75 h-1.75 rounded-full bg-accent-green animate-pulse-dot" />
        ผลลัพธ์
      </div>
      <h2 className="anim anim-d1 text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold tracking-tight mb-3">
        สรุปผลการดำเนินงาน
      </h2>
      <p className="anim anim-d2 text-base text-text-sub leading-[1.8] max-w-170 mb-8">
        ระบบทั้งหมดได้รับการพัฒนาและทดสอบเรียบร้อยแล้ว พร้อมใช้งานจริง
      </p>

      {/* Progress bar */}
      <div className="anim anim-d2 mb-10 max-w-[500px]">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-text-label">ความคืบหน้าโดยรวม</span>
          <span className="font-mono text-sm font-bold text-accent-green">{completedCount}/{features.length} สำเร็จ</span>
        </div>
        <div className="w-full h-2.5 bg-white/5 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-linear-to-r from-accent-cyan to-accent-green transition-all duration-1000"
            style={{ width: `${(completedCount / features.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {features.map((feature, i) => (
          <div
            key={feature.id}
            className={`anim anim-d${i + 3} flex items-start gap-4 p-5 rounded-2xl border border-border bg-white/[0.015] transition-all duration-300 hover:bg-white/[0.03] hover:-translate-y-[3px] hover:shadow-[0_12px_40px_rgba(0,0,0,0.25)] ${
              i === features.length - 1 && features.length % 2 === 1 ? "md:col-span-2" : ""
            }`}
          >
            <div className={`${getIconBoxClass(feature.color)} w-10 h-10 rounded-xl flex items-center justify-center shrink-0`}>
              <FeatureIcon featureId={feature.id} className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-sm font-bold truncate">{feature.title}</h3>
                <span className="shrink-0 inline-flex items-center gap-1 font-mono text-[9px] font-semibold px-2 py-0.5 rounded bg-accent-green/10 text-accent-green border border-accent-green/20">
                  <CheckIcon className="w-2 h-2" />
                  เสร็จ
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {feature.highlights.map((h) => (
                  <span key={h} className="text-[11px] text-text-label">{h}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
