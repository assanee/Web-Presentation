import type { Feature, FeatureColor, VisualLine } from "@/data/features";
import { FeatureIcon, CheckIcon, getIconBoxClass } from "@/components/Icons";
import dynamic from "next/dynamic";

const KCashFlowDiagram = dynamic(() => import("@/components/KCashFlowDiagram"), {
  ssr: false,
  loading: () => <div className="w-full h-[520px] flex items-center justify-center text-text-label text-sm">Loading...</div>,
});

const colorTextMap: Record<FeatureColor, string> = {
  cyan: "text-accent-cyan",
  amber: "text-accent-amber",
  green: "text-accent-green",
  purple: "text-accent-purple",
  rose: "text-accent-rose",
};

interface FeatureSlideProps {
  feature: Feature;
  isActive?: boolean;
}

export default function FeatureSlide({ feature, isActive = false }: FeatureSlideProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-[60px] items-center">
      {/* Left */}
      <div>
        {/* Status + Number row */}
        <div className="anim flex items-center gap-3 mb-5">
          <div className={`${getIconBoxClass(feature.color)} w-12 h-12 rounded-[14px] flex items-center justify-center`}>
            <FeatureIcon featureId={feature.id} className="w-6 h-6" />
          </div>
          <StatusBadge status={feature.status} />
        </div>

        <div className={`anim anim-d1 font-mono text-xs font-bold tracking-[0.1em] mb-2 ${colorTextMap[feature.color]}`}>
          FEATURE {String(feature.id).padStart(2, "0")}
        </div>
        <h2
          className="anim anim-d2 text-[clamp(1.5rem,3vw,2.2rem)] font-extrabold leading-[1.15] tracking-tight mb-4"
          dangerouslySetInnerHTML={{ __html: feature.titleHtml }}
        />
        <p className="anim anim-d3 text-[15px] text-text-desc leading-[1.85] mb-5">
          {feature.description}
        </p>

        {/* Highlight chips */}
        <div className="anim anim-d4 flex flex-wrap gap-2 mb-2">
          {feature.highlights.map((h) => (
            <span
              key={h}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold py-1 px-2.5 rounded-md bg-white/5 border border-border-tag text-text-desc"
            >
              <CheckIcon className="w-2.5 h-2.5 text-accent-green" />
              {h}
            </span>
          ))}
        </div>
      </div>

      {/* Right — Visual */}
      <div className="anim anim-d3">
        <div className="rounded-[18px] border border-border overflow-hidden bg-[rgba(10,14,26,0.8)]">
          {/* Header */}
          <div className="flex items-center gap-2 px-[18px] py-3.5 bg-white/2 border-b border-border">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
            <span className="flex-1 text-center font-mono text-[11px] text-text-label">
              {feature.visualTitle}
            </span>
          </div>

          {/* Content */}
          <div className={feature.visualType === "flow" ? "p-2" : "p-6 font-mono text-[12.5px] leading-8 text-text-desc"}>
            {feature.visualType === "capabilities" ? (
              <CapabilityList capabilities={feature.capabilities} color={feature.color} />
            ) : feature.visualType === "ui-mockup" ? (
              <UIMockup rows={feature.mockupRows || []} color={feature.color} />
            ) : feature.visualType === "flow" ? (
              <KCashFlowDiagram isActive={isActive} />
            ) : (
              <TerminalOutput lines={feature.visualLines || []} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Status Badge ─── */
function StatusBadge({ status }: { status: string }) {
  if (status === "completed") {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold px-3 py-1.5 rounded-full bg-accent-green/10 text-accent-green border border-accent-green/20">
        <CheckIcon className="w-3 h-3" />
        ดำเนินการเสร็จสิ้น
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold px-3 py-1.5 rounded-full bg-accent-amber/10 text-accent-amber border border-accent-amber/20">
      <span className="w-1.5 h-1.5 rounded-full bg-accent-amber animate-pulse-dot" />
      กำลังดำเนินการ
    </span>
  );
}

/* ─── Capability List ─── */
function CapabilityList({ capabilities, color }: { capabilities: string[]; color: FeatureColor }) {
  return (
    <ul className="flex flex-col gap-3 p-1 font-sans">
      {capabilities.map((cap, i) => (
        <li key={i} className="flex items-start gap-3 text-sm text-text-desc leading-relaxed">
          <span className={`${getIconBoxClass(color)} w-[22px] h-[22px] rounded-[7px] flex items-center justify-center shrink-0 mt-0.5`}>
            <CheckIcon className="w-[13px] h-[13px]" />
          </span>
          {cap}
        </li>
      ))}
    </ul>
  );
}

/* ─── UI Mockup (API Key table) ─── */
function UIMockup({ rows, color }: { rows: { label: string; value: string; status?: string }[]; color: FeatureColor }) {
  return (
    <div className="font-sans">
      {/* Table header */}
      <div className="grid grid-cols-[1fr_auto] gap-4 px-3 pb-2 mb-2 border-b border-border text-[11px] text-text-muted font-semibold uppercase tracking-wider">
        <span>API Key</span>
        <span>Status</span>
      </div>
      {/* Table rows */}
      <div className="flex flex-col gap-1.5">
        {rows.map((row, i) => (
          <div
            key={i}
            className="grid grid-cols-[1fr_auto] gap-4 items-center px-3 py-2.5 rounded-lg bg-white/2 hover:bg-white/4 transition-colors"
          >
            <div>
              <div className="font-mono text-[12px] text-text-primary">{row.label}</div>
              <div className="text-[11px] text-text-label mt-0.5">{row.value}</div>
            </div>
            <span
              className={`font-mono text-[10px] font-semibold px-2 py-1 rounded-md ${
                row.status === "active"
                  ? "bg-accent-green/10 text-accent-green border border-accent-green/20"
                  : row.status === "revoked"
                    ? "bg-accent-rose/10 text-accent-rose border border-accent-rose/20"
                    : "bg-accent-amber/10 text-accent-amber border border-accent-amber/20"
              }`}
            >
              {row.status === "active" ? "Active" : row.status === "revoked" ? "Revoked" : "Pending"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Terminal Output ─── */
function TerminalOutput({ lines }: { lines: VisualLine[] }) {
  return (
    <div>
      {lines.map((line, i) => (
        <TerminalLine key={i} line={line} />
      ))}
    </div>
  );
}

function TerminalLine({ line }: { line: VisualLine }) {
  switch (line.type) {
    case "blank":
      return <span className="block">&nbsp;</span>;
    case "comment":
      return <span className="block text-text-comment">{line.content}</span>;
    case "prompt":
      return (
        <span className="block">
          <span className="text-accent-green">$ </span>
          <span className="text-text-primary">{line.content}</span>
        </span>
      );
    case "cmd":
      return <span className="block text-text-primary">{line.content}</span>;
    case "header":
      return (
        <span className="block">
          <span className="text-accent-purple">GET</span>{" "}
          <span className="text-text-primary">{line.content?.replace("GET ", "")}</span>
        </span>
      );
    case "key-val":
      return (
        <span className="block">
          <span className="text-accent-cyan">{line.key}</span>
          {line.value && <>: <span className="text-accent-green">{line.value}</span></>}
        </span>
      );
    case "output":
      return (
        <span className="block">
          {line.content?.includes("200 OK") ? (
            <>
              <span className="text-accent-cyan">Response</span>{" "}
              <span className="text-accent-green">200 OK</span>
            </>
          ) : (
            <span className="text-text-desc">{line.content}</span>
          )}
        </span>
      );
    case "json-open":
      return <span className="block">{"{"}</span>;
    case "json-close":
      return <span className="block">{"}"}</span>;
    case "json-field":
      return (
        <span className="block">
          {"  "}
          <span className="text-accent-cyan">{line.key}</span>:{" "}
          <span className={line.valueType === "string" ? "text-accent-green" : "text-accent-amber"}>
            {line.value}
          </span>
          ,
        </span>
      );
    case "success":
      return <span className="block text-accent-green">{line.content}</span>;
    default:
      return <span className="block">{line.content}</span>;
  }
}
