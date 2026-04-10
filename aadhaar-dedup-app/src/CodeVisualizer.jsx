import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, SkipForward, RotateCcw, Code2, Cpu, Activity, Layers, Check, X } from 'lucide-react';

const JAVA_CODE = `import java.util.*;

class AadhaarRecord {
    String name, dob, address, phone;

    AadhaarRecord(String name, String dob, String address, String phone) {
        this.name = name;
        this.dob = dob;
        this.address = address;
        this.phone = phone;
    }
}

public class AadhaarDeduplication {

    static List<AadhaarRecord> records = new ArrayList<>();
    static Scanner sc = new Scanner(System.in);

    // ---------------- Similarity ----------------
    static boolean similar(String s1, String s2) {
        s1 = s1.toLowerCase();
        s2 = s2.toLowerCase();
        return s1.contains(s2) || s2.contains(s1);
    }

    // ---------------- Backtracking ----------------
    static boolean backtrackMatch(AadhaarRecord a, AadhaarRecord b, int score) {
        if (score >= 3) return true;

        if (similar(a.name, b.name))
            if (backtrackMatch(a, b, score + 1)) return true;

        if (a.dob.equals(b.dob))
            if (backtrackMatch(a, b, score + 1)) return true;

        if (similar(a.address, b.address))
            if (backtrackMatch(a, b, score + 1)) return true;

        if (a.phone.equals(b.phone))
            if (backtrackMatch(a, b, score + 1)) return true;

        return false;
    }

    static boolean isDuplicate(AadhaarRecord a, AadhaarRecord b) {
        return backtrackMatch(a, b, 0);
    }

    // ---------------- Divide & Conquer ----------------
    static void deduplicate(List<AadhaarRecord> records) {
        if (records.size() <= 1) return;

        int mid = records.size() / 2;

        List<AadhaarRecord> left = new ArrayList<>(records.subList(0, mid));
        List<AadhaarRecord> right = new ArrayList<>(records.subList(mid, records.size()));

        deduplicate(left);
        deduplicate(right);

        mergeAndCheck(left, right);
    }

    // ---------------- Merge + Heuristic ----------------
    static void mergeAndCheck(List<AadhaarRecord> left, List<AadhaarRecord> right) {
        for (AadhaarRecord a : left) {
            for (AadhaarRecord b : right) {

                // Blocking using DOB
                if (!a.dob.equals(b.dob)) continue;

                if (isDuplicate(a, b)) {
                    System.out.println("\\nDuplicate Found:");
                    System.out.println("Record 1: " + a.name + ", " + a.address);
                    System.out.println("Record 2: " + b.name + ", " + b.address);
                    System.out.println("------------------------");
                }
            }
        }
    }

    // ---------------- Add Record ----------------
    static void addRecord() {
        System.out.print("Enter Name: ");
        String name = sc.nextLine();

        System.out.print("Enter DOB (YYYY-MM-DD): ");
        String dob = sc.nextLine();

        System.out.print("Enter Address: ");
        String address = sc.nextLine();

        System.out.print("Enter Phone: ");
        String phone = sc.nextLine();

        records.add(new AadhaarRecord(name, dob, address, phone));
        System.out.println("Record Added Successfully!\\n");
    }

    // ---------------- Display Records ----------------
    static void displayRecords() {
        System.out.println("\\nAll Records:");
        for (int i = 0; i < records.size(); i++) {
            AadhaarRecord r = records.get(i);
            System.out.println((i + 1) + ". " + r.name + " | " + r.dob + " | " + r.address + " | " + r.phone);
        }
        System.out.println();
    }


    static void deleteDuplicates() {

    Set<Integer> toRemove = new HashSet<>();

    for (int i = 0; i < records.size(); i++) {
        for (int j = i + 1; j < records.size(); j++) {

            AadhaarRecord a = records.get(i);
            AadhaarRecord b = records.get(j);

            // Blocking using DOB
            if (!a.dob.equals(b.dob)) continue;

            if (isDuplicate(a, b)) {
                toRemove.add(j); // mark duplicate index
            }
        }
    }

    // Remove duplicates (from last index to avoid shifting issues)
    List<AadhaarRecord> updated = new ArrayList<>();

    for (int i = 0; i < records.size(); i++) {
        if (!toRemove.contains(i)) {
            updated.add(records.get(i));
        }
    }

    records = updated;

    System.out.println("\\nDuplicates Removed Successfully!");
    displayRecords();
}

    // ---------------- Preload 20 Records ----------------
    static void loadSampleData() {

        records.add(new AadhaarRecord("Rahul Sharma", "1999-01-01", "Pune", "1111"));
        records.add(new AadhaarRecord("R. Sharma", "1999-01-01", "Pune MH", "1111"));

        records.add(new AadhaarRecord("Amit Patil", "2000-05-10", "Mumbai", "2222"));
        records.add(new AadhaarRecord("Amit P.", "2000-05-10", "Mumbai Maharashtra", "2222"));

        records.add(new AadhaarRecord("Sneha Joshi", "1998-07-21", "Nashik", "3333"));
        records.add(new AadhaarRecord("S. Joshi", "1998-07-21", "Nashik MH", "3333"));

        records.add(new AadhaarRecord("Priya Desai", "1997-03-15", "Surat", "4444"));
        records.add(new AadhaarRecord("P. Desai", "1997-03-15", "Surat Gujarat", "4444"));

        records.add(new AadhaarRecord("Rohit Verma", "1996-11-11", "Delhi", "5555"));
        records.add(new AadhaarRecord("R. Verma", "1996-11-11", "Delhi NCR", "5555"));

        records.add(new AadhaarRecord("Neha Singh", "1995-08-08", "Lucknow", "6666"));
        records.add(new AadhaarRecord("N. Singh", "1995-08-08", "Lucknow UP", "6666"));

        records.add(new AadhaarRecord("Karan Mehta", "1994-04-04", "Ahmedabad", "7777"));
        records.add(new AadhaarRecord("K. Mehta", "1994-04-04", "Ahmedabad Gujarat", "7777"));

        records.add(new AadhaarRecord("Anjali Gupta", "2001-09-09", "Indore", "8888"));
        records.add(new AadhaarRecord("A. Gupta", "2001-09-09", "Indore MP", "8888"));

        records.add(new AadhaarRecord("Vikas Yadav", "1993-12-12", "Patna", "9999"));
        records.add(new AadhaarRecord("V. Yadav", "1993-12-12", "Patna Bihar", "9999"));

        records.add(new AadhaarRecord("Extra Person", "2002-02-02", "Chennai", "1010"));
        records.add(new AadhaarRecord("Unique User", "2003-03-03", "Bangalore", "2020"));

        System.out.println("20+ Sample Records Loaded!\\n");
    }

    // ---------------- Main Menu ----------------
    public static void main(String[] args) {

        int choice;

        do {
            System.out.println("===== Aadhaar Deduplication System =====");
            System.out.println("1. Load Sample Data (20 Records)");
            System.out.println("2. Add Record");
            System.out.println("3. Display Records");
            System.out.println("4. Find Duplicates");
            System.out.println("5. Delete Duplicates & Show Updated Records");
            System.out.println("6. Exit");
            System.out.print("Enter choice: ");

            choice = Integer.parseInt(sc.nextLine());

            switch (choice) {
    case 1:
        loadSampleData();
        break;

    case 2:
        addRecord();
        break;

    case 3:
        displayRecords();
        break;

    case 4:
        System.out.println("\\nChecking duplicates...\\n");
        deduplicate(records);
        break;

    case 5:
        deleteDuplicates();
        break;

    case 6:
        System.out.println("Exiting...");
        break;

    default:
        System.out.println("Invalid choice!\\n");
}
        } while (choice != 6);
    }
}`;

const STEPS = [
  {
    line: 182,
    function: "main()",
    status: "Initializing App",
    variables: { size: 20 },
    explanation: "Execution starts from the main method of the java program.",
    concept: "Java Entry Point",
    importance: "Sets up the environment for record processing.",
    complexity: "O(1)",
    stack: ["main()"]
  },
  {
    line: 213,
    function: "main()",
    status: "Starting Deduplication",
    variables: { size: 20 },
    explanation: "Calling the deduplicate method to start the process using Divide & Conquer.",
    concept: "Divide & Conquer",
    importance: "Entry into recursive partitioning.",
    complexity: "O(1)",
    stack: ["main()", "deduplicate()"]
  },
  {
    line: 53,
    function: "deduplicate()",
    status: "Calculating Mid Point",
    variables: { size: 20, mid: 10 },
    explanation: "Dividing dataset into two halves using Divide & Conquer.",
    concept: "Divide & Conquer",
    importance: "Enables parallel/recursive processing of smaller chunks.",
    complexity: "O(1)",
    stack: ["main()", "deduplicate()"]
  },
  {
    line: 55,
    function: "deduplicate()",
    status: "Splitting Left",
    variables: { size: 20, mid: 10 },
    explanation: "Creating left partition of dataset (records 0-10).",
    concept: "Divide & Conquer",
    importance: "Separates the problem into sub-problems.",
    complexity: "O(Mid)",
    stack: ["main()", "deduplicate()"]
  },
  {
    line: 56,
    function: "deduplicate()",
    status: "Splitting Right",
    variables: { size: 20, mid: 10 },
    explanation: "Creating right partition of dataset (records 10-20).",
    concept: "Divide & Conquer",
    importance: "Completes the partitioning step.",
    complexity: "O(N - Mid)",
    stack: ["main()", "deduplicate()"]
  },
  {
    line: 61,
    function: "deduplicate()",
    status: "Invoking Merge",
    variables: { size: 20, mid: 10 },
    explanation: "Combining results and checking for duplicates across partitions.",
    concept: "Combine Step",
    importance: "Essential for finding duplicates between different split groups.",
    complexity: "O(1)",
    stack: ["main()", "deduplicate()", "mergeAndCheck()"]
  },
  {
    line: 66,
    function: "mergeAndCheck()",
    status: "Iterating Partitions",
    variables: { r1: "Rahul Sharma", r2: "R. Sharma" },
    explanation: "Iterating through left and right partitions to compare individual records.",
    concept: "Heuristic Search",
    importance: "Exhaustive check between two sets.",
    complexity: "O(N * M)",
    stack: ["main()", "deduplicate()", "mergeAndCheck()"]
  },
  {
    line: 72,
    function: "mergeAndCheck()",
    status: "Checking Candidate",
    variables: { r1: "Rahul Sharma", r2: "R. Sharma" },
    explanation: "Comparing two records for potential duplication using backtracking logic.",
    concept: "Backtracking Matcher",
    importance: "Identifies potential duplicates.",
    complexity: "O(1)",
    stack: ["main()", "deduplicate()", "mergeAndCheck()", "isDuplicate()"]
  },
  {
    line: 46,
    function: "isDuplicate()",
    status: "Triggering Matcher",
    variables: { score: 0 },
    explanation: "Initiating backtracking with score 0 to evaluate field similarities.",
    concept: "Backtracking",
    importance: "Starts the multi-field verification.",
    complexity: "O(1)",
    stack: ["main()", "mergeAndCheck()", "isDuplicate()", "backtrackMatch()"]
  },
  {
    line: 30,
    function: "backtrackMatch()",
    status: "Verifying Name",
    variables: { r1: "Rahul Sharma", r2: "R. Sharma", score: 1 },
    result: true,
    explanation: "Checking name similarity using heuristic matching (contains/equals).",
    concept: "Heuristic Matching",
    importance: "Name is the strongest indicator of identity.",
    complexity: "O(L1 * L2)",
    stack: ["main()", "isDuplicate()", "backtrackMatch()"]
  },
  {
    line: 33,
    function: "backtrackMatch()",
    status: "Verifying DOB",
    variables: { score: 2 },
    result: true,
    explanation: "DOB matches exactly → increases confidence score significantly.",
    concept: "Heuristic Matching",
    importance: "DOB provides statistical uniqueness.",
    complexity: "O(1)",
    stack: ["main()", "isDuplicate()", "backtrackMatch()"]
  },
  {
    line: 36,
    function: "backtrackMatch()",
    status: "Verifying Address",
    variables: { score: 2 },
    result: false,
    explanation: "Address mismatch detected → backtracking continues to other fields for confirmation.",
    concept: "Backtracking",
    importance: "Handles variations in data entry and address formatting.",
    complexity: "O(L1 * L2)",
    stack: ["main()", "isDuplicate()", "backtrackMatch()"]
  },
  {
    line: 39,
    function: "backtrackMatch()",
    status: "Verifying Phone",
    variables: { score: 3 },
    result: true,
    explanation: "Phone match confirms identity; reached required threshold for duplicate label.",
    concept: "Heuristic Matching",
    importance: "Unique identifier match clinches the detection.",
    complexity: "O(1)",
    stack: ["main()", "isDuplicate()", "backtrackMatch()"]
  },
  {
    line: 28,
    function: "backtrackMatch()",
    status: "Returning Result",
    variables: { score: 3 },
    explanation: "Score threshold reached (3) → duplicate detected. Returning true to caller.",
    concept: "Decision Logic",
    importance: "Final determination of duplication.",
    complexity: "O(1)",
    stack: ["main()", "isDuplicate()", "backtrackMatch()"]
  }
];

const CodeVisualizer = () => {
  const [stepIndex, setStepIndex] = useState(-1);
  const codeContainerRef = useRef(null);
  const lineRefs = useRef({});

  const activeStep = stepIndex >= 0 ? STEPS[stepIndex] : null;

  useEffect(() => {
    if (activeStep && lineRefs.current[activeStep.line]) {
      lineRefs.current[activeStep.line].scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
  }, [stepIndex]);

  const handleNextStep = () => {
    if (stepIndex < STEPS.length - 1) {
      setStepIndex(prev => prev + 1);
    }
  };

  const handleReset = () => {
    setStepIndex(-1);
  };

  const handleStart = () => {
    setStepIndex(0);
  };

  const codeLines = JAVA_CODE.split('\n');

  return (
    <div className="flex flex-col h-[900px] bg-[#0a0c10] rounded-[32px] border border-[#242830] overflow-hidden shadow-2xl">
      {/* Header / Controls */}
      <div className="p-6 border-b border-[#242830] bg-[#111318] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-cyan-500/10 rounded-lg">
            <Code2 className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-white font-bold">Java Execution Trace</h3>
            <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">AadhaarDeduplication.java</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={stepIndex === -1 ? handleStart : handleReset}
            className={`flex items-center gap-2 px-6 py-2 rounded-xl font-bold transition-all \${
              stepIndex === -1 
                ? 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg shadow-cyan-600/20' 
                : 'bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/20'
            }`}
          >
            {stepIndex === -1 ? <><Play className="w-4 h-4" /> Start Simulation</> : <><RotateCcw className="w-4 h-4" /> Reset</>}
          </button>
          <button
            onClick={handleNextStep}
            disabled={stepIndex === -1 || stepIndex === STEPS.length - 1}
            className="flex items-center gap-2 px-6 py-2 bg-[#242830] hover:bg-[#2e3440] disabled:opacity-30 text-white rounded-xl font-bold border border-[#2e3440] transition-all"
          >
            <SkipForward className="w-4 h-4" /> Next Line
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel: Code */}
        <div className="w-1/2 border-r border-[#242830] bg-[#0d0f14] overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto p-4 custom-scrollbar font-mono text-sm leading-relaxed" ref={codeContainerRef}>
            {codeLines.map((line, i) => {
              const lineNum = i + 1;
              const isActive = activeStep?.line === lineNum;
              return (
                <div
                  key={lineNum}
                  ref={el => lineRefs.current[lineNum] = el}
                  className={`flex gap-4 px-2 py-0.5 rounded-md transition-all duration-300 \${
                    isActive 
                      ? 'bg-cyan-500/20 border-l-4 border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.1)]' 
                      : 'opacity-40 hover:opacity-100 border-l-4 border-transparent'
                  }`}
                >
                  <span className={`w-8 text-right select-none \${isActive ? 'text-cyan-400 font-bold' : 'text-gray-700'}`}>
                    {lineNum}
                  </span>
                  <pre className={`whitespace-pre-wrap \${isActive ? 'text-white' : 'text-gray-400'}`}>
                    {line || ' '}
                  </pre>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Panel: State */}
        <div className="w-1/2 bg-[#0a0c10] overflow-y-auto p-6 custom-scrollbar space-y-6">
          <AnimatePresence mode="wait">
            {activeStep ? (
              <motion.div
                key={stepIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {/* Current Status */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase tracking-widest">
                    <Activity className="w-3 h-3" /> Execution Status
                  </div>
                  <div className="bg-[#111318] p-6 rounded-3xl border border-[#242830] border-l-4 border-l-cyan-500">
                    <div className="text-xs text-cyan-500 font-bold mb-1">{activeStep.function}</div>
                    <div className="text-xl font-bold text-white">{activeStep.status}</div>
                  </div>
                </div>

                {/* Variables & Stack */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase tracking-widest">
                      <Cpu className="w-3 h-3" /> State Variables
                    </div>
                    <div className="bg-[#111318] p-5 rounded-3xl border border-[#242830] space-y-3">
                      {Object.entries(activeStep.variables || {}).map(([key, val]) => (
                        <div key={key} className="flex justify-between items-center text-sm font-mono">
                          <span className="text-gray-500">{key}:</span>
                          <span className="text-cyan-400 font-bold">{val}</span>
                        </div>
                      ))}
                      {activeStep.result !== undefined && (
                        <div className="flex justify-between items-center text-sm font-mono pt-2 border-t border-[#242830]">
                          <span className="text-gray-500">Result:</span>
                          <span className={`flex items-center gap-1 font-bold \${activeStep.result ? 'text-green-500' : 'text-rose-500'}`}>
                            {activeStep.result ? <><Check className="w-3 h-3" /> TRUE</> : <><X className="w-3 h-3" /> FALSE</>}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase tracking-widest">
                      <Layers className="w-3 h-3" /> Call Stack
                    </div>
                    <div className="bg-[#111318] p-5 rounded-3xl border border-[#242830] flex flex-col-reverse gap-2">
                      {activeStep.stack.map((func, i) => (
                        <div
                          key={i}
                          className={`px-3 py-2 rounded-xl text-xs font-mono \${
                            i === activeStep.stack.length - 1 
                              ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 font-bold' 
                              : 'bg-black/40 text-gray-600 border border-white/5'
                          }`}
                        >
                          {func}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Detailed Explanation */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase tracking-widest">
                    <Activity className="w-3 h-3" /> Line Explanation
                  </div>
                  <div className="bg-[#111318] p-6 rounded-[32px] border border-[#242830] space-y-4">
                    <div>
                      <h4 className="text-cyan-400 font-bold mb-2">What this line does</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{activeStep.explanation}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-black/20 rounded-2xl border border-white/5">
                        <div className="text-[10px] text-gray-600 font-bold uppercase mb-1">DAA Concept</div>
                        <div className="text-sm font-bold text-white">{activeStep.concept}</div>
                      </div>
                      <div className="p-4 bg-black/20 rounded-2xl border border-white/5">
                        <div className="text-[10px] text-gray-600 font-bold uppercase mb-1">Complexity</div>
                        <div className="text-sm font-bold text-cyan-500">{activeStep.complexity}</div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#242830]">
                      <h5 className="text-[10px] text-gray-600 font-black uppercase tracking-widest mb-1">Why it's important</h5>
                      <p className="text-xs text-gray-500 italic">"{activeStep.importance}"</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-10 opacity-30">
                <Cpu className="w-16 h-16 text-gray-600 mb-6" />
                <h3 className="text-2xl font-bold text-gray-500 uppercase tracking-tighter">Engine Standby</h3>
                <p className="text-gray-600 mt-2 font-mono text-sm tracking-widest">AWAITING SIMULATION TRIGGER</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default CodeVisualizer;
