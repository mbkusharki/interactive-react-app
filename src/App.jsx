import { useState } from "react";
import TaskCard from "./components/TaskCard";
import StatsBar from "./components/StatsBar";
import FilterTabs from "./components/FilterTabs";

const INITIAL_TASKS = [
  { id: 1, text: "Review FeGAN architecture implementation", priority: "high", done: false },
  { id: 2, text: "Complete 3MTT React.js module assignment", priority: "high", done: false },
  { id: 3, text: "Update NDC CSRS eLearning platform vendor eval", priority: "medium", done: true },
  { id: 4, text: "Push AI Governance monitor agent to GitHub", priority: "medium", done: false },
  { id: 5, text: "Prepare PhD defence slide deck", priority: "high", done: false },
];

const PRIORITY_OPTIONS = ["low", "medium", "high"];

function App() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [inputText, setInputText] = useState("");
  const [priority, setPriority] = useState("medium");
  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(false);

  const total = tasks.length;
  const done = tasks.filter((t) => t.done).length;
  const pending = total - done;

  const visibleTasks = tasks.filter((t) => {
    if (filter === "done") return t.done;
    if (filter === "pending") return !t.done;
    return true;
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    setTasks((prev) => [
      ...prev,
      { id: Date.now(), text: inputText.trim(), priority, done: false },
    ]);
    setInputText("");
  };

  const handleToggle = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const handleDelete = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleClearDone = () => {
    setTasks((prev) => prev.filter((t) => !t.done));
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? "bg-slate-900" : "bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50"}`}>
      <div className="max-w-2xl mx-auto px-4 py-8 md:py-12">

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className={`text-3xl md:text-4xl font-bold tracking-tight ${darkMode ? "text-white" : "text-slate-800"}`}>
              Task Manager
            </h1>
            <p className={`text-sm mt-1 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
              Stay on top of your goals
            </p>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`w-14 h-7 rounded-full relative transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
              darkMode ? "bg-indigo-600" : "bg-slate-200"
            }`}
            aria-label="Toggle dark mode"
          >
            <span className={`absolute top-1 w-5 h-5 rounded-full shadow transition-transform duration-300 flex items-center justify-center text-xs bg-white ${
              darkMode ? "translate-x-7" : "translate-x-1"
            }`}>
              {darkMode ? "🌙" : "☀️"}
            </span>
          </button>
        </div>

        <div className="mb-5">
          <StatsBar total={total} done={done} pending={pending} />
        </div>

        <form
          onSubmit={handleAdd}
          className={`mb-5 p-4 rounded-2xl border shadow-sm ${darkMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}
        >
          <p className={`text-xs font-semibold uppercase tracking-widest mb-3 ${darkMode ? "text-slate-400" : "text-slate-400"}`}>
            Add New Task
          </p>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="What needs to be done?"
              className={`flex-1 rounded-xl px-4 py-2.5 text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
                darkMode
                  ? "bg-slate-700 border-slate-600 text-white placeholder-slate-400"
                  : "bg-slate-50 border-slate-200 text-slate-700 placeholder-slate-400"
              }`}
            />
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className={`rounded-xl px-3 py-2.5 text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
                darkMode
                  ? "bg-slate-700 border-slate-600 text-white"
                  : "bg-slate-50 border-slate-200 text-slate-700"
              }`}
            >
              {PRIORITY_OPTIONS.map((p) => (
                <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
              ))}
            </select>
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              Add
            </button>
          </div>
        </form>

        <div className="mb-4">
          <FilterTabs active={filter} onChange={setFilter} />
        </div>

        <div className="space-y-2">
          {visibleTasks.length === 0 ? (
            <div className={`text-center py-12 rounded-2xl border border-dashed ${
              darkMode ? "border-slate-700 text-slate-500" : "border-slate-200 text-slate-400"
            }`}>
              <p className="text-4xl mb-2">✅</p>
              <p className="text-sm font-medium">
                {filter === "done"
                  ? "No completed tasks yet."
                  : filter === "pending"
                  ? "Nothing pending — nice work!"
                  : "Add your first task above."}
              </p>
            </div>
          ) : (
            visibleTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>

        {done > 0 && (
          <div className="mt-5 text-center">
            <button
              onClick={handleClearDone}
              className={`text-sm font-medium transition-colors duration-200 underline underline-offset-2 ${
                darkMode ? "text-slate-400 hover:text-red-400" : "text-slate-400 hover:text-red-500"
              }`}
            >
              Clear {done} completed task{done !== 1 ? "s" : ""}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
