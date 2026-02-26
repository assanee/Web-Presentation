import { GlobeIcon, MailIcon, FileIcon } from "@/components/Icons";

export default function ThankYouSlide() {
  return (
    <div className="text-center">
      <div className="anim anim-d1 w-[72px] h-[72px] rounded-[20px] bg-linear-to-br from-accent-cyan to-accent-purple flex items-center justify-center mx-auto mb-8 font-mono font-extrabold text-2xl text-bg relative overflow-hidden logo-shine">
        HS
      </div>
      <h1 className="anim anim-d2 text-[clamp(2.6rem,6vw,5rem)] font-extrabold leading-[1.1] tracking-tight mb-4">
        <span className="gradient-text">Thank You</span>
      </h1>
      <p className="anim anim-d3 text-[clamp(1rem,2vw,1.2rem)] text-text-sub leading-[1.8] max-w-170 mx-auto mb-6">
        ขอบคุณที่รับฟังการนำเสนอ<br />
        ระบบทั้งหมดพร้อมใช้งานจริงแล้ว หากมีข้อสงสัยสามารถติดต่อได้ตามช่องทางด้านล่าง
      </p>

      {/* Next steps */}
      <div className="anim anim-d4 inline-flex items-center gap-2 font-mono text-[11px] font-semibold px-4 py-2 rounded-full bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20 mb-10">
        <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse-dot" />
        พร้อมเปิดใช้งาน Production
      </div>

      <div className="anim anim-d5 flex items-center justify-center gap-8 flex-wrap max-md:flex-col max-md:gap-4">
        <ContactItem
          icon={<GlobeIcon className="w-[18px] h-[18px]" />}
          iconColor="stroke-accent-cyan"
          label="API Portal"
          text="api.humansoft.co.th"
        />
        <ContactItem
          icon={<MailIcon className="w-[18px] h-[18px]" />}
          iconColor="stroke-accent-amber"
          label="Support"
          text="support@humansoft.co.th"
        />
        <ContactItem
          icon={<FileIcon className="w-[18px] h-[18px]" />}
          iconColor="stroke-accent-green"
          label="Documentation"
          text="docs.humansoft.co.th"
        />
      </div>
    </div>
  );
}

function ContactItem({
  icon,
  iconColor,
  label,
  text,
}: {
  icon: React.ReactNode;
  iconColor: string;
  label: string;
  text: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className={`w-10 h-10 rounded-[10px] bg-white/4 border border-border flex items-center justify-center ${iconColor}`}>
        {icon}
      </div>
      <div className="text-left">
        <div className="text-[10px] font-mono font-semibold text-text-muted uppercase tracking-wider">{label}</div>
        <div className="text-sm text-text-desc">{text}</div>
      </div>
    </div>
  );
}
