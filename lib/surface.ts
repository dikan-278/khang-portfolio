// Copy for the workspace surface (labels, status lines, empty states) and the
// three briefs a visitor can hand to the agent run. CV facts stay in
// lib/content.ts; everything here is interface language or names artifacts
// after a real engagement. Every outcome line below restates a CV fact.

import type { Locale } from "./content";

export type SectionId = "overview" | "inbox" | "run" | "work" | "career" | "credentials" | "message";

export const SECTION_ORDER: SectionId[] = ["overview", "inbox", "run", "work", "career", "credentials", "message"];

export type Brief = {
  id: string;
  // case study this brief opens in the record view (lib/content.ts slug)
  caseSlug: string;
  client: string;
  from: string;
  request: string;
  scope: string;
  // one named artifact per phase, in lib/content.ts phase order
  artifacts: string[];
  outcome: string;
};

export type SurfaceCopy = {
  workspace: string;
  sections: Record<SectionId, string>;
  navLabel: string;
  agentsLabel: string;
  agentState: { idle: string; working: string; done: string };
  language: string;
  downloadCv: string;
  message: string;
  openToWork: string;
  // overview
  props: { status: string; statusValue: string; basedIn: string; experience: string; experienceValue: string; domains: string; deliveredFor: string; toolkit: string };
  runCta: string;
  telemetry: string;
  telemetryNote: string;
  // inbox
  inboxTitle: string;
  inboxHint: string;
  inboxFrom: string;
  pickedLabel: string;
  sampleBriefs: string;
  runIt: string;
  // run
  runTitle: string;
  runReplay: string;
  phaseOf: (n: number, total: number) => string;
  runState: { queued: string; running: string; gate: string; approved: string; complete: string };
  agentsAtWork: string;
  artifacts: string;
  checkpoint: string;
  signed: string;
  evidence: string;
  completeLine: (phases: number, artifacts: number) => string;
  outcomeLabel: string;
  jumpToPhase: string;
  openCase: (client: string) => string;
  noArtifacts: string;
  queuedNote: string;
  pending: string;
  // records
  recordsTitle: string;
  recordFields: { client: string; role: string; period: string; team: string; status: string; result: string };
  statusLive: string;
  statusShipped: string;
  problem: string;
  approach: string;
  outcome: string;
  aiNote: string;
  fromYourBrief: string;
  // career + credentials
  careerTitle: string;
  showMore: string;
  showLess: string;
  credentialsTitle: string;
  education: string;
  certifications: string;
  capabilities: string;
  // message
  messageTitle: string;
  messageLead: string;
  to: string;
  subject: string;
  subjectValue: string;
  body: string;
  draft: (briefTitle: string | null) => string;
  send: string;
  sendNote: string;
  copyEmail: string;
  copied: string;
  phone: string;
  footer: string;
  statusBar: { connected: string; idle: string };
};

const en: SurfaceCopy = {
  workspace: "Khang's workspace",
  sections: {
    overview: "Overview",
    inbox: "Inbox",
    run: "Agent run",
    work: "Case studies",
    career: "Career",
    credentials: "Credentials",
    message: "Message",
  },
  navLabel: "Workspace sections",
  agentsLabel: "Agent team",
  agentState: { idle: "Idle", working: "Working", done: "Done" },
  language: "Language",
  downloadCv: "Download CV",
  message: "Message Khang",
  openToWork: "Open to work",
  props: {
    status: "Status",
    statusValue: "Open to BA, PM and PO roles",
    basedIn: "Based in",
    experience: "Experience",
    experienceValue: "4+ years, full delivery cycle",
    domains: "Domains",
    deliveredFor: "Delivered for",
    toolkit: "Works in",
  },
  runCta: "Hand the agents a brief",
  telemetry: "Delivery record",
  telemetryNote: "Figures from the CV, not estimates.",
  inboxTitle: "Inbox",
  inboxHint: "Pick a brief. Scroll, and my agent team runs it phase by phase.",
  inboxFrom: "From",
  pickedLabel: "Selected",
  sampleBriefs: "Sample briefs",
  runIt: "Run it",
  runTitle: "Agent run",
  runReplay: "Replay of my delivery workflow on the brief you picked. Outcomes are from the real project.",
  phaseOf: (n, total) => `Phase ${n} of ${total}`,
  runState: { queued: "Queued", running: "Running", gate: "Waiting for Khang", approved: "Approved", complete: "Run complete" },
  agentsAtWork: "Agents at work",
  artifacts: "Artifacts",
  checkpoint: "Human checkpoint",
  signed: "Signed off by Khang",
  evidence: "From my projects",
  completeLine: (phases, artifacts) => `${phases} phases, ${artifacts} artifacts, every gate signed by a human.`,
  outcomeLabel: "Real outcome",
  jumpToPhase: "Jump to phase",
  openCase: (client) => `Open the ${client} case`,
  noArtifacts: "Nothing yet. Artifacts land here as agents finish.",
  queuedNote: "Brief received. Keep scrolling to start the run.",
  pending: "In progress",
  recordsTitle: "Case studies",
  recordFields: { client: "Client", role: "Role", period: "Period", team: "Team", status: "Status", result: "Result" },
  statusLive: "Live",
  statusShipped: "Shipped",
  problem: "Problem",
  approach: "Approach",
  outcome: "Outcome",
  aiNote: "AI in the loop",
  fromYourBrief: "The brief you ran",
  careerTitle: "Career history",
  showMore: "Show all",
  showLess: "Show less",
  credentialsTitle: "Credentials",
  education: "Education",
  certifications: "Certifications",
  capabilities: "Capabilities",
  messageTitle: "Message",
  messageLead: "Hiring for a BA, PM or PO role? Write to me here.",
  to: "To",
  subject: "Subject",
  subjectValue: "Role conversation",
  body: "Message",
  draft: (brief) =>
    brief
      ? `Hi Khang,\n\nI ran the "${brief}" brief on your site. We have a role that could fit, and I'd like to talk about it.\n\n`
      : "Hi Khang,\n\nWe have a role that could fit, and I'd like to talk about it.\n\n",
  send: "Send via email",
  sendNote: "Opens your email app with this draft.",
  copyEmail: "Copy address",
  copied: "Copied",
  phone: "Phone",
  footer: "Built with Next.js and the scroll-craft design standard.",
  statusBar: { connected: "Claude Code connected", idle: "Agents idle" },
};

const vi: SurfaceCopy = {
  workspace: "Workspace của Khang",
  sections: {
    overview: "Tổng quan",
    inbox: "Hộp thư",
    run: "Agent chạy",
    work: "Dự án",
    career: "Sự nghiệp",
    credentials: "Bằng cấp",
    message: "Nhắn tin",
  },
  navLabel: "Các mục trong workspace",
  agentsLabel: "Đội agent",
  agentState: { idle: "Chờ", working: "Đang làm", done: "Xong" },
  language: "Ngôn ngữ",
  downloadCv: "Tải CV",
  message: "Nhắn cho Khang",
  openToWork: "Sẵn sàng nhận việc",
  props: {
    status: "Trạng thái",
    statusValue: "Nhận vị trí BA, PM và PO",
    basedIn: "Nơi ở",
    experience: "Kinh nghiệm",
    experienceValue: "4+ năm, trọn vòng đời dự án",
    domains: "Lĩnh vực",
    deliveredFor: "Đã triển khai cho",
    toolkit: "Công cụ",
  },
  runCta: "Giao brief cho đội agent",
  telemetry: "Kết quả triển khai",
  telemetryNote: "Số liệu lấy từ CV, không ước tính.",
  inboxTitle: "Hộp thư",
  inboxHint: "Chọn một brief. Cuộn xuống, đội agent của tôi sẽ chạy nó qua từng giai đoạn.",
  inboxFrom: "Từ",
  pickedLabel: "Đã chọn",
  sampleBriefs: "Brief mẫu",
  runIt: "Chạy brief",
  runTitle: "Agent chạy",
  runReplay: "Mô phỏng lại quy trình triển khai của tôi trên brief bạn chọn. Kết quả là của dự án thật.",
  phaseOf: (n, total) => `Giai đoạn ${n}/${total}`,
  runState: { queued: "Chờ chạy", running: "Đang chạy", gate: "Chờ Khang duyệt", approved: "Đã duyệt", complete: "Hoàn tất" },
  agentsAtWork: "Agent đang làm",
  artifacts: "Tài liệu",
  checkpoint: "Điểm duyệt của con người",
  signed: "Khang đã duyệt",
  evidence: "Từ dự án của tôi",
  completeLine: (phases, artifacts) => `${phases} giai đoạn, ${artifacts} tài liệu, mọi điểm duyệt đều do con người ký.`,
  outcomeLabel: "Kết quả thật",
  jumpToPhase: "Đến giai đoạn",
  openCase: (client) => `Xem dự án ${client}`,
  noArtifacts: "Chưa có. Tài liệu sẽ xuất hiện ở đây khi agent làm xong.",
  queuedNote: "Đã nhận brief. Cuộn tiếp để bắt đầu chạy.",
  pending: "Đang làm",
  recordsTitle: "Dự án tiêu biểu",
  recordFields: { client: "Khách hàng", role: "Vai trò", period: "Thời gian", team: "Đội ngũ", status: "Trạng thái", result: "Kết quả" },
  statusLive: "Đang chạy",
  statusShipped: "Đã bàn giao",
  problem: "Vấn đề",
  approach: "Cách làm",
  outcome: "Kết quả",
  aiNote: "AI trong quy trình",
  fromYourBrief: "Brief bạn vừa chạy",
  careerTitle: "Quá trình làm việc",
  showMore: "Xem thêm",
  showLess: "Thu gọn",
  credentialsTitle: "Bằng cấp",
  education: "Học vấn",
  certifications: "Chứng chỉ",
  capabilities: "Năng lực",
  messageTitle: "Nhắn tin",
  messageLead: "Bạn đang tuyển BA, PM hoặc PO? Viết cho tôi ở đây.",
  to: "Đến",
  subject: "Tiêu đề",
  subjectValue: "Trao đổi về vị trí",
  body: "Nội dung",
  draft: (brief) =>
    brief
      ? `Chào Khang,\n\nTôi đã chạy brief "${brief}" trên trang của bạn. Bên tôi có một vị trí có thể phù hợp, muốn trao đổi thêm.\n\n`
      : "Chào Khang,\n\nBên tôi có một vị trí có thể phù hợp, muốn trao đổi thêm.\n\n",
  send: "Gửi qua email",
  sendNote: "Mở ứng dụng email của bạn với bản nháp này.",
  copyEmail: "Sao chép địa chỉ",
  copied: "Đã sao chép",
  phone: "Điện thoại",
  footer: "Xây dựng bằng Next.js theo chuẩn thiết kế scroll-craft.",
  statusBar: { connected: "Claude Code đã kết nối", idle: "Agent đang chờ" },
};

export const surfaceCopy: Record<Locale, SurfaceCopy> = { en, vi };

// Artifact names follow the seven phases in lib/content.ts:
// discover, analyze, design, plan, build, test, launch.
const briefsEn: Brief[] = [
  {
    id: "crm",
    caseSlug: "vietravel-crm",
    client: "Vietravel",
    from: "Head of Sales",
    request: "Can we sync booking data into the new CRM, so Sales, Marketing and Customer Service see the same customer?",
    scope: "CRM · Booking · CDP",
    artifacts: [
      "Stakeholder map: Sales, Marketing, Customer Service",
      "BRD: CRM ↔ Booking ↔ CDP customer sync",
      "Data mapping: booking record to CRM contact",
      "CRM rollout plan in JIRA, 20+ person team",
      "Vendor customization impact log",
      "UAT scripts per department",
      "Go-live checklist for 500+ users",
    ],
    outcome: "In delivery: CRM rollout for 500+ users across departments, run with a 20+ person team.",
  },
  {
    id: "lms",
    caseSlug: "astrazeneca-lms",
    client: "AstraZeneca Vietnam",
    from: "HR Business Partner",
    request: "We need a training and compliance LMS with SSO and HR data sync, and an AI assistant for learners.",
    scope: "LMS · SSO · AI chatbot",
    artifacts: [
      "Vision and MVP scope: training, compliance, onboarding",
      "SRS: SSO and HR data sync",
      "Learning path flows and wireframes in Figma",
      "10-week MVP sprint plan",
      "Change log for the AI chatbot scope",
      "UAT scripts and satisfaction survey",
      "Rollout and training deck for 300+ employees",
    ],
    outcome: "Shipped: MVP in 10 weeks, 300+ employees, 92% satisfaction in UAT.",
  },
  {
    id: "draw",
    caseSlug: "kbank-lucky-draw",
    client: "KBank Vietnam",
    from: "Campaign Manager",
    request: "The gold reward campaign needs a lucky draw that is transparent and auditable at national scale.",
    scope: "Banking · Compliance · B2C",
    artifacts: [
      "Campaign goals and compliance constraints",
      "Requirements: draw rules and audit trail",
      "Draw flow and eligibility logic",
      "Delivery plan for a team of four",
      "Change assessment against compliance rules",
      "Test cases for draw fairness and records",
      "Launch checklist for the campaign",
    ],
    outcome: "Shipped: a transparent draw over 20M+ customer records, campaign and compliance requirements met.",
  },
];

const briefsVi: Brief[] = [
  {
    ...briefsEn[0],
    from: "Trưởng phòng Kinh doanh",
    request: "Mình đồng bộ dữ liệu booking vào CRM mới được không, để Sales, Marketing và CSKH cùng nhìn một khách hàng?",
    artifacts: [
      "Bản đồ các bên liên quan: Sales, Marketing, CSKH",
      "BRD: đồng bộ khách hàng CRM ↔ Booking ↔ CDP",
      "Data mapping: bản ghi booking sang contact CRM",
      "Kế hoạch triển khai CRM trên JIRA, đội 20+ người",
      "Nhật ký tác động tùy chỉnh của nhà cung cấp",
      "Kịch bản UAT cho từng phòng ban",
      "Checklist go-live cho 500+ người dùng",
    ],
    outcome: "Đang triển khai: CRM cho 500+ người dùng ở nhiều phòng ban, đội 20+ người.",
  },
  {
    ...briefsEn[1],
    from: "HR Business Partner",
    request: "Bên mình cần LMS cho đào tạo và tuân thủ, có SSO, đồng bộ dữ liệu HR và trợ lý AI cho học viên.",
    artifacts: [
      "Tầm nhìn và phạm vi MVP: đào tạo, tuân thủ, hội nhập",
      "SRS: SSO và đồng bộ dữ liệu HR",
      "Luồng lộ trình học và wireframe trên Figma",
      "Kế hoạch sprint MVP 10 tuần",
      "Nhật ký thay đổi phạm vi chatbot AI",
      "Kịch bản UAT và khảo sát mức độ hài lòng",
      "Tài liệu triển khai và đào tạo cho 300+ nhân viên",
    ],
    outcome: "Đã bàn giao: MVP trong 10 tuần, 300+ nhân viên, 92% hài lòng trong UAT.",
  },
  {
    ...briefsEn[2],
    from: "Quản lý chiến dịch",
    request: "Chiến dịch thưởng vàng cần hệ thống quay số minh bạch, kiểm toán được ở quy mô toàn quốc.",
    artifacts: [
      "Mục tiêu chiến dịch và ràng buộc tuân thủ",
      "Yêu cầu: luật quay số và dấu vết kiểm toán",
      "Luồng quay số và logic điều kiện tham gia",
      "Kế hoạch triển khai cho đội 4 người",
      "Đánh giá thay đổi theo quy định tuân thủ",
      "Test case cho tính công bằng và dữ liệu",
      "Checklist ra mắt chiến dịch",
    ],
    outcome: "Đã bàn giao: quay số minh bạch trên 20M+ hồ sơ khách hàng, đạt yêu cầu chiến dịch và tuân thủ.",
  },
];

export const briefs: Record<Locale, Brief[]> = { en: briefsEn, vi: briefsVi };
