import React, { useState, useEffect, useMemo } from 'react';
import {
  Database,
  GitFork,
  Search,
  Settings,
  BarChart3,
  Info,
  ShieldCheck,
  ArrowRight,
  UserPlus,
  AlertCircle,
  Menu,
  ChevronRight,
  Code2,
  Cpu,
  Zap,
  CheckCircle2,
  XCircle,
  Play,
  SkipForward,
  RotateCcw,
  Check,
  X,
  Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import CodeVisualizer from './CodeVisualizer';

// --- Sample Data ---
const INITIAL_RECORDS = [
  { id: 1, name: "Rahul Sharma", dob: "1999-01-01", address: "Pune", phone: "1111" },
  { id: 2, name: "R. Sharma", dob: "1999-01-01", address: "Pune MH", phone: "1111" },
  { id: 3, name: "Amit Patil", dob: "2000-05-10", address: "Mumbai", phone: "2222" },
  { id: 4, name: "Amit P.", dob: "2000-05-10", address: "Mumbai Maharashtra", phone: "2222" },
  { id: 5, name: "Sneha Joshi", dob: "1998-07-21", address: "Nashik", phone: "3333" },
  { id: 6, name: "S. Joshi", dob: "1998-07-21", address: "Nashik MH", phone: "3333" },
  { id: 7, name: "Priya Desai", dob: "1997-03-15", address: "Surat", phone: "4444" },
  { id: 8, name: "P. Desai", dob: "1997-03-15", address: "Surat Gujarat", phone: "4444" },
  { id: 9, name: "Rohit Verma", dob: "1996-11-11", address: "Delhi", phone: "5555" },
  { id: 10, name: "R. Verma", dob: "1996-11-11", address: "Delhi NCR", phone: "5555" },
  { id: 11, name: "Neha Singh", dob: "1995-08-08", address: "Lucknow", phone: "6666" },
  { id: 12, name: "N. Singh", dob: "1995-08-08", address: "Lucknow UP", phone: "6666" },
  { id: 13, name: "Karan Mehta", dob: "1994-04-04", address: "Ahmedabad", phone: "7777" },
  { id: 14, name: "K. Mehta", dob: "1994-04-04", address: "Ahmedabad Gujarat", phone: "7777" },
  { id: 15, name: "Anjali Gupta", dob: "2001-09-09", address: "Indore", phone: "8888" },
  { id: 16, name: "A. Gupta", dob: "2001-09-09", address: "Indore MP", phone: "8888" },
  { id: 17, name: "Vikas Yadav", dob: "1993-12-12", address: "Patna", phone: "9999" },
  { id: 18, name: "V. Yadav", dob: "1993-12-12", address: "Patna Bihar", phone: "9999" },
  { id: 19, name: "Extra Person", dob: "2002-02-02", address: "Chennai", phone: "1010" },
  { id: 20, name: "Unique User", dob: "2003-03-03", address: "Bangalore", phone: "2020" },
];

function App() {
  const [isLanding, setIsLanding] = useState(true);
  const [currentStep, setCurrentStep] = useState(1);
  const [records, setRecords] = useState(INITIAL_RECORDS);

  // Visualizer State
  const [vizState, setVizState] = useState({
    isRunning: false,
    stepIndex: 0,
    data: null
  });

  const resetViz = () => setVizState({ isRunning: false, stepIndex: 0, data: null });

  useEffect(() => { resetViz(); }, [currentStep]);

  // --- Utility Functions ---
  const isSimilar = (s1, s2) => {
    if (!s1 || !s2) return false;
    const str1 = s1.toLowerCase();
    const str2 = s2.toLowerCase();
    return str1.includes(str2) || str2.includes(str1);
  };

  // --- Components ---

  const ControlPanel = ({ onRun, onNext, onReset, canRun = true, canNext = true }) => (
    <div className="flex items-center gap-3 bg-[#111318] p-4 rounded-2xl border border-[#242830] mb-8 shadow-2xl">
      <button
        onClick={onRun}
        disabled={vizState.isRunning || !canRun}
        className="flex items-center gap-2 px-6 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-30 text-white rounded-xl font-bold transition-all"
      >
        <Play className="w-4 h-4" /> Run Algorithm
      </button>
      <button
        onClick={onNext}
        disabled={!canNext}
        className="flex items-center gap-2 px-6 py-2 bg-[#242830] hover:bg-[#2e3440] disabled:opacity-30 text-gray-300 rounded-xl font-bold border border-[#2e3440] transition-all"
      >
        <SkipForward className="w-4 h-4" /> Next Step
      </button>
      <button
        onClick={onReset}
        className="flex items-center gap-2 px-6 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 rounded-xl font-bold border border-rose-500/20 transition-all ml-auto"
      >
        <RotateCcw className="w-4 h-4" /> Reset
      </button>
    </div>
  );

  const LandingPage = () => (
    <div className="fixed inset-0 bg-[#0a0c10] z-50 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 flex flex-col items-center max-w-4xl"
      >
        <div className="mb-10 flex flex-col items-center">
          <div className="p-3 bg-cyan-500 rounded-2xl mb-6 shadow-2xl shadow-cyan-500/20">
            <ShieldCheck className="text-white w-10 h-10" />
          </div>
          <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-xs font-bold uppercase tracking-[0.2em]">
            Algorithmic Verification System
          </span>
        </div>

        <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-[0.9]">
          AADHAAR <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-green-400">
            DEDUPLICATION
          </span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl font-mono mb-12 max-w-xl">
          Advanced visual explorer for Divide & Conquer matching architectures.
        </p>

        <button
          onClick={() => setIsLanding(false)}
          className="flex items-center gap-3 group px-12 py-5 bg-white text-black font-black rounded-2xl hover:bg-cyan-500 hover:text-white transition-all shadow-2xl shadow-white/5 text-xl uppercase tracking-tighter"
        >
          Initialize Engine
          <ArrowRight className="group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>

      <div className="absolute bottom-12 w-full flex justify-center gap-12 text-gray-700 font-mono text-[10px] uppercase tracking-[0.3em]">
        <span>Precision Matching</span>
        <span className="text-gray-800">|</span>
        <span>DAA Framework v1.0</span>
      </div>
    </div>
  );

  const Step1Dataset = () => (
    <div className="space-y-6 animate-slide-up">
      <div className="bg-[#111318] p-6 rounded-3xl border border-[#242830] flex items-center justify-between">
        <div>
          <h3 className="text-white font-bold text-lg mb-1">Base Dataset Repository</h3>
          <p className="text-gray-500 text-sm font-mono">Total Identity Records Buffer: {records.length}</p>
        </div>
        <div className="flex gap-4">
          <button onClick={() => setRecords(INITIAL_RECORDS)} className="px-5 py-2 bg-cyan-600 text-white rounded-xl font-bold text-sm">Load Java Samples</button>
          <button onClick={() => setRecords([...records, { id: records.length + 1, name: "New Entry", dob: "1995-01-01", address: "Remote", phone: "0000" }])} className="px-5 py-2 bg-[#242830] text-white rounded-xl font-bold text-sm border border-[#2e3440]">Add Record</button>
        </div>
      </div>
      <div className="bg-[#111318] rounded-3xl border border-[#242830] overflow-hidden max-h-[500px] overflow-y-auto custom-scrollbar">
        <table className="w-full text-left">
          <thead className="bg-[#0a0c10] border-b border-[#242830] sticky top-0">
            <tr>
              {["ID", "Name", "DOB", "Address", "Phone"].map(h => (
                <th key={h} className="px-6 py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#242830]">
            {records.map(r => (
              <tr key={r.id} className="hover:bg-white/5 transition-colors group">
                <td className="px-6 py-4 text-cyan-500 font-mono text-sm">{r.id}</td>
                <td className="px-6 py-4 text-white font-medium">{r.name}</td>
                <td className="px-6 py-4 text-gray-400 font-mono text-sm">{r.dob}</td>
                <td className="px-6 py-4 text-gray-400 text-sm whitespace-nowrap">{r.address}</td>
                <td className="px-6 py-4 text-gray-400 font-mono text-sm">{r.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const Step2DandC = () => {
    // vizState.stepIndex represents current recursion level (0, 1, 2)
    const levels = useMemo(() => {
      const getLevels = (data, depth = 0) => {
        if (depth > 2 || data.length <= 2) return [{ data, depth }];
        const mid = Math.ceil(data.length / 2);
        const left = data.slice(0, mid);
        const right = data.slice(mid);
        return [{ data, depth }, ...getLevels(left, depth + 1), ...getLevels(right, depth + 1)];
      };

      const full = getLevels(records);
      const filtered = [];
      for (let d = 0; d <= 2; d++) {
        filtered.push(full.filter(l => l.depth === d));
      }
      return filtered;
    }, [records]);

    return (
      <div className="space-y-6 animate-slide-up">
        <ControlPanel
          onRun={() => setVizState({ ...vizState, isRunning: true, stepIndex: 1 })}
          onNext={() => setVizState({ ...vizState, stepIndex: Math.min(vizState.stepIndex + 1, 2) })}
          onReset={resetViz}
          canRun={vizState.stepIndex === 0}
          canNext={vizState.stepIndex > 0 && vizState.stepIndex < 2}
        />

        <div className="flex flex-col items-center gap-16 py-10 relative">
          {levels.map((level, lIndex) => (
            <div key={lIndex} className={`flex justify-center gap-12 w-full transition-all duration-700 ${lIndex > vizState.stepIndex ? 'opacity-0 scale-95 blur-sm' : 'opacity-100 scale-100'}`}>
              {level.map((part, pIndex) => (
                <motion.div
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  key={pIndex}
                  className={`bg-[#111318] p-6 rounded-3xl border-2 transition-all ${lIndex === vizState.stepIndex ? 'border-cyan-500 shadow-lg shadow-cyan-500/20' : 'border-[#242830]'}`}
                >
                  <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <Layers className="w-3 h-3" /> Level {lIndex} Partition
                  </div>
                  <div className="text-4xl font-bold text-white mb-2">{part.data.length}</div>
                  <p className="text-gray-500 text-xs font-mono">RECORDS</p>
                  <div className="mt-4 flex flex-wrap gap-1 max-w-[200px]">
                    {part.data.slice(0, 16).map((_, i) => (
                      <div key={i} className={`w-2 h-2 rounded-full ${lIndex === vizState.stepIndex ? 'bg-cyan-500' : 'bg-gray-700'}`} />
                    ))}
                    {part.data.length > 16 && <span className="text-[10px] text-gray-600">...</span>}
                  </div>
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const Step3Backtracking = () => {
    const pair = [records[0], records[1]]; // Simulating first pair
    const fields = [
      { id: "name", label: "Name Similarity", check: () => isSimilar(pair[0].name, pair[1].name) },
      { id: "dob", label: "Same DOB", check: () => pair[0].dob === pair[1].dob },
      { id: "address", label: "Address Similarity", check: () => isSimilar(pair[0].address, pair[1].address) },
      { id: "phone", label: "Phone Match", check: () => pair[0].phone === pair[1].phone },
    ];

    const currentScore = fields.slice(0, vizState.stepIndex).reduce((acc, f) => acc + (f.check() ? 1 : 0), 0);
    const isMatched = vizState.stepIndex > 0 && fields[vizState.stepIndex - 1].check();
    const isFinished = vizState.stepIndex === 4;

    return (
      <div className="space-y-6 animate-slide-up">
        <ControlPanel
          onRun={() => setVizState({ ...vizState, isRunning: true, stepIndex: 1 })}
          onNext={() => setVizState({ ...vizState, stepIndex: Math.min(vizState.stepIndex + 1, 4) })}
          onReset={resetViz}
          canRun={vizState.stepIndex === 0}
          canNext={vizState.stepIndex > 0 && vizState.stepIndex < 4}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h4 className="text-gray-500 font-bold text-xs uppercase tracking-widest">Active Comparison Pair</h4>
            {pair.map((r, i) => (
              <div key={i} className={`bg-[#111318] p-6 rounded-3xl border-2 transition-all ${vizState.isRunning ? 'border-cyan-500/20' : 'border-[#242830]'}`}>
                <div className="text-[10px] font-bold text-gray-500 mb-2 uppercase tracking-widest">Aadhaar Record Entity {i + 1}</div>
                <div className="text-xl font-bold text-white mb-2">{r.name}</div>
                <div className="flex gap-4 text-xs font-mono text-gray-400">
                  <span>{r.dob}</span>
                  <span>{r.phone}</span>
                </div>
              </div>
            ))}

            <div className="bg-[#111318] p-8 rounded-3xl border border-[#242830] text-center">
              <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Similarity Score</div>
              <div className={`text-6xl font-bold transition-all ${currentScore >= 3 ? 'text-rose-500' : 'text-cyan-400'}`}>{currentScore}</div>
              <div className="text-[10px] text-gray-600 mt-2 font-mono uppercase tracking-widest">Threshold ≥ 3</div>
            </div>
          </div>

          <div className="bg-[#111318] p-8 rounded-3xl border border-[#242830] space-y-4">
            <h4 className="text-gray-500 font-bold text-xs uppercase tracking-widest mb-4">Backtracking Field Trace</h4>
            {fields.map((f, i) => {
              const status = i < vizState.stepIndex ? (f.check() ? 'MATCH' : 'FAIL') : 'PENDING';
              return (
                <motion.div
                  key={f.id}
                  animate={i === vizState.stepIndex - 1 ? { scale: [1, 1.02, 1] } : {}}
                  className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${i === vizState.stepIndex - 1 ? 'border-cyan-500 bg-cyan-500/5' :
                      i < vizState.stepIndex ? 'border-[#242830] opacity-100' : 'border-[#242830] opacity-30 shadow-none'
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${status === 'MATCH' ? 'bg-green-500/20 text-green-500' :
                        status === 'FAIL' ? 'bg-rose-500/20 text-rose-500' : 'bg-gray-800 text-gray-500'
                      }`}>
                      {status === 'MATCH' ? <Check className="w-3 h-3" /> : status === 'FAIL' ? <X className="w-3 h-3" /> : i + 1}
                    </span>
                    <span className="text-sm font-medium text-gray-300">{f.label}</span>
                  </div>
                  <span className={`text-[10px] font-bold font-mono ${status === 'MATCH' ? 'text-green-500' :
                      status === 'FAIL' ? 'text-rose-500' : 'text-gray-600'
                    }`}>{status}</span>
                </motion.div>
              );
            })}

            {isFinished && currentScore >= 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-6 p-6 bg-rose-500/90 text-white rounded-2xl text-center font-black uppercase tracking-tighter text-xl shadow-xl shadow-rose-900/40"
              >
                🔴 DUPLICATE DETECTED
              </motion.div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const Step4Heuristics = () => {
    // vizState.stepIndex: 0 (Normal), 1 (Optimizing), 2 (Finished)
    const n = records.length;
    const naiveComp = (n * (n - 1)) / 2;
    const optimizedComp = 25; // Simulated reduction

    return (
      <div className="space-y-6 animate-slide-up">
        <ControlPanel
          onRun={() => setVizState({ ...vizState, isRunning: true, stepIndex: 1 })}
          onNext={() => setVizState({ ...vizState, stepIndex: 2 })}
          onReset={resetViz}
          canRun={vizState.stepIndex === 0}
          canNext={vizState.stepIndex === 1}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-8">
            <div className="relative">
              <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">Comparison Matrix Visualizer</div>
              <div className="grid grid-cols-10 gap-2 p-6 bg-[#111318] rounded-3xl border border-[#242830]">
                {Array.from({ length: 100 }).map((_, i) => (
                  <motion.div
                    key={i}
                    animate={vizState.stepIndex >= 1 && i > optimizedComp ? { opacity: 0, scale: 0 } : { opacity: 0.4, scale: 1 }}
                    transition={{ delay: i * 0.005 }}
                    className="aspect-square bg-cyan-500 rounded-sm"
                  />
                ))}
              </div>
              {vizState.stepIndex >= 1 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm rounded-3xl pointer-events-none">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="p-4 bg-amber-500 text-black font-black uppercase tracking-tighter text-3xl rounded-2xl shadow-xl">
                    DOB BLOCKING ACTIVE
                  </motion.div>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className={`p-8 rounded-3xl border-2 transition-all ${vizState.stepIndex === 0 ? 'border-cyan-500 bg-cyan-500/5' : 'border-[#242830] opacity-30 shadow-none'}`}>
              <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Naive Brute Force</div>
              <div className="text-5xl font-bold text-white mb-2">{naiveComp}</div>
              <div className="text-xs text-gray-500 font-mono">Total pairwise comparisons O(N²)</div>
            </div>

            <div className={`p-8 rounded-3xl border-2 transition-all ${vizState.stepIndex >= 1 ? 'border-green-500 bg-green-500/5' : 'border-[#242830] opacity-30 shadow-none'}`}>
              <div className="text-xs font-bold text-green-500 uppercase tracking-widest mb-2">Heuristic Optimized</div>
              <div className="text-5xl font-bold text-green-500 mb-2">{vizState.stepIndex >= 2 ? optimizedComp : '---'}</div>
              <div className="text-xs text-green-500/50 font-mono">Blocked comparisons by DOB index</div>
            </div>

            {vizState.stepIndex === 2 && (
              <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="p-6 bg-[#111318] rounded-3xl border border-[#242830]">
                <h5 className="text-white font-bold mb-2">Efficiency Gain</h5>
                <div className="h-2 bg-[#0a0c10] rounded-full overflow-hidden mb-2">
                  <motion.div initial={{ width: 0 }} animate={{ width: "88%" }} className="h-full bg-green-500" />
                </div>
                <div className="flex justify-between text-[10px] font-mono font-bold text-green-500/70">
                  <span>88% COMPARISONS ELIMINATED</span>
                  <span>O(avg B²)</span>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const Step5Complexity = () => {
    const steps = [
      "T(n) = 2T(n/2) + O(n²)",
      "T(n) = 4T(n/4) + 2O(n/2)² + O(n²)",
      "T(n) = Σ 2ⁱ O(n/2ⁱ)²",
      "Result: O(N²) [Naive] vs O(N log N) [D&C]"
    ];

    return (
      <div className="space-y-6 animate-slide-up">
        <ControlPanel
          onRun={() => setVizState({ ...vizState, isRunning: true, stepIndex: 1 })}
          onNext={() => setVizState({ ...vizState, stepIndex: Math.min(vizState.stepIndex + 1, steps.length) })}
          onReset={resetViz}
          canRun={vizState.stepIndex === 0}
          canNext={vizState.stepIndex > 0 && vizState.stepIndex < steps.length}
        />

        <div className="bg-[#111318] p-12 rounded-[40px] border border-[#242830] min-h-[400px] flex flex-col items-center justify-center gap-6">
          <AnimatePresence>
            {steps.slice(0, vizState.stepIndex).map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`text-2xl md:text-4xl font-mono transition-all ${i === vizState.stepIndex - 1 ? 'text-cyan-400 font-black' : 'text-gray-600 font-light'}`}
              >
                {s}
              </motion.div>
            ))}
          </AnimatePresence>
          {vizState.stepIndex === 0 && <div className="text-gray-600 animate-pulse font-mono tracking-widest text-sm italic">-- Click Run Algorithm to expand recurrence --</div>}
        </div>
      </div>
    );
  };

  const Step6NP = () => {
    const [activeTab, setActiveTab] = useState('analysis'); // 'analysis' or 'visualizer'

    const cards = [
      { title: "Quadratic Explosion", desc: "Naive comparisons grow at N². For millions of records, this becomes computationally infeasible." },
      { title: "Verification Complexity", desc: "While finding duplicates is hard, verifying if two records are duplicates is easy (P-class)." },
      { title: "Subset Reduction", desc: "Aadhaar deduplication can be reduced from known Set Covering problems, confirming it as NP-Hard." },
    ];

    return (
      <div className="space-y-8 animate-slide-up">
        {/* Sub-Tabs Toggle */}
        <div className="flex gap-2 p-1.5 bg-[#111318] rounded-2xl border border-[#242830] w-fit mx-auto shadow-2xl">
          <button
            onClick={() => setActiveTab('analysis')}
            className={`px-8 py-2.5 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'analysis'
                ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/20'
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            Theoretical Analysis
          </button>
          <button
            onClick={() => setActiveTab('visualizer')}
            className={`px-8 py-2.5 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'visualizer'
                ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/20'
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            Code Visualizer
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'analysis' ? (
            <motion.div
              key="analysis"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <ControlPanel
                onRun={() => setVizState({ ...vizState, isRunning: true, stepIndex: 1 })}
                onNext={() => setVizState({ ...vizState, stepIndex: Math.min(vizState.stepIndex + 1, cards.length) })}
                onReset={resetViz}
                canRun={vizState.stepIndex === 0}
                canNext={vizState.stepIndex > 0 && vizState.stepIndex < cards.length}
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cards.map((c, i) => (
                  <motion.div
                    key={i}
                    initial={false}
                    animate={i < vizState.stepIndex ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.9 }}
                    className={`p-8 rounded-[32px] border-2 transition-all h-[300px] flex flex-col justify-center text-center ${i === vizState.stepIndex - 1 ? 'border-amber-500 bg-amber-500/5 shadow-xl shadow-amber-500/10' : 'border-[#242830]'}`}
                  >
                    <div className="w-12 h-12 bg-[#0a0c10] rounded-2xl flex items-center justify-center text-amber-500 mx-auto mb-6 border border-[#242830]">{i + 1}</div>
                    <h4 className="text-xl font-bold text-white mb-4">{c.title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{c.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="visualizer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <CodeVisualizer />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  // --- Main Render ---

  if (isLanding) return <LandingPage />;

  const Sidebar = () => (
    <aside className="w-72 border-r border-[#242830] bg-[#0a0c10] flex flex-col">
      <div className="p-8 border-b border-[#242830] flex items-center gap-4">
        <div className="p-2 bg-cyan-500 rounded-xl shadow-lg shadow-cyan-500/20">
          <ShieldCheck className="text-white w-6 h-6" />
        </div>
        <span className="font-bold tracking-tight text-white text-xl">ADDS CORE</span>
      </div>
      <nav className="flex-1 p-6 space-y-3 mt-4">
        {[
          { id: 1, icon: Database, label: "Identity Dataset" },
          { id: 2, icon: GitFork, label: "D&C Split Viz" },
          { id: 3, icon: Search, label: "Backtrack Logic" },
          { id: 4, icon: Zap, label: "Optimization Hub" },
          { id: 5, icon: BarChart3, label: "Analysis Engine" },
          { id: 6, icon: Info, label: "NP Domain" },
        ].map((step) => (
          <button
            key={step.id}
            onClick={() => setCurrentStep(step.id)}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 ${currentStep === step.id
                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-lg shadow-cyan-500/5'
                : 'text-gray-500 hover:bg-[#111318] hover:text-gray-300'
              }`}
          >
            <step.icon className={`w-5 h-5 ${currentStep === step.id ? 'text-cyan-400' : 'text-gray-600'}`} />
            <span className="text-sm font-bold tracking-tight">{step.label}</span>
            {currentStep === step.id && <ChevronRight className="ml-auto w-4 h-4" />}
          </button>
        ))}
      </nav>
      <div className="p-8 border-t border-[#242830]">
        <div className="bg-[#111318] p-5 rounded-3xl border border-[#242830] text-center">
          <div className="text-[10px] text-gray-600 uppercase font-black tracking-widest mb-1">Visualizer Status</div>
          <div className="text-xs font-bold text-white uppercase tracking-widest tracking-tighter">ALGO_CORE_READY</div>
        </div>
      </div>
    </aside>
  );

  return (
    <div className="flex h-screen bg-[#0a0c10] overflow-hidden text-gray-200 selection:bg-cyan-500/30">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-24 border-b border-[#242830] flex items-center justify-between px-10 sticky top-0 z-30">
          <div>
            <h2 className="text-2xl font-black text-white uppercase tracking-tighter">
              {currentStep === 1 && "Identity Dataset Repository"}
              {currentStep === 2 && "Divide & Conquer Partitioning"}
              {currentStep === 3 && "Backtracking Match Engine"}
              {currentStep === 4 && "Heuristic Search Optimization"}
              {currentStep === 5 && "Asymptotic Complexity Trace"}
              {currentStep === 6 && "NP-Domain Characterization"}
            </h2>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
              <p className="text-gray-600 text-[10px] font-black uppercase tracking-widest">Molecular Stage {currentStep} / Alpha-Build</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-[#111318] px-4 py-2 rounded-xl border border-[#242830] text-xs font-mono text-gray-400">
              FPS: <span className="text-green-500">60.2</span>
            </div>
            <button className="p-2 border border-[#242830] rounded-xl text-gray-500 hover:text-white transition-colors hover:bg-white/5"><Settings className="w-5 h-5" /></button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-12 custom-scrollbar flex flex-col items-center">
          <div className="max-w-6xl w-full pb-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {currentStep === 1 && <Step1Dataset />}
                {currentStep === 2 && <Step2DandC />}
                {currentStep === 3 && <Step3Backtracking />}
                {currentStep === 4 && <Step4Heuristics />}
                {currentStep === 5 && <Step5Complexity />}
                {currentStep === 6 && <Step6NP />}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Visual Overlay - Right Context Panel */}
      <div className="w-96 border-l border-[#242830] bg-[#0a0c10] p-10 hidden 2xl:block overflow-y-auto custom-scrollbar">
        <div className="space-y-10">
          <div>
            <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-6">Algorithm Context</h4>
            <div className="bg-[#111318] p-6 rounded-[32px] border border-[#242830] space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-gray-400"><span>Progress</span><span>{Math.round((currentStep / 6) * 100)}%</span></div>
                <div className="h-1.5 bg-black/40 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${(currentStep / 6) * 100}%` }} className="h-full bg-cyan-500" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-black/20 p-4 rounded-2xl border border-white/5">
                  <div className="text-[10px] text-gray-600 font-bold uppercase mb-1">Depth</div>
                  <div className="text-xl font-bold text-white">4</div>
                </div>
                <div className="bg-black/20 p-4 rounded-2xl border border-white/5">
                  <div className="text-[10px] text-gray-600 font-bold uppercase mb-1">Memory</div>
                  <div className="text-xl font-bold text-white">LOW</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-6">Execution Log</h4>
            <div className="space-y-4 font-mono text-[10px] text-gray-500">
              <div className="flex gap-3"><span className="text-cyan-500">[FETCH]</span><span>Identity data stream initialized...</span></div>
              <div className="flex gap-3"><span className="text-green-500">[CORE]</span><span>Molecular hashing engine active...</span></div>
              <div className="flex gap-3"><span className="text-amber-500">[WARN]</span><span>Duplicate matching sensitivity: HIGH</span></div>
              <div className="flex gap-3"><span className="text-gray-400 text-opacity-30 italic">-- Monitoring system pulse --</span></div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-500/10 to-transparent p-8 rounded-[40px] border border-cyan-500/20 text-center">
            <h5 className="font-bold text-cyan-400 mb-2">Live Efficiency</h5>
            <div className="text-5xl font-black text-white tracking-tighter">O(N log N)</div>
            <p className="text-[10px] text-gray-500 mt-4 leading-relaxed uppercase tracking-widest">Optimized D&C State</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
