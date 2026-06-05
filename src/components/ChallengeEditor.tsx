import { useState } from "react";
import { Play, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface TestCase {
  input: any;
  expected: any;
  label?: string;
}

interface Props {
  starter: string;
  /** A function name expected to be defined in the user's code */
  fnName: string;
  tests: TestCase[];
  onPass?: () => void;
}

export function ChallengeEditor({ starter, fnName, tests, onPass }: Props) {
  const [code, setCode] = useState(starter);
  const [results, setResults] = useState<{ pass: boolean; out: any; expected: any; label: string; error?: string }[] | null>(null);

  function run() {
    const out: typeof results = [];
    let allPass = true;
    for (const tc of tests) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-implied-eval
        const factory = new Function(`${code}\n;return ${fnName};`);
        const fn = factory();
        const got = fn(Array.isArray(tc.input) ? [...tc.input] : tc.input);
        const pass = JSON.stringify(got) === JSON.stringify(tc.expected);
        if (!pass) allPass = false;
        out.push({ pass, out: got, expected: tc.expected, label: tc.label || `input: ${JSON.stringify(tc.input)}` });
      } catch (e: any) {
        allPass = false;
        out.push({ pass: false, out: null, expected: tc.expected, label: tc.label || JSON.stringify(tc.input), error: e.message });
      }
    }
    setResults(out);
    if (allPass) onPass?.();
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl overflow-hidden border border-border bg-code-bg">
        <div className="flex items-center justify-between bg-black/30 px-4 py-2 text-xs font-mono text-white/70">
          <span>solution.js</span>
          <span className="opacity-60">function {fnName}(input)</span>
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          className="w-full h-64 bg-transparent text-emerald-200 font-mono text-sm p-4 outline-none resize-y"
        />
      </div>

      <div className="flex items-center justify-end">
        <Button onClick={run} className="bg-gradient-primary text-primary-foreground">
          <Play className="h-4 w-4 me-1" /> Run tests
        </Button>
      </div>

      {results && (
        <div className="space-y-2">
          {results.map((r, i) => (
            <div key={i} className={`rounded-xl border-2 p-3 text-sm ${r.pass ? "border-emerald-500 bg-emerald-500/10" : "border-rose-500 bg-rose-500/10"}`}>
              <div className="flex items-center gap-2 font-semibold">
                {r.pass ? <CheckCircle2 className="h-4 w-4 text-emerald-500" /> : <XCircle className="h-4 w-4 text-rose-500" />}
                {r.label}
              </div>
              {!r.pass && (
                <div className="mt-2 grid grid-cols-2 gap-3 font-mono text-xs">
                  <div><div className="text-muted-foreground mb-1">Expected</div><pre className="bg-card/60 rounded p-2">{JSON.stringify(r.expected)}</pre></div>
                  <div><div className="text-muted-foreground mb-1">Got</div><pre className="bg-card/60 rounded p-2">{r.error ? `Error: ${r.error}` : JSON.stringify(r.out)}</pre></div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
