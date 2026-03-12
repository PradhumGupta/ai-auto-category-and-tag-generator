import { useState, useRef } from "react";
import svgPaths from "./imports/svg-66aqargz21";
import { runAIEngine, AIResult } from "./components/aiEngine";
import { motion, AnimatePresence } from "motion/react";

// ─────────────────────────── Helpers ────────────────────────────

function formatTimestamp(iso: string): string {
  return iso.replace("T", "T").replace(/\.\d+Z$/, "Z");
}

// ─────────────────────────── SVG Icons ──────────────────────────

function LogoIcon() {
  return (
    <div className="h-[34px] relative shrink-0 w-[36px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 34">
        <rect fill="#6366F1" height="34" rx="8" width="36" />
        <path d={svgPaths.p34713880} fill="white" />
      </svg>
    </div>
  );
}

function EyeIcon() {
  return (
    <svg className="size-[22px]" fill="none" viewBox="0 0 22 15">
      <path d={svgPaths.p3e801e80} fill="#6366F1" />
    </svg>
  );
}

function JsonBracketsIcon() {
  return (
    <svg className="size-[20px]" fill="none" viewBox="0 0 20 16">
      <path d={svgPaths.p1e105000} fill="#6366F1" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg className="size-[10px]" fill="none" viewBox="0 0 9.91667 11.6667">
      <path d={svgPaths.p29eb9000} fill="#0F172A" />
    </svg>
  );
}

function DatabaseIcon() {
  return (
    <svg className="size-[10px]" fill="none" viewBox="0 0 10.5 10.5">
      <path d={svgPaths.p3d515a00} fill="white" />
    </svg>
  );
}

function RecycleIcon() {
  return (
    <svg className="size-[14px]" fill="none" viewBox="0 0 14.0182 14">
      <path d={svgPaths.p2814e080} fill="#047857" />
    </svg>
  );
}

function WaterDropIcon() {
  return (
    <svg className="size-[13px]" fill="none" viewBox="0 0 10.6667 13.3333">
      <path d={svgPaths.p56ffc00} fill="#1D4ED8" />
    </svg>
  );
}

function VeganIcon() {
  return (
    <svg className="size-[12px]" fill="none" viewBox="0 0 11.3303 11.3282">
      <path d={svgPaths.p1e0bf800} fill="#7E22CE" />
    </svg>
  );
}

function BoxIcon() {
  return (
    <svg className="size-[30px]" fill="none" viewBox="0 0 30 30">
      <path d={svgPaths.p2f1ee300} fill="#94A3B8" />
    </svg>
  );
}

function LatencyIcon() {
  return (
    <svg className="h-[11.667px] w-[9.333px]" fill="none" viewBox="0 0 9.33333 11.6667">
      <path d={svgPaths.pd490b00} fill="#64748B" />
    </svg>
  );
}

function TokenIcon() {
  return (
    <svg className="h-[11.667px] w-[10.5px]" fill="none" viewBox="0 0 10.5 11.6667">
      <path d={svgPaths.p1e76da60} fill="#64748B" />
    </svg>
  );
}

function DbIcon() {
  return (
    <svg className="size-[10.5px]" fill="none" viewBox="0 0 10.5 10.5">
      <path d={svgPaths.p3d515a00} fill="#64748B" />
    </svg>
  );
}

function YellowSquiggle() {
  return (
    <svg className="h-[3.5px] w-[6.417px]" fill="none" viewBox="0 0 6.41667 3.5">
      <path d={svgPaths.p2ea63c80} fill="#EAB308" />
    </svg>
  );
}

// ─────────────────────────── Sustainability Badge Colors ─────────

function getSustainabilityBadgeStyle(color: string) {
  switch (color) {
    case "green": return { bg: "bg-[#ecfdf5]", border: "border-[#d1fae5]", text: "text-[#047857]" };
    case "blue": return { bg: "bg-[#eff6ff]", border: "border-[#dbeafe]", text: "text-[#1d4ed8]" };
    case "purple": return { bg: "bg-[#faf5ff]", border: "border-[#f3e8ff]", text: "text-[#7e22ce]" };
    case "yellow": return { bg: "bg-[#fefce8]", border: "border-[#fef08a]", text: "text-[#854d0e]" };
    case "orange": return { bg: "bg-[#fff7ed]", border: "border-[#fed7aa]", text: "text-[#c2410c]" };
    case "teal": return { bg: "bg-[#f0fdfa]", border: "border-[#99f6e4]", text: "text-[#0f766e]" };
    default: return { bg: "bg-[#ecfdf5]", border: "border-[#d1fae5]", text: "text-[#047857]" };
  }
}

function getSustainabilityIcon(key: string) {
  if (key === "is_recycled" || key === "compostable" || key === "zero_waste") return <RecycleIcon />;
  if (key === "water_conscious" || key === "plastic_free") return <WaterDropIcon />;
  if (key === "vegan_certified") return <VeganIcon />;
  if (key === "carbon_neutral") return (
    <svg className="size-[12px]" fill="none" viewBox="0 0 11.3303 11.3282">
      <path d={svgPaths.p1e0bf800} fill="#0f766e" />
    </svg>
  );
  if (key === "organic") return (
    <svg className="size-[14px]" fill="none" viewBox="0 0 14.0182 14">
      <path d={svgPaths.p2814e080} fill="#854d0e" />
    </svg>
  );
  return <RecycleIcon />;
}

// ─────────────────────────── JSON Renderer ──────────────────────

interface JsonSpanProps {
  children: React.ReactNode;
  type: "key" | "string" | "boolean" | "number" | "default";
}

function JsonSpan({ children, type }: JsonSpanProps) {
  const colors: Record<string, string> = {
    key: "text-[#818cf8]",
    string: "text-[#34d399]",
    boolean: "text-[#fbbf24]",
    number: "text-[#fb923c]",
    default: "text-[#cbd5e1]",
  };
  return <span className={`font-['Fira_Code',monospace] text-[13px] leading-[22px] ${colors[type]}`}>{children}</span>;
}

type JsonData = Record<string, unknown>;

function buildJSON(result: AIResult): JsonData {
  const ts = formatTimestamp(result.timestamp);
  const sustainObj: Record<string, boolean> = {};
  result.sustainabilityFilters.forEach((f) => {
    sustainObj[f.key] = true;
  });

  return {
    id: result.id,
    timestamp: ts,
    schema_version: result.schemaVersion,
    classification: {
      primary_category: result.primaryCategory,
      sub_category: result.subCategory,
      department: result.department,
    },
    seo_tags: result.seoTags,
    sustainability_filters: sustainObj,
    db_sync_status: {
      synced: true,
      target_table: "ecom_products_v2",
      last_modified_by: "AI_Generator_System",
    },
  };
}

// Keep renderJSON for the copy feature
function renderJSON(result: AIResult): JsonData {
  return buildJSON(result);
}

function JSONCodeViewer({ result }: { result: AIResult }) {
  const data = buildJSON(result);

  function renderValue(value: unknown, indent = 0): React.ReactNode {
    if (typeof value === "string") return <JsonSpan type="string">"{value}"</JsonSpan>;
    if (typeof value === "boolean") return <JsonSpan type="boolean">{value.toString()}</JsonSpan>;
    if (typeof value === "number") return <JsonSpan type="number">{value}</JsonSpan>;
    if (Array.isArray(value)) {
      return (
        <div>
          <JsonSpan type="default">[</JsonSpan>
          {value.map((item, i) => (
            <div key={i} style={{ paddingLeft: (indent + 1) * 16 }}>
              {renderValue(item, indent + 1)}
              {i < value.length - 1 && <JsonSpan type="default">,</JsonSpan>}
            </div>
          ))}
          <div style={{ paddingLeft: indent * 16 }}>
            <JsonSpan type="default">]</JsonSpan>
          </div>
        </div>
      );
    }
    if (typeof value === "object" && value !== null) {
      const entries = Object.entries(value);
      return (
        <div>
          <JsonSpan type="default">{"{"}</JsonSpan>
          {entries.map(([k, v], i) => (
            <div key={k} style={{ paddingLeft: (indent + 1) * 16 }}>
              <JsonSpan type="key">"{k}"</JsonSpan>
              <JsonSpan type="default">: </JsonSpan>
              {renderValue(v, indent + 1)}
              {i < entries.length - 1 && <JsonSpan type="default">,</JsonSpan>}
            </div>
          ))}
          <div style={{ paddingLeft: indent * 16 }}>
            <JsonSpan type="default">{"}"}</JsonSpan>
          </div>
        </div>
      );
    }
    return null;
  }

  return (
    <div className="font-['Fira_Code',monospace] text-[13px] leading-[22px] text-[#cbd5e1]">
      {renderValue(data)}
    </div>
  );
}

// ─────────────────────────── Main App ───────────────────────────

export default function App() {
  const [inputValue, setInputValue] = useState("");
  const [result, setResult] = useState<AIResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [synced, setSynced] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;
    setIsLoading(true);
    setResult(null);
    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 600));
    const aiResult = runAIEngine(inputValue);
    setResult(aiResult);
    setIsLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSend();
  };

  const handleCopyJSON = () => {
    if (!result) return;
    const data = renderJSON(result);
    const text = JSON.stringify(data, null, 2);
    try {
      navigator.clipboard.writeText(text);
    } catch {
      // Fallback for environments where Clipboard API is blocked
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleForceSync = () => {
    setSynced(true);
    setTimeout(() => setSynced(false), 2000);
  };

  const exampleInputs = [
    "Eco-insulated winter parka made from 100% recycled ocean plastics with PFC-free water repellent coating",
    "Vegan leather handbag made from plant-based materials, cruelty-free and biodegradable",
    "Organic cotton yoga pants with recycled elastic waistband, zero-waste packaging",
    "Bamboo wireless earbuds with carbon-neutral shipping, plastic-free packaging",
    "Fair-trade organic green tea sourced from sustainable farms, compostable packaging",
  ];

  return (
    <div className={`min-h-screen flex flex-col font-['Inter',sans-serif] bg-[#f8fafc] transition-colors duration-300`}>
      {/* ── Header ── */}
      <header className="sticky top-0 z-50 backdrop-blur-[6px] bg-[rgba(255,255,255,0.85)] border-b border-[#e2e8f0]">
        <div className="max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <LogoIcon />
            <div>
              <div className="text-[#0f172a] text-[18px] font-bold leading-7">Advanced Mode</div>
              <div className="text-[#64748b] text-[12px] leading-4">Developer &amp; Database Integration</div>
            </div>
          </div>
        </div>
      </header>

      {/* ── Main Content ── */}
      <main className="flex-1 flex flex-col items-center px-4 py-12">
        {/* Title */}
        <div className="text-center mb-8 max-w-2xl">
          <h1 className="text-[#0f172a] text-[36px] font-bold mb-3 tracking-tight">
            AI Auto-Category &amp; Tag Generator
          </h1>
          <p className="text-[#64748b] text-[16px] leading-6">
            Automatically categorize content, improve SEO, and enhance data discoverability
            <br />
            with our AI-powered tag generator.
          </p>
        </div>

        {/* Input Area */}
        <div className="w-full max-w-2xl mb-4">
          <div className="relative flex items-center bg-white rounded-[12px] border border-[#e2e8f0] shadow-sm overflow-hidden">
            <svg className="absolute left-4 size-4 text-[#94a3b8] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Describe your product (e.g. eco-friendly winter jacket made from recycled materials)…"
              className="flex-1 py-4 pl-11 pr-4 text-[14px] text-[#0f172a] placeholder:text-[#94a3b8] outline-none bg-transparent"
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim() || isLoading}
              className="m-2 px-5 py-2.5 bg-[#0f172a] text-white text-[14px] font-medium rounded-[8px] hover:bg-[#1e293b] disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin size-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Processing…
                </span>
              ) : "Send"}
            </button>
          </div>
        </div>

        {/* Example chips */}
        <div className="w-full max-w-2xl mb-10 flex flex-wrap gap-2 justify-center">
          <span className="text-[#94a3b8] text-[12px] self-center">Try:</span>
          {exampleInputs.slice(0, 3).map((ex, i) => (
            <button
              key={i}
              onClick={() => setInputValue(ex)}
              className="text-[11px] text-[#6366f1] bg-[#eef2ff] px-3 py-1 rounded-full border border-[#c7d2fe] hover:bg-[#e0e7ff] transition-colors truncate max-w-[250px]"
            >
              {ex.length > 40 ? ex.slice(0, 40) + "…" : ex}
            </button>
          ))}
        </div>

        {/* Loading skeleton */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-6xl"
            >
              <div className="text-center mb-6">
                <div className="inline-flex items-center gap-2 text-[#6366f1] text-[15px] font-medium">
                  <svg className="animate-spin size-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Analyzing product description…
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {[1, 2].map((n) => (
                  <div key={n} className="bg-white rounded-[12px] border border-[#e2e8f0] p-6 space-y-4">
                    {[80, 60, 40, 70, 50].map((w, i) => (
                      <div key={i} className={`h-4 bg-[#f1f5f9] rounded-full animate-pulse`} style={{ width: `${w}%` }} />
                    ))}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results */}
        <AnimatePresence>
          {result && !isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-6xl"
            >
              <h2 className="text-[#0f172a] text-[22px] font-bold mb-6 text-center">
                Your Result is Ready …
              </h2>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* ── Left: Visualized Result ── */}
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-2">
                    <EyeIcon />
                    <span className="text-[#0f172a] text-[20px] font-semibold">Visualized Result</span>
                  </div>

                  <div className="bg-white rounded-[12px] border border-[#e2e8f0] shadow-sm overflow-hidden">
                    {/* Product Header */}
                    <div className="p-6 flex gap-6 items-start">
                      <div className="bg-[#f1f5f9] rounded-[8px] flex items-center justify-center shrink-0 size-[96px]">
                        <BoxIcon />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-[#6366f1] text-[11px] font-semibold uppercase tracking-[0.6px]">
                            {result.primaryCategory}
                          </span>
                          <span className="text-[#cbd5e1] text-[14px]">/</span>
                          <span className="text-[#64748b] text-[11px] font-semibold uppercase tracking-[0.6px]">
                            {result.subCategory}
                          </span>
                        </div>
                        <h3 className="text-[#0f172a] text-[18px] font-bold mb-1 leading-tight">
                          {result.productTitle}
                        </h3>
                        <p className="text-[#475569] text-[13px] leading-5 line-clamp-2">
                          {result.productDescription}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 flex flex-col gap-6">
                      {/* Product Categories */}
                      <div>
                        <p className="text-[#94a3b8] text-[11px] font-bold uppercase tracking-wider mb-3">
                          Product Categories
                        </p>
                        <div className="flex gap-3">
                          <div className="flex-1 bg-[#f8fafc] border border-[#f1f5f9] rounded-[8px] p-3">
                            <p className="text-[#64748b] text-[10px] mb-1">Primary Category</p>
                            <p className="text-[#0f172a] text-[14px] font-medium">{result.primaryCategory}</p>
                          </div>
                          <div className="flex-1 bg-[#f8fafc] border border-[#f1f5f9] rounded-[8px] p-3">
                            <p className="text-[#64748b] text-[10px] mb-1">Sub-Category</p>
                            <p className="text-[#0f172a] text-[14px] font-medium">{result.subCategory}</p>
                          </div>
                          <div className="flex-1 bg-[#f8fafc] border border-[#f1f5f9] rounded-[8px] p-3">
                            <p className="text-[#64748b] text-[10px] mb-1">Department</p>
                            <p className="text-[#0f172a] text-[14px] font-medium">{result.department}</p>
                          </div>
                        </div>
                      </div>

                      {/* Sustainability Filters */}
                      {result.sustainabilityFilters.length > 0 && (
                        <div>
                          <p className="text-[#94a3b8] text-[11px] font-bold uppercase tracking-wider mb-3">
                            Sustainability Filters
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {result.sustainabilityFilters.map((f) => {
                              const style = getSustainabilityBadgeStyle(f.color);
                              return (
                                <motion.div
                                  key={f.key}
                                  initial={{ scale: 0.8, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  transition={{ duration: 0.2 }}
                                  className={`flex items-center gap-1.5 px-3 py-1 rounded-full border ${style.bg} ${style.border}`}
                                >
                                  {getSustainabilityIcon(f.key)}
                                  <span className={`text-[12px] font-medium ${style.text}`}>{f.label}</span>
                                </motion.div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {result.sustainabilityFilters.length === 0 && (
                        <div>
                          <p className="text-[#94a3b8] text-[11px] font-bold uppercase tracking-wider mb-3">
                            Sustainability Filters
                          </p>
                          <p className="text-[#94a3b8] text-[12px] italic">No sustainability attributes detected</p>
                        </div>
                      )}

                      {/* Generated Tags */}
                      <div>
                        <p className="text-[#94a3b8] text-[11px] font-bold uppercase tracking-wider mb-3">
                          Generated Tags
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {result.seoTags.map((tag, i) => (
                            <motion.span
                              key={tag}
                              initial={{ scale: 0.8, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ delay: i * 0.04, duration: 0.2 }}
                              className="bg-[#f1f5f9] border border-[#e2e8f0] text-[#475569] text-[11px] font-medium px-2.5 py-1 rounded-[6px]"
                            >
                              #{tag.replace(/\s+/g, "")}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ── Right: JSON Storage View ── */}
                <div className="flex flex-col gap-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <JsonBracketsIcon />
                      <span className="text-[#0f172a] text-[20px] font-semibold">JSON Storage View</span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={handleCopyJSON}
                        className="flex items-center gap-1.5 bg-white border border-[#e2e8f0] text-[#0f172a] text-[12px] font-medium px-3 py-1.5 rounded-[8px] hover:bg-[#f8fafc] transition-colors"
                      >
                        <CopyIcon />
                        {copied ? "Copied!" : "Copy JSON"}
                      </button>
                      <button
                        onClick={handleForceSync}
                        className="flex items-center gap-1.5 bg-[#6366f1] text-white text-[12px] font-medium px-3 py-1.5 rounded-[8px] hover:bg-[#4f46e5] transition-colors"
                      >
                        <DatabaseIcon />
                        {synced ? "Synced!" : "Force Sync"}
                      </button>
                    </div>
                  </div>

                  <div className="bg-[#1e1e2e] rounded-[12px] border border-[#334155] shadow-xl overflow-hidden flex flex-col flex-1">
                    {/* Code Editor Header */}
                    <div className="bg-[#181825] border-b border-[#1e293b]">
                      <div className="flex items-center gap-4 px-4 py-2">
                        <div className="bg-[#1e1e2e] border-t-2 border-[#6366f1] rounded-t-[6px] px-3 py-1.5 flex items-center gap-2">
                          <YellowSquiggle />
                          <span className="font-['Fira_Code',monospace] text-[#cbd5e1] text-[12px]">
                            product_data.json
                          </span>
                        </div>
                        <div className="flex-1 flex justify-end">
                          <span className="text-[#64748b] text-[10px] uppercase tracking-[-0.5px]">Read-only view</span>
                        </div>
                      </div>
                    </div>

                    {/* Code Content */}
                    <div className="flex-1 overflow-auto p-6 min-h-[300px]">
                      <JSONCodeViewer result={result} />
                    </div>

                    {/* Status Bar */}
                    <div className="bg-[#181825] border-t border-[#1e293b] px-4 py-2 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span className="text-[#64748b] text-[10px]">UTF-8</span>
                        <span className="text-[#64748b] text-[10px]">JSON</span>
                        <span className="text-[#64748b] text-[10px]">
                          Line {result.seoTags.length + 12}, Col 1
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="bg-[#10b981] rounded-full size-2" />
                        <span className="text-[#64748b] text-[10px]">Live Update Active</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty state */}
        {!result && !isLoading && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="bg-[#f1f5f9] rounded-full size-24 flex items-center justify-center mb-4">
              <svg className="size-10 text-[#94a3b8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
              </svg>
            </div>
            <h3 className="text-[#0f172a] text-[18px] font-semibold mb-2">Ready to categorize</h3>
            <p className="text-[#64748b] text-[14px] max-w-sm">
              Enter a product description above and our AI will auto-assign categories, generate SEO tags, and detect sustainability attributes.
            </p>
          </div>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="bg-white border-t border-[#e2e8f0]">
        <div className="max-w-[1440px] mx-auto px-6 py-3 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5">
              <LatencyIcon />
              <span className="text-[#64748b] text-[11px]">
                Latency: {result ? `${result.latencyMs}ms` : "—"}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <TokenIcon />
              <span className="text-[#64748b] text-[11px]">
                Tokens: {result ? `${result.tokensUsed} used` : "—"}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <DbIcon />
              <span className="text-[#64748b] text-[11px]">DB: Postgres v15.x</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[#64748b] text-[11px]">
              Timestamp: {result ? formatTimestamp(result.timestamp) : new Date().toISOString().replace(/\.\d+Z$/, "Z")}
            </span>
            <span className="text-[#cbd5e1] text-[11px]">|</span>
            <a href="#" className="text-[#64748b] text-[11px] hover:text-[#6366f1] transition-colors">Documentation</a>
            <a href="#" className="text-[#64748b] text-[11px] hover:text-[#6366f1] transition-colors">API Keys</a>
          </div>
        </div>
      </footer>
    </div>
  );
}