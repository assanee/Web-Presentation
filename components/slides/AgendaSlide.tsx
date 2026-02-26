import { features } from "@/data/features";
import { getIconBoxClass } from "@/components/Icons";
import { CheckIcon } from "@/components/Icons";

interface AgendaSlideProps {
  onGoToSlide: (index: number) => void;
}

export default function AgendaSlide({ onGoToSlide }: AgendaSlideProps) {
  const completedCount = features.filter((f) => f.status === "completed").length;

  return (
    <div>
      <div className="anim inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-accent-cyan mb-5">
        <span className="w-[7px] h-[7px] rounded-full bg-accent-cyan animate-pulse-dot" />
        ผลงานที่ดำเนินการ
      </div>
      <h2 className="anim anim-d1 text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold tracking-[-0.02em] mb-3">
        รายการที่พัฒนาแล้วเสร็จ
      </h2>
      <p className="anim anim-d2 text-base text-text-sub leading-[1.8] max-w-[680px] flex items-center gap-3">
        ทั้งหมด {features.length} รายการ — สำเร็จแล้ว {completedCount} รายการ
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold px-3 py-1 rounded-full bg-accent-green/10 text-accent-green border border-accent-green/20">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-green" />
          {completedCount}/{features.length} Completed
        </span>
      </p>
      <div className="flex flex-col gap-3 mt-8">
        {features.map((feature, i) => (
          <button
            key={feature.id}
            onClick={() => onGoToSlide(i + 2)}
            className={`anim anim-d${i + 3} flex items-center gap-5 px-5 py-4 bg-white/[0.02] border border-border rounded-[14px] cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-accent-cyan/[0.04] hover:border-accent-cyan/[0.18] hover:translate-x-2 text-left w-full`}
          >
            {/* Status icon */}
            <span className={`${getIconBoxClass(feature.color)} font-mono text-sm font-bold w-9 h-9 rounded-[10px] flex items-center justify-center shrink-0`}>
              {feature.status === "completed" ? (
                <CheckIcon className="w-4 h-4" />
              ) : (
                String(feature.id).padStart(2, "0")
              )}
            </span>

            {/* Text */}
            <div className="flex-1 min-w-0">
              <div className="text-[15px] font-semibold">{feature.title}</div>
              <div className="text-[12px] text-text-label mt-0.5 flex flex-wrap gap-2">
                {feature.highlights.map((h) => (
                  <span key={h}>{h}</span>
                ))}
              </div>
            </div>

            {/* Status badge */}
            <span className="shrink-0 font-mono text-[10px] font-semibold px-2.5 py-1 rounded-md bg-accent-green/10 text-accent-green border border-accent-green/20 max-sm:hidden">
              เสร็จสิ้น
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
