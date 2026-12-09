import { useState } from "react";
import { Play } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

function DemoLoginButton() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [demoLoading, setDemoLoading] = useState(false);

  const handleDemoLogin = async () => {
    try {
      setDemoLoading(true);

      const response = await api.post("/auth/demo");

      login(response.data);

      toast.success("Welcome to the demo — explore freely!");

      navigate("/dashboard");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Demo login failed"
      );
    } finally {
      setDemoLoading(false);
    }
  };

  return (
    <div className="mt-5">
      <div className="flex items-center gap-3 mb-4">
        <span className="flex-1 h-px bg-slate-800" />
        <span className="text-slate-500 text-xs uppercase tracking-wide">
          Just exploring?
        </span>
        <span className="flex-1 h-px bg-slate-800" />
      </div>

      <button
        type="button"
        disabled={demoLoading}
        onClick={handleDemoLogin}
        className="w-full bg-emerald-600 hover:bg-emerald-700 transition text-white py-3 rounded-xl font-semibold flex justify-center items-center gap-2 disabled:opacity-60"
      >
        <Play size={18} />
        {demoLoading ? "Loading demo..." : "Try Demo — No Sign-Up Needed"}
      </button>

      <p className="text-center text-slate-500 text-xs mt-2">
        Opens a shared demo account (demo@notesapp.app) with sample
        notes. Create, edit, search, and delete freely.
      </p>
    </div>
  );
}

export default DemoLoginButton;
