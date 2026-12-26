/** Keyword-targeted SEO landing pages (local + product). Each entry is served at its own top-level route. */
export interface LandingPage {
  path: string;
  label: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  h1: string;
  tagline: string;
  imageUrl: string;
  imageAlt: string;
  intro: string[];
  features: { title: string; description: string }[];
  whyTitle: string;
  why: string[];
  areasTitle?: string;
  areas?: string[];
  faqs: { q: string; a: string }[];
  related: string[];
}

export const OFFICE = {
  email: "info@fovestta.com",
  phoneDisplay: "+91-95993-42525",
  phoneHref: "tel:+919599342525",
  street: "111, F-Block, Sector 8",
  city: "Noida",
  region: "Uttar Pradesh",
  postalCode: "201301",
  addressDisplay: "111, F-Block, Sector 8, Noida, U.P.-201301",
};

export const LANDING_PAGES: LandingPage[] = [
  {
    path: "/hrms-software-noida",
    label: "HRMS Software in Noida",
    seoTitle: "HRMS Software in Noida | Fovestta™ HR & Payroll",
    seoDescription:
      "Fovestta™ is a Noida-based HRMS software for payroll, attendance, leave, face recognition and statutory compliance (PF, ESI, TDS, PT). Book a free demo at our Sector 8 office.",
    eyebrow: "Made in Noida, for Noida businesses",
    h1: "HRMS Software in Noida",
    tagline:
      "One platform for payroll, attendance, leave, performance and compliance, built and supported by a team in Sector 8, Noida.",
    imageUrl: "/web_screenshot_employees_list.webp",
    imageAlt: "Fovestta HRMS software employee dashboard",
    intro: [
      "Noida is home to thousands of IT companies, manufacturers, startups and service firms in Sector 62, Sector 63, Sector 135, the Noida Expressway corridor and Greater Noida. Most of them still run HR across spreadsheets, a separate biometric machine and a payroll tool that does not talk to either.",
      "Fovestta™ replaces that patchwork with a single HRMS software. Attendance from biometric devices, face recognition or the mobile app flows straight into payroll. PF, ESI, TDS, Uttar Pradesh rules and Labour Welfare Fund are calculated automatically, and employees get payslips, leave balances and reimbursements in a self-service portal.",
      "Because our office is in Sector 8, Noida, onboarding is not a ticket queue. We can visit your office, help migrate your employee data and train your HR team in person.",
    ],
    features: [
      { title: "Core HR & employee records", description: "A central database for every employee: documents, salary structure, reporting lines, assets and full history from joining to exit." },
      { title: "Automated payroll", description: "Monthly payroll with TDS, EPF, ESI, Professional Tax and LWF calculated automatically, plus arrears, increments and full & final settlement." },
      { title: "Attendance & shift management", description: "Biometric, RFID, GPS geofenced and app-based check-in with shift rosters, overtime and late-mark rules." },
      { title: "Face recognition attendance", description: "Touchless check-in from any tablet or phone that verifies identity and stops buddy punching." },
      { title: "Leave management", description: "Configurable leave types, accrual, carry-forward and multi-level approvals, with loss of pay flowing into payroll." },
      { title: "Performance & appraisals", description: "KPI-based quarterly and annual reviews, goal tracking and 360-degree feedback." },
      { title: "Employee self-service app", description: "Payslips, Form 16, leave requests, attendance regularisation and reimbursements on web and mobile." },
      { title: "Reports & analytics", description: "Headcount, attrition, payroll cost and compliance reports your management can act on." },
    ],
    whyTitle: "Why Noida companies choose Fovestta™",
    why: [
      "Local team in Sector 8, Noida for on-site demos, data migration and training",
      "Indian statutory compliance built in: PF, ESI, TDS, PT, LWF and Form 16",
      "Works with the biometric devices you already have, or with face recognition and mobile check-in",
      "Suitable for 10 to 5,000+ employees across IT, manufacturing, retail and services",
      "Secure cloud hosting with role-based access, so no servers to maintain",
      "Quick go-live, usually within a couple of weeks of receiving your data",
    ],
    areasTitle: "Serving businesses across Noida",
    areas: ["Sector 62", "Sector 63", "Sector 18", "Sector 16", "Sector 132", "Sector 135", "Sector 142", "Noida Expressway", "Phase 2 Industrial Area", "Greater Noida", "Greater Noida West", "Yamuna Expressway"],
    faqs: [
      { q: "Is Fovestta™ an HRMS software company based in Noida?", a: "Yes. Fovestta™ is built and supported from our office at 111, F-Block, Sector 8, Noida, U.P.-201301. Noida clients can book an in-person demo and on-site onboarding." },
      { q: "Which modules does the HRMS include?", a: "Core HR, payroll, attendance, face recognition attendance, leave, performance appraisals, employee self-service and reports. You can start with the modules you need and add more later." },
      { q: "Does it handle Uttar Pradesh compliance?", a: "Yes. PF, ESI, TDS and the applicable state rules for Uttar Pradesh are calculated automatically, and the same system handles employees registered in other states." },
      { q: "Can we use our existing biometric machines?", a: "In most cases, yes. Fovestta™ integrates with common biometric and RFID devices, and you can also use face recognition or GPS-based mobile check-in without new hardware." },
      { q: "How long does it take to go live?", a: "Most small and mid-sized companies go live within a couple of weeks, depending on how quickly employee and salary data is shared. Our Noida team handles the migration with you." },
      { q: "How much does HRMS software cost?", a: "Pricing depends on headcount and the modules you choose. See our pricing page or book a free demo for a quote tailored to your company." },
    ],
    related: ["/payroll-software-noida", "/attendance-management-software", "/hrms-software-delhi-ncr"],
  },
  {
    path: "/payroll-software-noida",
    label: "Payroll Software in Noida",
    seoTitle: "Payroll Software in Noida | Fovestta™ Automated Payroll",
    seoDescription:
      "Automated payroll software in Noida with PF, ESI, TDS, Professional Tax and LWF compliance, payslips, Form 16 and bank transfer files. Free demo from our Sector 8, Noida office.",
    eyebrow: "Payroll that closes in hours, not days",
    h1: "Payroll Software in Noida",
    tagline:
      "Run accurate, compliant payroll every month, with PF, ESI, TDS and payslips done automatically, supported by a local team in Noida.",
    imageUrl: "/web_screenshot_employee_ctc.webp",
    imageAlt: "Fovestta payroll software CTC and salary structure screen",
    intro: [
      "For most Noida businesses, payroll week means exporting attendance, fixing formulas in Excel, recalculating TDS after an investment declaration changes, and then preparing PF and ESI challans by hand. One mistake can mean an unhappy employee or a compliance notice.",
      "Fovestta™ payroll software automates the whole cycle. Attendance, leave and loss of pay come in automatically from the HRMS. Salary structures, arrears and increments are prorated for you. Statutory deductions are calculated to current rules, and payslips, bank transfer files and challan data are generated in one click.",
      "Our team in Sector 8, Noida helps you set up salary structures, migrate past payroll data and run your first payroll alongside you.",
    ],
    features: [
      { title: "One-click monthly payroll", description: "Process payroll for your whole company in a single run, with attendance and leave already applied." },
      { title: "PF, ESI, PT & LWF compliance", description: "EPF, ESI (for eligible employees), Professional Tax and Labour Welfare Fund calculated automatically, with challan-ready reports." },
      { title: "TDS & income tax", description: "Old and new tax regime support, investment declarations, proof verification, TDS projection and Form 16 generation." },
      { title: "Flexible salary structures", description: "Define CTC components, allowances, reimbursements, variable pay and bonuses per grade or per employee." },
      { title: "Arrears, increments & F&F", description: "Mid-month increments and revisions are prorated automatically. Full & final settlement includes leave encashment and gratuity." },
      { title: "Payslips & bank files", description: "Itemised payslips delivered to the employee app and bank transfer files ready to upload." },
      { title: "Loans & advances", description: "Salary advances and loan EMIs recovered automatically over the months you set." },
      { title: "Payroll reports", description: "Salary register, cost-centre wise payroll cost, statutory reports and audit trails for every change." },
    ],
    whyTitle: "Why choose Fovestta™ payroll software",
    why: [
      "Payroll, attendance and leave in one system, so there is no re-keying between tools",
      "Statutory deductions kept up to date with Indian rule changes",
      "Fewer errors and payroll queries, because employees can see payslips and tax details themselves",
      "Supports contract, monthly and daily-wage employees in the same run",
      "Local implementation and support team in Noida",
      "Role-based access and audit logs to keep salary data confidential",
    ],
    areasTitle: "Payroll software for businesses across Noida",
    areas: ["Sector 62", "Sector 63", "Sector 18", "Sector 2", "Sector 4", "Sector 57", "Sector 125", "Sector 135", "Noida Expressway", "Greater Noida", "Greater Noida West", "Ghaziabad"],
    faqs: [
      { q: "Is the payroll software compliant with Indian statutory rules?", a: "Yes. EPF, ESI, TDS, Professional Tax and LWF are calculated automatically according to current rules, and the reports you need for filing are generated alongside payroll." },
      { q: "Can it handle both the old and new tax regimes?", a: "Yes. Each employee can choose a regime, submit investment declarations and upload proofs. TDS is projected and recalculated every month." },
      { q: "Does it generate Form 16 and payslips?", a: "Yes. Payslips are generated every cycle and published to the employee app, and Form 16 is generated at year-end." },
      { q: "Can we migrate our existing payroll data?", a: "Yes. Our Noida team helps migrate employee master data, salary structures and year-to-date figures so tax calculations stay correct mid-year." },
      { q: "Can payroll be used without the full HRMS?", a: "You can start with payroll and attendance and add other modules later. Payroll works best when attendance and leave are in the same system." },
      { q: "Is our salary data secure?", a: "Data is hosted on secure cloud infrastructure with encryption, role-based access and an audit trail of every change." },
    ],
    related: ["/hrms-software-noida", "/attendance-management-software", "/hrms-software-delhi-ncr"],
  },
  {
    path: "/attendance-management-software",
    label: "Attendance Management Software",
    seoTitle: "Attendance Management Software | Face Recognition, Biometric & GPS | Fovestta™",
    seoDescription:
      "Attendance management software with face recognition, biometric, GPS geofencing, shift rosters, overtime and leave, synced directly to payroll. Book a free demo of Fovestta™.",
    eyebrow: "Accurate attendance, straight into payroll",
    h1: "Attendance Management Software",
    tagline:
      "Capture attendance with face recognition, biometric devices or mobile GPS, manage shifts and overtime, and send it straight to payroll.",
    imageUrl: "/app_screenshot_attendance.webp",
    imageAlt: "Fovestta attendance management app check-in screen",
    intro: [
      "Manual registers, disconnected biometric machines and WhatsApp messages for field staff make attendance the most error-prone part of HR. Every wrong entry turns into a payroll correction or a dispute at the end of the month.",
      "Fovestta™ attendance management software brings every check-in into one place. Office staff can use face recognition or an existing biometric device, field and remote employees check in from the mobile app with GPS geofencing, and shift rules, late marks and overtime are applied automatically.",
      "Approved attendance, leave and regularisation requests flow directly into payroll, so salaries are calculated on actual days worked without any export or spreadsheet.",
    ],
    features: [
      { title: "Face recognition attendance", description: "Touchless check-in from any tablet or phone camera that verifies the employee's identity and ends buddy punching." },
      { title: "Biometric & RFID integration", description: "Connect the fingerprint or card devices you already have and pull punches automatically." },
      { title: "GPS geofenced mobile attendance", description: "Field and remote staff check in only from approved locations, with location captured on every punch." },
      { title: "Shift & roster management", description: "Fixed, rotational and night shifts, weekly offs and rosters for teams that do not work 9 to 6." },
      { title: "Overtime, late marks & half days", description: "Rules you define for grace time, late coming, early going, half days and overtime are applied automatically." },
      { title: "Regularisation & approvals", description: "Employees request corrections for missed punches from the app, and managers approve them in one tap." },
      { title: "Leave integration", description: "Leave balances, holidays and loss of pay are applied to attendance automatically." },
      { title: "Real-time dashboards", description: "See who is in, late, absent or on leave across every location, live." },
    ],
    whyTitle: "Why teams switch to Fovestta™ for attendance",
    why: [
      "Every attendance method in one system: face, biometric, RFID, GPS and web",
      "No more month-end reconciliation, because attendance feeds payroll automatically",
      "Stops proxy attendance with identity-verified face check-in",
      "Works for offices, factories, retail stores, sites and field teams",
      "Employees see their own attendance and fix missed punches themselves",
      "Implementation and support from our team in Noida, serving clients across India",
    ],
    faqs: [
      { q: "What is attendance management software?", a: "It is software that records when employees start and finish work, applies shift, leave and overtime rules, and produces accurate attendance data for payroll. Fovestta™ does this across face recognition, biometric, RFID and mobile GPS check-ins." },
      { q: "Do we need to buy new hardware?", a: "No. Face recognition works on any camera-enabled tablet or phone, the mobile app works on employees' own phones, and existing biometric devices can usually be integrated." },
      { q: "Can it track field staff and remote employees?", a: "Yes. GPS geofencing lets field staff check in only from approved locations, and remote employees can check in from the app or web." },
      { q: "Does it handle night shifts and rotational rosters?", a: "Yes. You can define fixed, rotational, split and night shifts, including shifts that cross midnight, along with weekly offs and overtime rules." },
      { q: "How does attendance connect to payroll?", a: "Approved attendance, leave and loss of pay flow straight into Fovestta™ payroll, so salaries are calculated on actual days worked without exporting anything." },
      { q: "Is face data stored securely?", a: "Yes. Face data is used only to verify attendance, is stored securely with access controls, and is collected with employee consent as described in our privacy policy." },
    ],
    related: ["/hrms-software-noida", "/payroll-software-noida", "/hrms-software-delhi-ncr"],
  },
  {
    path: "/hrms-software-delhi-ncr",
    label: "HRMS Software in Delhi NCR",
    seoTitle: "HRMS Software in Delhi NCR | Fovestta™ HR & Payroll",
    seoDescription:
      "HRMS software for companies in Delhi, Noida, Gurgaon, Ghaziabad and Faridabad. Payroll, attendance, face recognition, leave and compliance with on-site support from our Noida office.",
    eyebrow: "HR software with a local team across NCR",
    h1: "HRMS Software in Delhi NCR",
    tagline:
      "Run HR, payroll and attendance for every office and site in Delhi NCR from one platform, with on-site support from our team in Noida.",
    imageUrl: "/web_screenshot_department_breakdown.webp",
    imageAlt: "Fovestta HRMS department breakdown analytics for Delhi NCR companies",
    intro: [
      "Companies in Delhi NCR rarely sit in one place. A head office in Delhi, a team in Gurgaon, a plant in Faridabad or Greater Noida and field staff across the region all need attendance, payroll and compliance handled the same way.",
      "Fovestta™ HRMS software gives NCR businesses one system for all of it. Each employee's location decides the state rules that apply, attendance from every office or site lands in one dashboard, and payroll runs once for the whole company.",
      "Our office in Sector 8, Noida is within easy reach of Delhi, Gurgaon, Ghaziabad and Faridabad, so demos, data migration and training can happen at your office.",
    ],
    features: [
      { title: "Multi-location HR", description: "Manage employees across Delhi, Haryana and Uttar Pradesh offices, plants and sites from one dashboard." },
      { title: "State-wise compliance", description: "PF, ESI, TDS, Professional Tax and LWF applied by each employee's work location, so a multi-state workforce needs no separate process." },
      { title: "Payroll for the whole group", description: "One payroll run across locations and entities, with cost-centre and location-wise reports." },
      { title: "Attendance everywhere", description: "Face recognition at offices, biometric at plants and GPS geofenced check-in for field staff across NCR." },
      { title: "Leave & holiday calendars", description: "Location-specific holiday lists and leave policies, with multi-level approvals." },
      { title: "Onboarding & exits", description: "Digital onboarding, document collection, asset tracking and full & final settlement." },
      { title: "Performance management", description: "KPI-based appraisals, goals and 360-degree feedback across teams." },
      { title: "Employee self-service", description: "Payslips, tax declarations, leave and attendance requests on web and mobile." },
    ],
    whyTitle: "Why Delhi NCR businesses choose Fovestta™",
    why: [
      "On-site demos, migration and training anywhere in Delhi NCR from our Noida office",
      "Handles employees across Delhi, Haryana and Uttar Pradesh in one payroll",
      "Built for Indian compliance: PF, ESI, TDS, PT, LWF and Form 16",
      "Attendance from offices, factories and field teams in one live dashboard",
      "Scales from growing startups to enterprises with thousands of employees",
      "Secure cloud platform with role-based access and audit logs",
    ],
    areasTitle: "Cities we serve across Delhi NCR",
    areas: ["New Delhi", "South Delhi", "Okhla", "Nehru Place", "Connaught Place", "Noida", "Greater Noida", "Gurgaon (Gurugram)", "Manesar", "Ghaziabad", "Faridabad", "Sonipat"],
    faqs: [
      { q: "Do you provide HRMS software and support across Delhi NCR?", a: "Yes. Our team is based in Sector 8, Noida and works with companies across Delhi, Gurgaon, Noida, Greater Noida, Ghaziabad and Faridabad, including in-person demos and onboarding." },
      { q: "Can one system handle employees in Delhi, Haryana and UP?", a: "Yes. State-specific rules such as Professional Tax and LWF are applied based on each employee's work location, and payroll still runs once for the whole company." },
      { q: "Does it work for factories and field teams, not just offices?", a: "Yes. Plants can use biometric or face recognition attendance with shift rosters and overtime, and field staff check in from the mobile app with GPS geofencing." },
      { q: "Can we manage multiple companies or entities?", a: "Yes. You can manage multiple entities, locations and cost centres and report on each separately or together." },
      { q: "How do we get started?", a: "Book a free demo. We will show the platform with your use case, share a quote based on headcount and modules, and plan migration with your HR team." },
    ],
    related: ["/hrms-software-noida", "/payroll-software-noida", "/attendance-management-software"],
  },
];

export function getLandingPage(path: string): LandingPage {
  const page = LANDING_PAGES.find((p) => p.path === path);
  if (!page) throw new Error(`Unknown landing page: ${path}`);
  return page;
}
