import { Link, useLocation } from "react-router-dom";
import { BrainCircuit } from "lucide-react";

export default function Navbar() {
  const location = useLocation();

  const getLinkClasses = (path) => {
    return location.pathname === path
      ? "text-blue-600 font-semibold"
      : "text-slate-600 hover:text-blue-500 transition-colors";
  };

  return (
    <header className="w-full bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-slate-800 hover:text-blue-600 transition-colors">
          <BrainCircuit className="w-6 h-6 text-blue-600" />
          <span>ELI5 Concept Generator</span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link to="/" className={getLinkClasses("/")}>Home</Link>
          <Link to="/history" className={getLinkClasses("/history")}>History</Link>
        </nav>
      </div>
    </header>
  );
}
