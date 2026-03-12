import { useLocation, Navigate, Link } from "react-router-dom";
import { Volume2, BookOpen, Lightbulb, Image as ImageIcon, ArrowLeft, Code } from "lucide-react";

export default function Result() {
  const location = useLocation();
  const data = location.state;

  if (!data || !data.result) {
    return <Navigate to="/" replace />;
  }

  const { result, topic, difficulty } = data;

  const handleListen = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel(); // Stop any ongoing speech
      const utterance = new SpeechSynthesisUtterance(result.explanation + ". " + result.analogy);
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    } else {
      alert("Text-to-speech is not supported in your browser.");
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6 flex items-center justify-between">
        <Link to="/" className="text-slate-500 hover:text-slate-800 flex items-center gap-2 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Search</span>
        </Link>
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold uppercase tracking-wider">
            {difficulty} Level
          </span>
          <button
            onClick={handleListen}
            className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors border border-slate-200"
            title="Listen to explanation"
          >
            <Volume2 className="w-4 h-4" />
            <span>Listen</span>
          </button>
        </div>
      </div>

      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-2 capitalize">{topic}</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column (Explanation & Analogy) */}
        <div className="md:col-span-2 space-y-6">
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                <BookOpen className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-slate-800">The Explanation</h2>
            </div>
            <p className="text-slate-600 leading-relaxed text-lg">
              {result.explanation}
            </p>
          </section>

          <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
                <Lightbulb className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-slate-800">Real-Life Analogy</h2>
            </div>
            <p className="text-slate-600 leading-relaxed">
              {result.analogy}
            </p>
          </section>

          {result.code_example && result.code_example !== "null" && (
            <section className="bg-slate-900 p-6 rounded-2xl shadow-md border border-slate-800 overflow-hidden">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-slate-800 text-blue-400 rounded-lg">
                  <Code className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-white">Code Example</h2>
              </div>
              <pre className="bg-slate-950 p-4 rounded-xl text-slate-300 font-mono text-sm overflow-x-auto mb-4 border border-slate-800">
                <code>{result.code_example}</code>
              </pre>
              {result.code_explanation && (
                <p className="text-slate-400 text-sm leading-relaxed border-t border-slate-800 pt-4">
                  {result.code_explanation}
                </p>
              )}
            </section>
          )}
        </div>

        {/* Right Column (Key Points & Diagram) */}
        <div className="space-y-6">
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-lg font-bold text-slate-800 mb-4">Key Takeaways</h2>
            <ul className="space-y-3">
              {result.key_points?.map((point, i) => (
                <li key={i} className="flex gap-3 text-slate-600 items-start">
                  <span className="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span className="text-sm leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {result.diagram_url && (
            <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex items-center gap-2 justify-between mb-4">
                <h2 className="text-lg font-bold text-slate-800">Visual Diagram</h2>
                <ImageIcon className="w-5 h-5 text-slate-400" />
              </div>
              <div className="w-full rounded-xl overflow-hidden border border-slate-100 bg-slate-50 flex items-center justify-center min-h-[200px]">
                <img
                  src={result.diagram_url}
                  alt={`Diagram illustrating ${topic}`}
                  className="w-full h-auto object-cover max-h-64"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://via.placeholder.com/400x300.png?text=Diagram+Unavailable`
                  }}
                />
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
