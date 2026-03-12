import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";
import { requestExplanation } from "../services/api";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("Like I'm 5");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!topic.trim()) return;
    
    setLoading(true);
    setError("");

    try {
      const result = await requestExplanation(topic, difficulty);
      navigate("/result", { state: { result, topic, difficulty } });
    } catch (err) {
      console.error(err);
      setError("Failed to generate explanation. Please make sure the backend is running and API keys are set.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center -mt-10">
      <div className="text-center mb-10 max-w-2xl px-4">
        <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight mb-4 leading-tight">
          Master any Concept, <span className="text-blue-600">Instantly.</span>
        </h1>
        <p className="text-lg text-slate-600">
          Simplify complex technical topics using AI. Get digestible explanations, analogies, diagrams, and code snippets scaled to your level of understanding.
        </p>
      </div>

      <div className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100">
        <form onSubmit={handleGenerate} className="flex flex-col gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              What do you want to learn?
            </label>
            <input
              type="text"
              placeholder="e.g. Recursion, Blockchain, Machine Learning"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Explain it to me like...
            </label>
            <div className="grid grid-cols-3 gap-3">
              {["Like I'm 5", "Beginner", "Student"].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setDifficulty(lvl)}
                  className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                    difficulty === lvl
                      ? "bg-blue-600 text-white shadow-md shadow-blue-500/30"
                      : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200"
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="text-red-500 text-sm bg-red-50 p-3 rounded-lg border border-red-100">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !topic.trim()}
            className="w-full py-3.5 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Generating Magic...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 group-hover:text-yellow-400 transition-colors" />
                <span>Generate Explanation</span>
                <ArrowRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
