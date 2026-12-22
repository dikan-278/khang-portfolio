// BA work samples — ILLUSTRATIVE artifacts built on hypothetical scenarios.
// They show how Khang documents (BRD → process → stories → rules); they are
// NOT client deliverables (those stay under NDA) and claim no real metrics.
// Every sample is labelled as such in the UI via `disclaimer`.

import type { Locale } from "./content";

export type FlowStep = {
  lane: number; // index into lanes
  label: string;
  kind: "start" | "task" | "gateway" | "end";
  // Gateways: label on the "yes" arrow + the alternative path shown under the diamond
  yes?: string;
  no?: string;
};

export type Story = {
  id: string;
  asA: string;
  iWant: string;
  soThat: string;
  ac: string[]; // Given / When / Then lines
};

export type DecisionTable = {
  conditions: string[];
  action: string;
  rows: { values: string[]; result: string }[];
  note?: string;
};

export type Sample = {
  slug: string;
  domain: string;
  title: string;
  summary: string;
  brd: {
    objective: string;
    inScope: string[];
    outScope: string[];
    kpis: string[];
    rules: { id: string; text: string }[];
  };
  flow: { lanes: string[]; steps: FlowStep[] };
  stories: Story[];
  table: DecisionTable;
  gradient: string;
};

export type SamplesContent = {
  label: string;
  title: string;
  subtitle: string;
  disclaimer: string;
  tabs: { brd: string; flow: string; stories: string; rules: string };
  brdLabels: { objective: string; inScope: string; outScope: string; kpis: string; rules: string };
  storyLabels: { asA: string; iWant: string; soThat: string; ac: string };
  flowHint: string;
  samples: Sample[];
};

// ---------------------------------------------------------------------------
const en: SamplesContent = {
  label: "Work samples",
  title: "How I document.",
  subtitle:
    "Two end-to-end BA packs — from business requirement to process, user stories and business rules — for the domains I work in.",
  disclaimer:
    "Illustrative samples on hypothetical scenarios. Real client deliverables stay under NDA; no figures here describe a real company.",
  tabs: { brd: "BRD excerpt", flow: "Process (BPMN)", stories: "User stories", rules: "Decision table" },
  brdLabels: {
    objective: "Business objective",
    inScope: "In scope",
    outScope: "Out of scope",
    kpis: "Success metrics",
    rules: "Business rules",
  },
  storyLabels: { asA: "As a", iWant: "I want", soThat: "so that", ac: "Acceptance criteria" },
  flowHint: "Swimlane view · scroll sideways on small screens",
  samples: [
    {
      slug: "ewallet-loyalty",
      domain: "Payments · Loyalty",
      title: "E-wallet cashback & loyalty tiers",
      summary:
        "An e-wallet wants to lift repeat payments by rewarding users with tier-based cashback, without letting campaign costs run over budget.",
      brd: {
        objective:
          "Increase monthly repeat payments by rewarding active users with cashback that scales with their loyalty tier, while capping campaign spend per user and per merchant.",
        inScope: [
          "Tier calculation (Silver / Gold / Platinum) from 90-day payment activity",
          "Cashback at checkout for QR and bill payments",
          "Budget caps per campaign, per user per month, per merchant",
          "Cashback history and tier progress in the app",
        ],
        outScope: [
          "Points redemption marketplace",
          "Partner-funded campaigns (phase 2)",
          "Changes to the core payment authorisation flow",
        ],
        kpis: [
          "Repeat-payment rate of users reaching Gold",
          "Cashback cost per incremental transaction",
          "Share of campaigns closed within budget",
        ],
        rules: [
          { id: "BR-01", text: "Tier is recalculated nightly from successful payments in the last 90 days; refunds are excluded." },
          { id: "BR-02", text: "Cashback is credited only after the payment is settled, never on authorisation." },
          { id: "BR-03", text: "A user earns at most the monthly cap of their tier; the excess is not carried over." },
          { id: "BR-04", text: "When a campaign reaches 100% of budget it stops immediately; in-flight payments get no cashback and are told why." },
          { id: "BR-05", text: "If a payment that earned cashback is refunded, the cashback is clawed back from the wallet balance." },
        ],
      },
      flow: {
        lanes: ["Customer", "E-wallet app", "Loyalty engine", "Payment core"],
        steps: [
          { lane: 0, label: "Scan QR & confirm", kind: "start" },
          { lane: 1, label: "Send payment request", kind: "task" },
          { lane: 3, label: "Authorise & settle", kind: "task" },
          { lane: 2, label: "Eligible & budget left?", kind: "gateway", yes: "Yes", no: "No → notify, no cashback" },
          { lane: 2, label: "Calculate cashback by tier", kind: "task" },
          { lane: 3, label: "Credit cashback", kind: "task" },
          { lane: 1, label: "Show receipt + tier progress", kind: "task" },
          { lane: 0, label: "Payment done", kind: "end" },
        ],
      },
      stories: [
        {
          id: "US-01",
          asA: "Gold-tier user",
          iWant: "to see the cashback I will get before I confirm a payment",
          soThat: "I choose the e-wallet over paying by card",
          ac: [
            "Given I am Gold and the merchant is in an active campaign",
            "When I open the payment confirmation screen",
            "Then I see the expected cashback amount and my remaining monthly cap",
            "And if the campaign budget is exhausted, I see 'Cashback unavailable' instead of an amount",
          ],
        },
        {
          id: "US-02",
          asA: "campaign manager",
          iWant: "campaigns to stop automatically when the budget is used up",
          soThat: "we never pay out more than was approved",
          ac: [
            "Given a campaign with a budget of X",
            "When cumulative credited cashback reaches X",
            "Then the campaign status changes to 'Closed – budget' within 1 minute",
            "And no new payment is evaluated against it",
          ],
        },
        {
          id: "US-03",
          asA: "user who refunds a purchase",
          iWant: "the cashback adjustment to be explained in my history",
          soThat: "the change in my balance is not a surprise",
          ac: [
            "Given I received cashback on a payment",
            "When that payment is fully refunded",
            "Then the cashback is deducted and a 'Cashback reversed' entry links to the original payment",
          ],
        },
      ],
      table: {
        conditions: ["Tier", "Merchant category", "Campaign active"],
        action: "Cashback",
        rows: [
          { values: ["Silver", "Any", "No"], result: "0%" },
          { values: ["Silver", "F&B / Retail", "Yes"], result: "2% · cap 50k/month" },
          { values: ["Gold", "F&B / Retail", "Yes"], result: "4% · cap 150k/month" },
          { values: ["Gold", "Bills / Utilities", "Yes"], result: "1% · cap 50k/month" },
          { values: ["Platinum", "Any", "Yes"], result: "5% · cap 300k/month" },
          { values: ["Any", "Any", "Budget = 0"], result: "0% + notice" },
        ],
        note: "Rates and caps are illustrative. Rows are evaluated top-down; an exhausted budget overrides every tier.",
      },
      gradient: "linear-gradient(135deg, #00D084 0%, #0693E3 60%, #0859D4 100%)",
    },
    {
      slug: "securities-ekyc",
      domain: "Securities · Onboarding",
      title: "Online account opening with eKYC",
      summary:
        "A brokerage wants investors to open a trading account fully online, routing only risky cases to compliance instead of reviewing every file by hand.",
      brd: {
        objective:
          "Let retail investors open a securities account on mobile in one session, with automatic approval for clean eKYC results and a manual-review queue for exceptions.",
        inScope: [
          "ID card capture (OCR) and face-match liveness via an eKYC provider",
          "Watchlist / sanctions screening before activation",
          "Risk-based routing: auto-approve, manual review, reject",
          "E-contract signing and trading-account activation",
        ],
        outScope: [
          "Margin account opening",
          "Foreign investor onboarding",
          "Changes to the core trading system's order flow",
        ],
        kpis: [
          "Share of applications approved without manual review",
          "Median time from start to active account",
          "Manual-review SLA met by compliance",
        ],
        rules: [
          { id: "BR-01", text: "An account is activated only after eKYC passes, screening is clear and the e-contract is signed." },
          { id: "BR-02", text: "Any watchlist hit routes to compliance review, whatever the eKYC score." },
          { id: "BR-03", text: "Applicants may retry face capture up to 3 times; after that the file goes to manual review." },
          { id: "BR-04", text: "OCR fields the applicant edits by hand are flagged and shown side by side to the reviewer." },
          { id: "BR-05", text: "Rejected applicants receive a reason category, never the raw screening result." },
        ],
      },
      flow: {
        lanes: ["Investor", "Mobile app", "eKYC provider", "Compliance", "Core / back-office"],
        steps: [
          { lane: 0, label: "Start account opening", kind: "start" },
          { lane: 1, label: "Capture ID + selfie", kind: "task" },
          { lane: 2, label: "OCR + face match", kind: "task" },
          { lane: 4, label: "Watchlist screening", kind: "task" },
          { lane: 1, label: "Clean result?", kind: "gateway", yes: "Yes", no: "No → compliance review queue" },
          { lane: 0, label: "Sign e-contract", kind: "task" },
          { lane: 4, label: "Create & activate account", kind: "task" },
          { lane: 0, label: "Ready to trade", kind: "end" },
        ],
      },
      stories: [
        {
          id: "US-01",
          asA: "new investor",
          iWant: "to open an account from my phone without visiting a branch",
          soThat: "I can start trading the same day",
          ac: [
            "Given my ID and selfie pass eKYC and screening is clear",
            "When I sign the e-contract",
            "Then my account is activated and I receive my account number in the app",
          ],
        },
        {
          id: "US-02",
          asA: "compliance officer",
          iWant: "a queue of only the exception files, with the reason each was routed",
          soThat: "I spend review time where the risk is",
          ac: [
            "Given an application with a watchlist hit or a low match score",
            "When it enters the review queue",
            "Then I see the routing reason, OCR vs. edited fields side by side, and the ID/selfie images",
            "And I can approve, reject with a reason category, or request new documents",
          ],
        },
        {
          id: "US-03",
          asA: "investor whose face capture failed",
          iWant: "clear guidance before each retry",
          soThat: "I don't give up halfway",
          ac: [
            "Given my face match failed",
            "When I retry",
            "Then I see tips (lighting, glasses, framing) and the number of attempts left",
            "And after the 3rd failure my file moves to manual review instead of being rejected",
          ],
        },
      ],
      table: {
        conditions: ["Face match", "OCR confidence", "Watchlist"],
        action: "Route",
        rows: [
          { values: ["High", "High", "Clear"], result: "Auto-approve" },
          { values: ["High", "Low / edited", "Clear"], result: "Manual review" },
          { values: ["Medium", "Any", "Clear"], result: "Manual review" },
          { values: ["Low (3 attempts)", "Any", "Clear"], result: "Manual review" },
          { values: ["Any", "Any", "Hit"], result: "Compliance review" },
          { values: ["Document invalid", "—", "—"], result: "Reject · ask for a new ID" },
        ],
        note: "High / Medium / Low thresholds are agreed with the eKYC provider and compliance; values are illustrative.",
      },
      gradient: "linear-gradient(135deg, #1D1D1F 0%, #2B2E3A 55%, #0859D4 100%)",
    },
  ],
};

// ---------------------------------------------------------------------------
const vi: SamplesContent = {
  label: "Tài liệu mẫu",
  title: "Cách tôi viết tài liệu.",
  subtitle:
    "Hai bộ tài liệu BA trọn vẹn — từ yêu cầu nghiệp vụ đến quy trình, user story và quy tắc nghiệp vụ — trong các lĩnh vực tôi làm việc.",
  disclaimer:
    "Mẫu minh hoạ trên tình huống giả định. Tài liệu thật của khách hàng được bảo mật (NDA); không số liệu nào ở đây mô tả một công ty có thật.",
  tabs: { brd: "Trích BRD", flow: "Quy trình (BPMN)", stories: "User story", rules: "Bảng quyết định" },
  brdLabels: {
    objective: "Mục tiêu nghiệp vụ",
    inScope: "Trong phạm vi",
    outScope: "Ngoài phạm vi",
    kpis: "Chỉ số thành công",
    rules: "Quy tắc nghiệp vụ",
  },
  storyLabels: { asA: "Là", iWant: "tôi muốn", soThat: "để", ac: "Tiêu chí chấp nhận" },
  flowHint: "Dạng swimlane · màn hình nhỏ hãy vuốt ngang",
  samples: [
    {
      slug: "ewallet-loyalty",
      domain: "Thanh toán · Loyalty",
      title: "Hoàn tiền & hạng thành viên ví điện tử",
      summary:
        "Một ví điện tử muốn tăng tần suất thanh toán lặp lại bằng hoàn tiền theo hạng thành viên, mà không để chi phí chiến dịch vượt ngân sách.",
      brd: {
        objective:
          "Tăng số giao dịch lặp lại hằng tháng bằng cách hoàn tiền cho người dùng tích cực theo hạng thành viên, đồng thời giới hạn chi phí theo người dùng và theo merchant.",
        inScope: [
          "Tính hạng (Bạc / Vàng / Bạch kim) từ hoạt động thanh toán 90 ngày",
          "Hoàn tiền khi thanh toán QR và hoá đơn",
          "Trần ngân sách theo chiến dịch, theo người dùng/tháng, theo merchant",
          "Lịch sử hoàn tiền và tiến độ lên hạng trong app",
        ],
        outScope: [
          "Sàn đổi điểm",
          "Chiến dịch do đối tác tài trợ (giai đoạn 2)",
          "Thay đổi luồng cấp phép thanh toán lõi",
        ],
        kpis: [
          "Tỷ lệ thanh toán lặp lại của người dùng đạt hạng Vàng",
          "Chi phí hoàn tiền trên mỗi giao dịch tăng thêm",
          "Tỷ lệ chiến dịch kết thúc trong ngân sách",
        ],
        rules: [
          { id: "BR-01", text: "Hạng được tính lại mỗi đêm từ các giao dịch thành công trong 90 ngày gần nhất; giao dịch hoàn trả không được tính." },
          { id: "BR-02", text: "Chỉ hoàn tiền sau khi giao dịch đã quyết toán, không hoàn ở bước cấp phép." },
          { id: "BR-03", text: "Mỗi người dùng nhận tối đa trần tháng của hạng mình; phần vượt không cộng dồn." },
          { id: "BR-04", text: "Chiến dịch dừng ngay khi dùng hết 100% ngân sách; giao dịch đang xử lý không được hoàn tiền và được báo lý do." },
          { id: "BR-05", text: "Nếu giao dịch đã được hoàn tiền bị hoàn trả, khoản hoàn tiền sẽ bị thu hồi từ số dư ví." },
        ],
      },
      flow: {
        lanes: ["Khách hàng", "App ví", "Hệ thống loyalty", "Lõi thanh toán"],
        steps: [
          { lane: 0, label: "Quét QR & xác nhận", kind: "start" },
          { lane: 1, label: "Gửi yêu cầu thanh toán", kind: "task" },
          { lane: 3, label: "Cấp phép & quyết toán", kind: "task" },
          { lane: 2, label: "Đủ điều kiện & còn ngân sách?", kind: "gateway", yes: "Có", no: "Không → báo, không hoàn tiền" },
          { lane: 2, label: "Tính hoàn tiền theo hạng", kind: "task" },
          { lane: 3, label: "Cộng tiền hoàn", kind: "task" },
          { lane: 1, label: "Hiện biên nhận + tiến độ hạng", kind: "task" },
          { lane: 0, label: "Hoàn tất thanh toán", kind: "end" },
        ],
      },
      stories: [
        {
          id: "US-01",
          asA: "người dùng hạng Vàng",
          iWant: "thấy số tiền được hoàn trước khi xác nhận thanh toán",
          soThat: "tôi chọn thanh toán bằng ví thay vì thẻ",
          ac: [
            "Given tôi hạng Vàng và merchant thuộc chiến dịch đang chạy",
            "When tôi mở màn hình xác nhận thanh toán",
            "Then tôi thấy số tiền hoàn dự kiến và trần tháng còn lại",
            "And nếu chiến dịch hết ngân sách, tôi thấy 'Không áp dụng hoàn tiền' thay cho số tiền",
          ],
        },
        {
          id: "US-02",
          asA: "quản lý chiến dịch",
          iWant: "chiến dịch tự dừng khi hết ngân sách",
          soThat: "không bao giờ chi vượt mức đã duyệt",
          ac: [
            "Given chiến dịch có ngân sách X",
            "When tổng tiền hoàn đã cộng đạt X",
            "Then trạng thái chiến dịch chuyển 'Đóng – hết ngân sách' trong vòng 1 phút",
            "And không giao dịch mới nào được xét theo chiến dịch đó",
          ],
        },
        {
          id: "US-03",
          asA: "người dùng hoàn trả đơn hàng",
          iWant: "lịch sử giải thích rõ khoản điều chỉnh tiền hoàn",
          soThat: "biến động số dư không gây bất ngờ",
          ac: [
            "Given tôi đã được hoàn tiền cho một giao dịch",
            "When giao dịch đó được hoàn trả toàn bộ",
            "Then tiền hoàn bị trừ và có dòng 'Thu hồi hoàn tiền' liên kết tới giao dịch gốc",
          ],
        },
      ],
      table: {
        conditions: ["Hạng", "Nhóm merchant", "Chiến dịch chạy"],
        action: "Hoàn tiền",
        rows: [
          { values: ["Bạc", "Bất kỳ", "Không"], result: "0%" },
          { values: ["Bạc", "F&B / Bán lẻ", "Có"], result: "2% · trần 50k/tháng" },
          { values: ["Vàng", "F&B / Bán lẻ", "Có"], result: "4% · trần 150k/tháng" },
          { values: ["Vàng", "Hoá đơn / Tiện ích", "Có"], result: "1% · trần 50k/tháng" },
          { values: ["Bạch kim", "Bất kỳ", "Có"], result: "5% · trần 300k/tháng" },
          { values: ["Bất kỳ", "Bất kỳ", "Ngân sách = 0"], result: "0% + thông báo" },
        ],
        note: "Tỷ lệ và trần mang tính minh hoạ. Xét từ trên xuống; hết ngân sách luôn được ưu tiên hơn mọi hạng.",
      },
      gradient: "linear-gradient(135deg, #00D084 0%, #0693E3 60%, #0859D4 100%)",
    },
    {
      slug: "securities-ekyc",
      domain: "Chứng khoán · Onboarding",
      title: "Mở tài khoản trực tuyến với eKYC",
      summary:
        "Một công ty chứng khoán muốn nhà đầu tư mở tài khoản hoàn toàn online, chỉ chuyển hồ sơ rủi ro sang tuân thủ thay vì duyệt tay mọi hồ sơ.",
      brd: {
        objective:
          "Cho nhà đầu tư cá nhân mở tài khoản chứng khoán trên điện thoại trong một lần, tự động duyệt khi kết quả eKYC sạch và chuyển hàng đợi duyệt tay cho trường hợp ngoại lệ.",
        inScope: [
          "Chụp CCCD (OCR) và so khớp khuôn mặt/liveness qua nhà cung cấp eKYC",
          "Sàng lọc danh sách cảnh báo / cấm vận trước khi kích hoạt",
          "Phân luồng theo rủi ro: tự duyệt, duyệt tay, từ chối",
          "Ký hợp đồng điện tử và kích hoạt tài khoản giao dịch",
        ],
        outScope: [
          "Mở tài khoản ký quỹ (margin)",
          "Onboarding nhà đầu tư nước ngoài",
          "Thay đổi luồng đặt lệnh của hệ thống giao dịch lõi",
        ],
        kpis: [
          "Tỷ lệ hồ sơ được duyệt không cần người xem",
          "Thời gian trung vị từ lúc bắt đầu đến khi tài khoản hoạt động",
          "Tỷ lệ đạt SLA duyệt tay của bộ phận tuân thủ",
        ],
        rules: [
          { id: "BR-01", text: "Tài khoản chỉ được kích hoạt khi eKYC đạt, sàng lọc sạch và hợp đồng điện tử đã ký." },
          { id: "BR-02", text: "Mọi trường hợp trùng danh sách cảnh báo đều chuyển tuân thủ duyệt, bất kể điểm eKYC." },
          { id: "BR-03", text: "Nhà đầu tư được chụp lại khuôn mặt tối đa 3 lần; quá số lần thì hồ sơ chuyển duyệt tay." },
          { id: "BR-04", text: "Trường OCR bị người dùng sửa tay được đánh dấu và hiển thị song song cho người duyệt." },
          { id: "BR-05", text: "Hồ sơ bị từ chối nhận nhóm lý do, không bao giờ nhận kết quả sàng lọc thô." },
        ],
      },
      flow: {
        lanes: ["Nhà đầu tư", "App di động", "Nhà cung cấp eKYC", "Tuân thủ", "Lõi / back-office"],
        steps: [
          { lane: 0, label: "Bắt đầu mở tài khoản", kind: "start" },
          { lane: 1, label: "Chụp CCCD + selfie", kind: "task" },
          { lane: 2, label: "OCR + so khớp khuôn mặt", kind: "task" },
          { lane: 4, label: "Sàng lọc danh sách", kind: "task" },
          { lane: 1, label: "Kết quả sạch?", kind: "gateway", yes: "Có", no: "Không → hàng đợi tuân thủ duyệt" },
          { lane: 0, label: "Ký hợp đồng điện tử", kind: "task" },
          { lane: 4, label: "Tạo & kích hoạt tài khoản", kind: "task" },
          { lane: 0, label: "Sẵn sàng giao dịch", kind: "end" },
        ],
      },
      stories: [
        {
          id: "US-01",
          asA: "nhà đầu tư mới",
          iWant: "mở tài khoản trên điện thoại mà không cần ra quầy",
          soThat: "tôi giao dịch được ngay trong ngày",
          ac: [
            "Given CCCD và selfie của tôi đạt eKYC và sàng lọc sạch",
            "When tôi ký hợp đồng điện tử",
            "Then tài khoản được kích hoạt và tôi nhận số tài khoản trong app",
          ],
        },
        {
          id: "US-02",
          asA: "chuyên viên tuân thủ",
          iWant: "hàng đợi chỉ gồm hồ sơ ngoại lệ, kèm lý do bị chuyển",
          soThat: "tôi dành thời gian duyệt cho đúng chỗ có rủi ro",
          ac: [
            "Given hồ sơ trùng danh sách cảnh báo hoặc điểm so khớp thấp",
            "When hồ sơ vào hàng đợi duyệt",
            "Then tôi thấy lý do phân luồng, trường OCR và trường đã sửa đặt song song, cùng ảnh CCCD/selfie",
            "And tôi có thể duyệt, từ chối kèm nhóm lý do, hoặc yêu cầu bổ sung giấy tờ",
          ],
        },
        {
          id: "US-03",
          asA: "nhà đầu tư chụp khuôn mặt thất bại",
          iWant: "hướng dẫn rõ trước mỗi lần chụp lại",
          soThat: "tôi không bỏ dở giữa chừng",
          ac: [
            "Given lần so khớp khuôn mặt của tôi thất bại",
            "When tôi chụp lại",
            "Then tôi thấy mẹo (ánh sáng, kính, khung hình) và số lần còn lại",
            "And sau lần thất bại thứ 3, hồ sơ chuyển duyệt tay thay vì bị từ chối",
          ],
        },
      ],
      table: {
        conditions: ["So khớp mặt", "Độ tin cậy OCR", "Danh sách cảnh báo"],
        action: "Phân luồng",
        rows: [
          { values: ["Cao", "Cao", "Sạch"], result: "Tự động duyệt" },
          { values: ["Cao", "Thấp / bị sửa", "Sạch"], result: "Duyệt tay" },
          { values: ["Trung bình", "Bất kỳ", "Sạch"], result: "Duyệt tay" },
          { values: ["Thấp (3 lần)", "Bất kỳ", "Sạch"], result: "Duyệt tay" },
          { values: ["Bất kỳ", "Bất kỳ", "Trùng"], result: "Tuân thủ duyệt" },
          { values: ["Giấy tờ không hợp lệ", "—", "—"], result: "Từ chối · yêu cầu CCCD mới" },
        ],
        note: "Ngưỡng Cao / Trung bình / Thấp do nhà cung cấp eKYC và bộ phận tuân thủ thống nhất; giá trị mang tính minh hoạ.",
      },
      gradient: "linear-gradient(135deg, #1D1D1F 0%, #2B2E3A 55%, #0859D4 100%)",
    },
  ],
};

export const samplesContent: Record<Locale, SamplesContent> = { en, vi };
