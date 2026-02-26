export default function TitleSlide() {
  return (
    <div className="text-center">
      <div className="anim anim-d1 w-20 h-20 rounded-[22px] bg-linear-to-br from-accent-cyan to-accent-purple flex items-center justify-center mx-auto mb-8 font-mono font-extrabold text-[28px] text-bg relative overflow-hidden shadow-[0_0_60px_rgba(0,229,255,0.15)] logo-shine">
        HS
      </div>
      <div className="anim anim-d2 inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-accent-green mb-5">
        <span className="w-[7px] h-[7px] rounded-full bg-accent-green animate-pulse-dot" />
        ดำเนินการเสร็จสิ้น
      </div>
      <h1 className="anim anim-d3 text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[1.1] tracking-[-0.03em] mb-5">
        สรุปผลการพัฒนา<br />
        <span className="gradient-text">Open API Platform</span>
      </h1>
      <p className="anim anim-d4 text-[clamp(1rem,2vw,1.2rem)] text-text-sub leading-[1.8] max-w-[640px] mx-auto mb-10">
        รายงานผลการดำเนินงานพัฒนาระบบ Humansoft Open API Platform<br />
        พร้อมรายละเอียดความสามารถที่พัฒนาแล้วเสร็จทั้ง 5 ระบบ
      </p>
      <div className="anim anim-d5 flex items-center justify-center gap-8 mt-10 flex-wrap">
        <StatItem value="5/5" label="Features สำเร็จ" color="text-accent-green" />
        <Divider />
        <StatItem value="50+" label="API Endpoints" color="text-accent-cyan" />
        <Divider />
        <StatItem value="100%" label="ความคืบหน้า" color="text-accent-amber" />
        <Divider />
        <StatItem value="Q1/2026" label="ส่งมอบ" color="text-accent-purple" />
      </div>
    </div>
  );
}

function StatItem({ value, label, color }: { value: string; label: string; color: string }) {
  return (
    <div className="text-center">
      <div className={`font-mono text-[26px] font-bold ${color}`}>{value}</div>
      <div className="text-xs text-text-label mt-1">{label}</div>
    </div>
  );
}

function Divider() {
  return <div className="w-px h-9 bg-border max-md:hidden" />;
}
