"use client";

import { useState, useEffect, useMemo } from "react";
import { ReactFlow, Handle, Position, type Node, type Edge } from "@xyflow/react";
import "@xyflow/react/dist/style.css";

/* ─── Animation: 6 nodes, each goes running → completed ───
 * Step  0: empty
 * Step  1: node 1 appears (running)
 * Step  2: node 1 completed + edge → node 2 (running)
 * Step  3: node 2 completed + edge → node 3 (running)
 * Step  4: node 3 completed + edge → node 4 (running)
 * Step  5: node 4 completed + edge → node 5 (running)
 * Step  6: node 5 completed + edge → node 6 (running)
 * Step  7: node 6 completed — all done
 */

const TOTAL_STEPS = 7;
const STEP_DELAY = 700; // ms between each step

/* ─── Step definitions ─── */

interface StepDef {
  id: string;
  icon: string;
  iconBg: string;
  label: string;
  desc: string;
  tag: string;
}

const steps: StepDef[] = [
  {
    id: "payroll",
    icon: "📄",
    iconBg: "bg-accent-cyan/15",
    label: "สร้างไฟล์ Payroll",
    desc: "สร้างไฟล์ข้อมูลการจ่ายเงินเดือนจากระบบ Payroll",
    tag: "Payroll",
  },
  {
    id: "gpg",
    icon: "🔐",
    iconBg: "bg-accent-amber/15",
    label: "เข้ารหัสด้วย GPG",
    desc: "เข้ารหัสไฟล์ด้วย GPG Key เพื่อความปลอดภัย",
    tag: "Encrypt",
  },
  {
    id: "send-agent",
    icon: "📤",
    iconBg: "bg-accent-green/15",
    label: "ส่งไฟล์เข้า Agent Host",
    desc: "ส่งไฟล์ที่เข้ารหัสแล้วไปยัง KCashSync Agent",
    tag: "Agent",
  },
  {
    id: "agent-to-kbank",
    icon: "🏦",
    iconBg: "bg-accent-purple/15",
    label: "Agent Host → KBank Host",
    desc: "Agent อ่านไฟล์และส่งข้อมูลไปยัง KBank Host",
    tag: "H2H",
  },
  {
    id: "kbank-to-agent",
    icon: "✅",
    iconBg: "bg-accent-green/15",
    label: "KBank Host → Agent Host",
    desc: "KBank ประมวลผลและส่งผลลัพธ์กลับ Agent",
    tag: "Response",
  },
  {
    id: "agent-to-payroll",
    icon: "📥",
    iconBg: "bg-accent-rose/15",
    label: "Agent Host → Payroll",
    desc: "Agent ส่งผลลัพธ์กลับไปยังระบบ Payroll",
    tag: "Result",
  },
];

/* ─── Node animation state ─── */

interface NodeAnimData {
  visible: boolean;
  status: "completed" | "running" | "pending";
}

/* ─── Custom Step Node ─── */

function StepNode({ data }: { data: StepDef & { anim: NodeAnimData; stepNum: number } }) {
  return (
    <div
      className="relative bg-white/[0.04] border border-white/10 rounded-2xl px-5 py-3.5 w-[280px] text-center transition-all duration-500"
      style={{
        opacity: data.anim.visible ? 1 : 0,
        transform: data.anim.visible ? "translateY(0)" : "translateY(12px)",
      }}
    >
      {data.anim.status !== "pending" && <StatusBadge status={data.anim.status} />}
      <div className="absolute -top-2.5 left-4 flex items-center gap-1.5 font-mono text-[9px] font-bold px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/30">
        STEP {data.stepNum}
      </div>
      <Handle type="target" position={Position.Top} className="!w-2.5 !h-2.5 !bg-white/20 !border-white/30 !-top-[6px]" />
      <div className="flex items-center justify-center gap-2 mt-1">
        <span className={`w-5 h-5 rounded-md ${data.iconBg} flex items-center justify-center text-[11px]`}>
          {data.icon}
        </span>
        <span className="text-[13px] font-semibold text-white">{data.label}</span>
        <span className="font-mono text-[9px] font-semibold px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-white/40">
          {data.tag}
        </span>
      </div>
      <p className="text-[10px] text-white/30 mt-1">{data.desc}</p>
      <Handle type="source" position={Position.Bottom} className="!w-2.5 !h-2.5 !bg-white/20 !border-white/30 !-bottom-[6px]" />
    </div>
  );
}

/* ─── Status Badge ─── */

function StatusBadge({ status }: { status: "completed" | "running" | "pending" }) {
  if (status === "completed") {
    return (
      <div className="absolute -top-2.5 right-3 flex items-center gap-1 font-mono text-[9px] font-semibold px-2 py-0.5 rounded-full bg-accent-green/10 text-accent-green border border-accent-green/20">
        <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6L9 17l-5-5" />
        </svg>
        Completed
      </div>
    );
  }
  if (status === "running") {
    return (
      <div className="absolute -top-2.5 right-3 flex items-center gap-1 font-mono text-[9px] font-semibold px-2 py-0.5 rounded-full bg-accent-amber/10 text-accent-amber border border-accent-amber/20">
        <span className="w-1.5 h-1.5 rounded-full bg-accent-amber animate-pulse-dot" />
        Running
      </div>
    );
  }
  return null;
}

/* ─── Node Types ─── */

const nodeTypes = { step: StepNode };

/* ─── Animation logic ─── */

function getAnimState(step: number) {
  const nodeAnims: Record<string, NodeAnimData> = {};

  steps.forEach((s, i) => {
    const nodeStep = i + 1; // node i appears at step (i+1)
    if (step < nodeStep) {
      nodeAnims[s.id] = { visible: false, status: "pending" };
    } else if (step === nodeStep) {
      nodeAnims[s.id] = { visible: true, status: "running" };
    } else {
      nodeAnims[s.id] = { visible: true, status: "completed" };
    }
  });

  // Edge between node i and i+1 appears when node i+1 appears (step >= i+2)
  const visibleEdgeIds: string[] = [];
  for (let i = 0; i < steps.length - 1; i++) {
    if (step >= i + 2) {
      visibleEdgeIds.push(`e-${steps[i].id}-${steps[i + 1].id}`);
    }
  }

  return { nodeAnims, visibleEdgeIds };
}

/* ─── Static edge definitions ─── */

const NODE_GAP = 90;

const allEdges: Edge[] = steps.slice(0, -1).map((s, i) => ({
  id: `e-${s.id}-${steps[i + 1].id}`,
  source: s.id,
  target: steps[i + 1].id,
  animated: true,
  style: { stroke: "rgba(255,255,255,0.15)", strokeWidth: 1.5 },
}));

/* ─── Main Component ─── */

export default function KCashFlowDiagram({ isActive = false }: { isActive?: boolean }) {
  const [animStep, setAnimStep] = useState(0);

  // Reset when slide becomes inactive, start when active
  useEffect(() => {
    if (!isActive) {
      setAnimStep(0);
      return;
    }
    // Small delay before starting animation when slide enters
    const startTimer = setTimeout(() => setAnimStep(1), 400);
    return () => clearTimeout(startTimer);
  }, [isActive]);

  // Advance animation step by step
  useEffect(() => {
    if (!isActive || animStep === 0 || animStep >= TOTAL_STEPS) return;
    const timer = setTimeout(() => setAnimStep((s) => s + 1), STEP_DELAY);
    return () => clearTimeout(timer);
  }, [isActive, animStep]);

  const { nodeAnims, visibleEdgeIds } = useMemo(() => getAnimState(animStep), [animStep]);

  const nodes: Node[] = useMemo(
    () =>
      steps.map((s, i) => ({
        id: s.id,
        type: "step",
        position: { x: 60, y: i * NODE_GAP },
        data: { ...s, anim: nodeAnims[s.id], stepNum: i + 1 },
      })),
    [nodeAnims]
  );

  const edges: Edge[] = useMemo(
    () => allEdges.filter((e) => visibleEdgeIds.includes(e.id)),
    [visibleEdgeIds]
  );

  return (
    <div className="w-full h-[560px]">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        nodesDraggable={false}
        nodesConnectable={false}
        connectOnClick={false}
        deleteKeyCode={null}
        panOnDrag={false}
        zoomOnScroll={false}
        zoomOnPinch={false}
        zoomOnDoubleClick={false}
        preventScrolling={false}
        fitView
        fitViewOptions={{ padding: 0.1 }}
        proOptions={{ hideAttribution: true }}
        style={{ background: "transparent" }}
      />
    </div>
  );
}
