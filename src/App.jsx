import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";

const Icon = ({ symbol, className = "", size = 20 }) => (
  <span
    className={`inline-flex items-center justify-center ${className}`}
    style={{ fontSize: `${size}px`, lineHeight: 1 }}
    aria-hidden="true"
  >
    {symbol}
  </span>
);

const BarChart3 = (props) => <Icon symbol="📊" {...props} />;
const BriefcaseBusiness = (props) => <Icon symbol="💼" {...props} />;
const CalendarDays = (props) => <Icon symbol="📅" {...props} />;
const CheckCircle2 = (props) => <Icon symbol="✅" {...props} />;
const ClipboardCheck = (props) => <Icon symbol="📋" {...props} />;
const Cloud = (props) => <Icon symbol="☁️" {...props} />;
const Database = (props) => <Icon symbol="🗄️" {...props} />;
const Eye = (props) => <Icon symbol="👁️" {...props} />;
const EyeOff = (props) => <Icon symbol="🙈" {...props} />;
const Home = (props) => <Icon symbol="🏠" {...props} />;
const Leaf = (props) => <Icon symbol="🌿" {...props} />;
const Package = (props) => <Icon symbol="📦" {...props} />;
const PlugZap = (props) => <Icon symbol="🔌" {...props} />;
const Search = (props) => <Icon symbol="🔎" {...props} />;
const ShieldCheck = (props) => <Icon symbol="🛡️" {...props} />;
const Smartphone = (props) => <Icon symbol="📱" {...props} />;
const Users = (props) => <Icon symbol="👥" {...props} />;
const Wrench = (props) => <Icon symbol="🔧" {...props} />;

const USERS = [
  { id: "all", label: "All Users", icon: Users, colour: "bg-slate-900" },
  { id: "operative", label: "Operatives", icon: Wrench, colour: "bg-blue-600" },
  { id: "surveyor", label: "Surveyors", icon: ClipboardCheck, colour: "bg-green-600" },
  { id: "planner", label: "Planners / Schedulers", icon: CalendarDays, colour: "bg-amber-500" },
  { id: "asset", label: "Asset Managers", icon: Home, colour: "bg-purple-600" },
  { id: "compliance", label: "Compliance Officers", icon: ShieldCheck, colour: "bg-teal-600" },
  { id: "customer", label: "Customer Service", icon: Users, colour: "bg-pink-600" },
  { id: "commercial", label: "Commercial / Materials", icon: Package, colour: "bg-orange-500" },
  { id: "management", label: "Management", icon: BarChart3, colour: "bg-indigo-700" },
  { id: "sustainability", label: "Energy / Sustainability", icon: Leaf, colour: "bg-emerald-600" },
  { id: "it", label: "IT / Integration", icon: PlugZap, colour: "bg-slate-600" },
];

const MODULES = [
  {
    id: "fieldfirst",
    title: "Field First Platform",
    subtitle: "Core platform and cloud back office interface",
    icon: Cloud,
    colour: "bg-[#3E2368]",
    users: ["all", "it", "management"],
    bullets: [
      { text: "User, role and access management", users: ["it", "management"] },
      { text: "Security, permissions and platform governance", users: ["it", "management"] },
      { text: "Environment management for test, training and production", users: ["it"] },
      { text: "Common foundation that supports Connect, Mobilise, ALM and FSI", users: ["all"] },
      { text: "Integration layer enabling information to move across the solution", users: ["it", "management"] },
    ],
  },
  {
    id: "connect",
    title: "Connect",
    subtitle: "Job management, scheduling, contracts and commercial control",
    icon: BriefcaseBusiness,
    colour: "bg-[#009FE3]",
    users: ["operative", "planner", "customer", "commercial", "compliance", "management", "asset", "it"],
    bullets: [
      { text: "Create and manage work orders, repairs, void jobs, compliance activities and investment works", users: ["planner", "customer", "compliance", "asset", "management"] },
      { text: "Schedule, dispatch and allocate work to operatives or contractors", users: ["planner", "operative", "management"] },
      { text: "Manage contracts, suppliers, subcontractors, materials and stock", users: ["commercial", "planner", "management"] },
      { text: "Apply workflow rules, priorities, SLAs, diagnostic rules and approvals", users: ["planner", "compliance", "customer", "management"] },
      { text: "Receive job updates from Mobilise and feed performance information into reporting", users: ["management", "planner", "it"] },
      { text: "Support purchase order, supplier and subcontractor processing", users: ["commercial", "it"] },
    ],
  },
  {
    id: "mobilise",
    title: "Mobilise",
    subtitle: "Mobile working app for operatives, surveyors and inspectors",
    icon: Smartphone,
    colour: "bg-[#E6007E]",
    users: ["operative", "surveyor", "compliance", "sustainability", "asset", "planner", "management"],
    bullets: [
      { text: "Receive jobs, visits, tasks, instructions and property context on mobile devices", users: ["operative", "surveyor", "compliance"] },
      { text: "Complete forms for FRA, Gas, EICR, HHSRS, Awaab’s Law, voids, surveys and inspections", users: ["surveyor", "compliance", "operative"] },
      { text: "Capture photos, documents, signatures, notes and evidence once at source", users: ["operative", "surveyor", "compliance", "asset"] },
      { text: "Work online and offline, then sync updates back into Connect", users: ["operative", "surveyor", "planner"] },
      { text: "Capture shift, visit outcome and productivity data for performance insight", users: ["operative", "management"] },
      { text: "Capture EPC, SAP, RdSAP and retrofit survey information on site", users: ["sustainability", "surveyor", "asset"] },
    ],
  },
  {
    id: "alm",
    title: "ALM",
    subtitle: "Asset lifecycle management and single source of truth for homes",
    icon: Database,
    colour: "bg-[#95C11F]",
    users: ["asset", "surveyor", "compliance", "sustainability", "planner", "management", "it"],
    bullets: [
      { text: "Store property, component, condition, compliance, hierarchy and lifecycle data", users: ["asset", "compliance", "management"] },
      { text: "Maintain asset hierarchies such as property, block, communal area and component relationships", users: ["asset", "it"] },
      { text: "Support stock condition data, decent homes, component replacement and long-term investment planning", users: ["asset", "surveyor", "management"] },
      { text: "Provide asset context back into Connect so jobs are linked to the right property and component", users: ["planner", "operative", "asset", "it"] },
      { text: "Store compliance, risk and certification information against the property record", users: ["compliance", "asset", "management"] },
      { text: "Manage EPC, SAP, RdSAP, energy data and SAVA integration for sustainability planning", users: ["sustainability", "asset", "it"] },
    ],
  },
  {
    id: "fsi",
    title: "FSI",
    subtitle: "Field Service Intelligence, dashboards and performance insight",
    icon: BarChart3,
    colour: "bg-[#F9B233]",
    users: ["management", "planner", "compliance", "commercial", "asset", "sustainability", "operative"],
    bullets: [
      { text: "Dashboards for jobs, SLAs, first-time fix, productivity and utilisation", users: ["management", "planner", "operative"] },
      { text: "Compliance KPIs, overdue actions, audit readiness and risk visibility", users: ["compliance", "management"] },
      { text: "Void turnaround, repair performance and programme delivery tracking", users: ["planner", "management", "asset"] },
      { text: "Cost, usage, materials and supplier analytics", users: ["commercial", "management"] },
      { text: "Investment planning, lifecycle, programme performance and cost-versus-plan reporting", users: ["asset", "management"] },
      { text: "Sustainability reporting such as SHDF, carbon metrics and energy efficiency progress", users: ["sustainability", "management"] },
    ],
  },
  {
    id: "integration",
    title: "Integrations & APIs",
    subtitle: "Middleware, data exchange and external systems",
    icon: PlugZap,
    colour: "bg-slate-500",
    users: ["it", "customer", "commercial", "sustainability", "management", "planner", "asset", "compliance"],
    bullets: [
      { text: "Exchange work order, customer, property, appointment, asset and compliance data", users: ["it", "planner", "customer", "asset", "compliance"] },
      { text: "Connect with D365, OpenHousing, Proactis, tenant portal and document systems", users: ["it", "customer", "management"] },
      { text: "Supplier integrations with CEF, Rexel and Travis Perkins for purchase orders, stock and invoices", users: ["commercial", "it"] },
      { text: "SAVA integration for RdSAP submissions and EPC certificate returns", users: ["sustainability", "asset", "it"] },
      { text: "Message bus and middleware flows to support real-time or scheduled data movement", users: ["it", "management"] },
      { text: "Secure API access, validation rules and controlled data exchange", users: ["it"] },
    ],
  },
];

const PROCESSES = [
  { title: "Responsive Repairs", users: ["operative", "planner", "customer", "management", "commercial"], steps: ["Raise repair", "Schedule", "Complete", "Evidence", "Report"], modules: "Connect → Mobilise → ALM → FSI" },
  { title: "Voids", users: ["surveyor", "operative", "planner", "asset", "management"], steps: ["Survey", "Plan", "Works", "Inspect", "Handover"], modules: "Connect → Mobilise → ALM → FSI" },
  { title: "Compliance", users: ["compliance", "surveyor", "operative", "planner", "management"], steps: ["Plan", "Inspect", "Certify", "Overdue", "Audit"], modules: "Connect → Mobilise → ALM → FSI" },
  { title: "Investment / Capital Works", users: ["asset", "surveyor", "planner", "commercial", "management", "sustainability"], steps: ["Plan", "Survey", "Deliver", "QA", "Track"], modules: "ALM → Connect → Mobilise → FSI" },
  { title: "Commercial / Materials", users: ["commercial", "operative", "planner", "management", "it"], steps: ["PO", "Validate", "Order", "GRN", "Analyse"], modules: "Connect → Suppliers → Integration → FSI" },
  { title: "Energy / Sustainability", users: ["sustainability", "surveyor", "asset", "management", "it"], steps: ["Capture", "SAVA", "EPC", "Retrofit", "Carbon"], modules: "Mobilise → ALM → SAVA → FSI" },
];

const BENEFITS = [
  { text: "One version of the truth", users: ["all", "asset", "management", "compliance", "it"] },
  { text: "Less duplicated entry and chasing updates", users: ["operative", "planner", "customer", "commercial"] },
  { text: "Better evidence, audit trail and compliance confidence", users: ["compliance", "surveyor", "management"] },
  { text: "Mobile-first working and real-time job updates", users: ["operative", "surveyor", "planner"] },
  { text: "Smarter asset and investment decisions", users: ["asset", "management", "sustainability"] },
  { text: "Improved cost visibility and supplier control", users: ["commercial", "management"] },
  { text: "Stronger reporting without spreadsheet collation", users: ["management", "planner", "compliance", "asset"] },
];

function isRelevant(itemUsers, selected) {
  return selected === "all" || itemUsers.includes("all") || itemUsers.includes(selected);
}

function filterModules(query) {
  const searchTerm = String(query || "").trim().toLowerCase();
  if (!searchTerm) return MODULES;
  return MODULES.filter((module) => [module.title, module.subtitle, ...module.bullets.map((bullet) => bullet.text)].join(" ").toLowerCase().includes(searchTerm));
}

function runTests() {
  console.assert(isRelevant(["operative"], "operative") === true, "operative should be relevant to operative content");
  console.assert(isRelevant(["operative"], "planner") === false, "planner should not be relevant to operative-only content");
  console.assert(isRelevant(["all"], "planner") === true, "all-tagged content should be relevant to every selected role");
  console.assert(isRelevant(["asset"], "all") === true, "all selected should show every content item");
  console.assert(filterModules("").length === MODULES.length, "empty search should return all modules");
  console.assert(filterModules("EPC").some((module) => module.id === "alm"), "EPC search should include ALM");
  console.assert(filterModules("supplier").some((module) => module.id === "connect"), "supplier search should include Connect");
}
runTests();

function HighlightWrapper({ users, selected, dim, children }) {
  const active = !dim || isRelevant(users, selected);
  return (
    <motion.div animate={{ opacity: active ? 1 : 0.14 }} transition={{ duration: 0.2 }} className={active ? "" : "grayscale"}>
      {children}
    </motion.div>
  );
}

export default function App() {
  const [selected, setSelected] = useState("all");
  const [query, setQuery] = useState("");
  const [dimIrrelevant, setDimIrrelevant] = useState(true);
  const selectedUser = USERS.find((user) => user.id === selected) || USERS[0];
  const ActiveIcon = selectedUser.icon;
  const filteredModules = useMemo(() => filterModules(query), [query]);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-[1800px] px-4 py-3 lg:px-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">Platform Housing Group</div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-950 lg:text-3xl">Totalmobile Role-Based Interactive View</h1>
              <p className="mt-1 max-w-3xl text-sm text-slate-600">Click a user group to highlight only the modules, process steps, benefits and information most relevant to them.</p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 shadow-sm">
              <div className={`rounded-xl p-3 text-white ${selectedUser.colour}`}><ActiveIcon size={24} /></div>
              <div>
                <div className="text-xs font-semibold uppercase text-slate-500">Current view</div>
                <div className="font-bold text-slate-950">{selectedUser.label}</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1800px] px-4 py-4 lg:px-6">
        <section className="mb-4 grid gap-4 xl:grid-cols-[240px_1fr]">
          <aside className="sticky top-24 h-fit rounded-3xl border border-slate-200 bg-white p-3 shadow-sm">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">Select user</h2>
            <div className="grid max-h-[70vh] gap-2 overflow-y-auto pr-1">
              {USERS.map((user) => {
                const UserIcon = user.icon;
                const isActive = selected === user.id;
                return (
                  <button key={user.id} type="button" onClick={() => setSelected(user.id)} className={`flex w-full items-center gap-3 rounded-2xl border px-3 py-2 text-left transition ${isActive ? "border-slate-900 bg-slate-900 text-white shadow-md" : "border-slate-200 bg-white hover:border-slate-400 hover:bg-slate-50"}`}>
                    <span className={`rounded-xl p-2 text-white ${isActive ? "bg-white/20" : user.colour}`}><UserIcon size={18} /></span>
                    <span className="text-sm font-semibold">{user.label}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-lg xl:text-xl font-bold">Role-specific platform view</h2>
                <p className="text-sm text-slate-600">Irrelevant content fades out. Relevant cards remain clear and highlighted.</p>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
                  <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search modules..." className="w-full rounded-2xl border border-slate-200 py-2 pl-10 pr-3 text-sm outline-none focus:border-slate-500 sm:w-64" />
                </div>
                <button type="button" onClick={() => setDimIrrelevant((current) => !current)} className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 px-3 py-2 text-sm font-semibold hover:bg-slate-50">
                  {dimIrrelevant ? <Eye size={16} /> : <EyeOff size={16} />}
                  {dimIrrelevant ? "Highlight mode" : "Plain mode"}
                </button>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-4">
              <div className="grid gap-3 2xl:grid-cols-3 xl:grid-cols-2">
                {filteredModules.map((module) => <ModuleCard key={module.id} module={module} selected={selected} dim={dimIrrelevant} />)}
              </div>
              {filteredModules.length === 0 && <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm font-semibold text-slate-500">No modules match your search.</div>}
            </div>
          </section>
        </section>

        <section className="mb-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="mb-4 text-xl font-bold">End-to-end business processes</h2>
          <div className="grid gap-3 xl:grid-cols-6 lg:grid-cols-3 md:grid-cols-2">
            {PROCESSES.map((process) => {
              const processRelevant = !dimIrrelevant || isRelevant(process.users, selected);
              return (
                <HighlightWrapper key={process.title} selected={selected} users={process.users} dim={dimIrrelevant}>
                  <div className={`h-full rounded-3xl border p-4 ${processRelevant ? "border-slate-300 bg-white shadow-sm" : "border-slate-200 bg-slate-50"}`}>
                    <h3 className="font-bold text-slate-950">{process.title}</h3>
                    <p className="mt-1 text-xs font-semibold text-slate-500">{process.modules}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {process.steps.map((step, index) => <span key={step} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{index + 1}. {step}</span>)}
                    </div>
                  </div>
                </HighlightWrapper>
              );
            })}
          </div>
        </section>

        <section className="grid gap-4 xl:grid-cols-[1fr_320px]">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-xl font-bold">Key benefits by user group</h2>
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {BENEFITS.map((benefit) => {
                const benefitRelevant = !dimIrrelevant || isRelevant(benefit.users, selected);
                return (
                  <HighlightWrapper key={benefit.text} selected={selected} users={benefit.users} dim={dimIrrelevant}>
                    <div className={`flex items-start gap-3 rounded-2xl border p-3 ${benefitRelevant ? "border-emerald-200 bg-emerald-50" : "border-slate-200 bg-slate-50"}`}>
                      <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-600" size={18} />
                      <span className="text-sm font-semibold">{benefit.text}</span>
                    </div>
                  </HighlightWrapper>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-xl font-bold">How to use this view</h2>
            <div className="space-y-3 text-sm text-slate-700">
              <p><strong>1.</strong> Select a user group from the left-hand panel.</p>
              <p><strong>2.</strong> Relevant modules, bullets, processes and benefits stay prominent.</p>
              <p><strong>3.</strong> Use this in workshops to explain “what changes for me?”</p>
              <p><strong>4.</strong> Switch back to <strong>All Users</strong> for the full platform overview.</p>
            </div>
            <div className="mt-5 rounded-2xl bg-slate-900 p-4 text-white">
              <div className="text-sm font-bold">Suggested workshop prompt</div>
              <p className="mt-2 text-sm text-white/80">“Click your role. Does this represent the work you do, the data you need, and the decisions you need to make?”</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function ModuleCard({ module, selected, dim }) {
  const ModuleIcon = module.icon;
  const moduleRelevant = !dim || isRelevant(module.users, selected);
  return (
    <HighlightWrapper selected={selected} users={module.users} dim={dim}>
      <div className={`rounded-2xl border p-3 transition ${moduleRelevant ? "border-slate-300 bg-white shadow-md" : "border-slate-200 bg-white"}`}>
        <div className="flex items-start gap-3">
          <div className={`rounded-2xl p-3 text-white ${module.colour}`}><ModuleIcon size={24} /></div>
          <div>
            <h3 className="text-lg font-extrabold leading-tight">{module.title}</h3>
            <p className="text-xs font-semibold text-slate-500">{module.subtitle}</p>
          </div>
        </div>
        <div className="mt-3 space-y-1.5">
          {module.bullets.map((bullet) => {
            const bulletRelevant = !dim || isRelevant(bullet.users, selected);
            return (
              <motion.div key={bullet.text} animate={{ opacity: selected === "all" || bulletRelevant ? 1 : 0.2 }} transition={{ duration: 0.2 }} className={`flex gap-2 rounded-xl px-2 py-1 text-[13px] leading-snug ${bulletRelevant && selected !== "all" && dim ? "bg-yellow-100 ring-1 ring-yellow-200" : ""}`}>
                <CheckCircle2 size={16} className={bulletRelevant ? "mt-0.5 shrink-0 text-emerald-600" : "mt-0.5 shrink-0 text-slate-300"} />
                <span className={bulletRelevant ? "font-medium text-slate-800" : "text-slate-500"}>{bullet.text}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </HighlightWrapper>
  );
}
