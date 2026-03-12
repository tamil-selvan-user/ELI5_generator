import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchHistory } from "../services/api";
import { History as HistoryIcon, ArrowRight, Loader } from "lucide-react";

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const data = await fetchHistory();
        setHistory(data);
      } catch (err) {
        setError("Failed to fetch history.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadHistory();
  }, []);

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center -mt-10">
        <Loader className="w-8 h-8 text-blue-500 animate-spin mb-4" />
        <p className="text-slate-500 font-medium">Loading your learning history...</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl md:mx-auto pb-12 fade-in">
      <div className="mb-8 flex items-center gap-3 border-b border-slate-200 pb-4">
        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
          <HistoryIcon className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Your Journey</h1>
          <p className="text-slate-500 text-sm mt-1">Concepts you've previously explored.</p>
        </div>
      </div>

      {error ? (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100 text-center">
          {error}
        </div>
      ) : history.length === 0 ? (
        <div className="bg-white p-10 text-center rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center items-center justify-center">
           <HistoryIcon className="w-12 h-12 text-slate-300 mb-4" />
           <h3 className="text-lg font-bold text-slate-700">No Learning History Yet</h3>
           <p className="text-slate-500 mt-2 mb-6">Start exploring concepts to build your knowledge base!</p>
           <Link to="/" className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors">
              Explore a Concept
           </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {history.map((item) => (
            <Link 
              to="/result" 
              state={{ result: item, topic: item.topic, difficulty: item.difficulty }}
              key={item.id}
              className="group bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md hover:border-blue-200 transition-all flex flex-col"
            >
               <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-body font-bold text-slate-800 capitalize line-clamp-1">{item.topic}</h3>
                  <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-md border border-slate-200">
                    {item.difficulty}
                  </span>
               </div>
               
               <p className="text-sm text-slate-500 line-clamp-3 mb-6 flex-1">
                 {item.explanation}
               </p>

               <div className="flex items-center justify-between text-blue-600 mt-auto pt-4 border-t border-slate-50">
                  <span className="text-xs font-medium text-slate-400">
                     {new Date(item.timestamp).toLocaleDateString()}
                  </span>
                  <div className="flex items-center gap-1 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity translate-x-1 group-hover:translate-x-0">
                    Review <ArrowRight className="w-4 h-4" />
                  </div>
               </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
