export type FeatureColor = "cyan" | "amber" | "green" | "purple" | "rose";
export type FeatureStatus = "completed" | "in-progress" | "planned";

export interface Feature {
  id: number;
  color: FeatureColor;
  title: string;
  titleHtml: string;
  description: string;
  tags: string[];
  status: FeatureStatus;
  highlights: string[];
  capabilities: string[];
  visualType: "capabilities" | "terminal" | "ui-mockup" | "flow";
  visualTitle: string;
  visualLines?: VisualLine[];
  mockupRows?: MockupRow[];
}

export interface VisualLine {
  type: "comment" | "prompt" | "cmd" | "key-val" | "output" | "success" | "blank" | "json-open" | "json-close" | "json-field" | "header";
  content?: string;
  key?: string;
  value?: string;
  valueType?: "string" | "number" | "success";
}

export interface MockupRow {
  label: string;
  value: string;
  status?: "active" | "revoked" | "pending";
}

export const features: Feature[] = [
  {
    id: 1,
    color: "cyan",
    title: "Open API — API Key Management",
    titleHtml: "Open API —<br/>API Key Management",
    description:
      "พัฒนาระบบจัดการ API Key สำหรับเชื่อมต่อระบบภายนอก รองรับการสร้าง ดู แก้ไข เพิกถอน และหมุนเวียน Key พร้อมระบบจัดการสิทธิ์การเข้าถึงข้อมูลอย่างละเอียด (Granular Permission) และ Preset สิทธิ์สำเร็จรูป",
    tags: ["APIM", "Granular Permission", "Key Rotation", "Preset"],
    status: "completed",
    highlights: ["CRUD API Keys", "Granular Permission", "Key Rotation", "Permission Preset"],
    capabilities: [
      "สร้าง ดู แก้ไข และเพิกถอน API Key ได้อย่างยืดหยุ่น",
      "Key Rotation เพื่อความปลอดภัยสูงสุด",
      "Granular Permission — ระดับ Resource/Action",
      "Preset สิทธิ์สำเร็จรูป เช่น Read-Only, Full Access",
      "Dashboard แสดงสถิติการใช้งาน Real-time",
    ],
    visualType: "ui-mockup",
    visualTitle: "API Key Management Console",
    mockupRows: [
      { label: "hs_live_k8x2...a9f1", value: "Production — Full Access", status: "active" },
      { label: "hs_live_m3p7...d4e2", value: "Staging — Read Only", status: "active" },
      { label: "hs_test_q1w9...b8c3", value: "Testing — Webhook Only", status: "active" },
      { label: "hs_live_j5n6...f7g0", value: "Legacy — Deprecated", status: "revoked" },
    ],
  },
  {
    id: 2,
    color: "amber",
    title: "Webhook Configuration & Event Subscription",
    titleHtml: "Webhook Configuration<br/>& Event Subscription",
    description:
      "พัฒนาระบบตั้งค่า Webhook Endpoint สำหรับรับข้อมูลเหตุการณ์จากระบบ HR แบบ Real-time รองรับการเลือก Event ที่ต้องการรับ แยกตามหมวดหมู่ พร้อมระบบทดสอบ Webhook แสดงผลลัพธ์แบบละเอียด",
    tags: ["Real-time", "Event-driven", "Webhook Test", "Retry Policy"],
    status: "completed",
    highlights: ["Endpoint Config", "Event Categories", "Test Webhook", "Event Log & Retry"],
    capabilities: [],
    visualType: "terminal",
    visualTitle: "Webhook Test — Result",
    visualLines: [
      { type: "comment", content: "# ทดสอบส่ง Webhook Event" },
      { type: "prompt", content: "curl -X POST /v2/webhooks/test \\" },
      { type: "cmd", content: '  -H "Authorization: Bearer hs_***" \\' },
      { type: "cmd", content: "  -d '{\"event\":\"employee.updated\"}'" },
      { type: "blank" },
      { type: "json-open" },
      { type: "json-field", key: '"status"', value: '"delivered"', valueType: "string" },
      { type: "json-field", key: '"response_code"', value: "200", valueType: "number" },
      { type: "json-field", key: '"latency_ms"', value: "142", valueType: "number" },
      { type: "json-close" },
      { type: "blank" },
      { type: "success", content: "✓ Webhook delivered successfully" },
    ],
  },
  {
    id: 3,
    color: "green",
    title: "OAuth 2.0 Client Configuration",
    titleHtml: "OAuth 2.0 Client<br/>Configuration",
    description:
      "พัฒนาระบบจัดการ OAuth 2.0 Client สำหรับการยืนยันตัวตนผ่าน API รองรับการกำหนด Scope, Redirect URI, อัพโหลดโลโก้ และหมุนเวียน Client Secret พร้อมระบบแสดง Secret ครั้งเดียวหลังสร้าง/หมุนเวียน",
    tags: ["OAuth 2.0", "Scopes", "Secret Rotation", "Redirect URI"],
    status: "completed",
    highlights: ["OAuth Client CRUD", "Scope Management", "Redirect URI", "Secret Rotation"],
    capabilities: [
      "สร้างและจัดการ OAuth 2.0 Client Application",
      "กำหนด Scope การเข้าถึงข้อมูลอย่างละเอียด",
      "จัดการ Redirect URI สำหรับ Authorization Flow",
      "อัพโหลดโลโก้สำหรับ Consent Screen",
      "Secret แสดงครั้งเดียว — ปลอดภัยสูงสุด",
    ],
    visualType: "capabilities",
    visualTitle: "OAuth 2.0 — Completed Features",
  },
  {
    id: 4,
    color: "purple",
    title: "Humansoft Open API Documentation",
    titleHtml: "Humansoft Open API<br/>Documentation",
    description:
      "พัฒนาระบบจัดการเอกสาร API แบบออนไลน์ รองรับการสร้าง แก้ไข และเผยแพร่เอกสาร พร้อมระบบ Version Control และตัวอย่างโค้ดสำหรับแต่ละ Endpoint เพื่อช่วยให้นักพัฒนาสามารถเข้าใจและใช้งาน API ได้ง่ายขึ้น",
    tags: ["API Docs", "Version Control", "Code Samples", "Interactive"],
    status: "completed",
    highlights: ["Interactive Docs", "Version Control", "Multi-lang Samples", "Full-text Search"],
    capabilities: [],
    visualType: "terminal",
    visualTitle: "API Documentation — Example",
    visualLines: [
      { type: "comment", content: "# GET Employee by ID" },
      { type: "header", content: "GET /api/v2/employees/{id}" },
      { type: "blank" },
      { type: "key-val", key: "Headers:", value: "" },
      { type: "cmd", content: "  Authorization: Bearer {token}" },
      { type: "cmd", content: "  Accept: application/json" },
      { type: "blank" },
      { type: "output", content: "Response 200 OK" },
      { type: "json-open" },
      { type: "json-field", key: '"id"', value: "1024", valueType: "number" },
      { type: "json-field", key: '"name"', value: '"สมชาย ใจดี"', valueType: "string" },
      { type: "json-field", key: '"department"', value: '"Engineering"', valueType: "string" },
      { type: "json-close" },
    ],
  },
  {
    id: 5,
    color: "rose",
    title: "K-Cash Connect Plus & KCashSync Agent",
    titleHtml: "K-Cash Connect Plus<br/>& KCashSync Agent",
    description:
      "พัฒนาระบบเชื่อมต่อกับบริการ K-Cash Connect Plus และ KCashSync Agent สำหรับการส่งข้อมูลแบบ Host to Host กับธนาคาร รองรับการแสดงผลการดำเนินการแบบ Real-time และระบบแจ้งเตือนเมื่อเกิดข้อผิดพลาดในการส่งข้อมูล",
    tags: ["Host to Host", "K-Cash Connect+", "KCashSync Agent", "Real-time Alert"],
    status: "completed",
    highlights: ["Host to Host Integration", "Real-time Tracking", "Error Notification", "Batch Processing"],
    capabilities: [],
    visualType: "flow",
    visualTitle: "KCashSync — Workflow",
  },
];
