import {
  StickyNote,
  PenLine,
  Search,
  ShieldCheck,
  LayoutDashboard,
} from "lucide-react";

const features = [
  { icon: PenLine, label: "Create & edit notes" },
  { icon: Search, label: "Instant search" },
  { icon: ShieldCheck, label: "Secure JWT auth" },
  { icon: LayoutDashboard, label: "Responsive dashboard" },
];

function AuthBranding() {
  return (
    <div className="text-center mb-8">
      <div className="flex items-center justify-center gap-2 mb-3">
        <span className="bg-blue-600 text-white p-2 rounded-xl">
          <StickyNote size={22} />
        </span>
        <span className="text-2xl font-bold text-white">Notes App</span>
      </div>

      <p className="text-slate-300 font-medium">
        Capture ideas. Find them fast.
      </p>
      <p className="text-slate-400 text-sm mt-1">
        A full-stack MERN notes app by Umar Hashir — organize your
        thoughts with categories, colors, and search.
      </p>

      <div className="grid grid-cols-2 gap-2 mt-5 text-left">
        {features.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center gap-2 bg-slate-800/60 border border-slate-800 rounded-xl px-3 py-2"
          >
            <Icon size={16} className="text-blue-400 shrink-0" />
            <span className="text-slate-300 text-xs font-medium">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AuthBranding;
