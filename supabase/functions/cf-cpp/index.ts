// cf-cpp: compiles and runs a student's C++ program on public compilers (Godbolt first, Wandbox if it fails).
// POST { code, inputs: string[] } -> { ok, compileError?, runs: [{ ok, out, timedOut? }] }. No keys: both APIs are free and public.
// verify_jwt is off so guests in a demo lesson can run code too; the limits below keep it a small relay.
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Content-Type': 'application/json' };
const MAX_CODE = 50_000, MAX_IN = 64_000, MAX_RUNS = 12;
const json = (x: unknown, status = 200) => new Response(JSON.stringify(x), { status, headers: CORS });
const nl = (s: string) => (s && !s.endsWith('\n') ? s + '\n' : s);
const clean = (s: string) => s.replace(/\x1b\[[0-9;]*m/g, '').replace(/\/app\/example\.cpp|<source>|prog\.cc/g, 'main.cpp');

type Run = { ok: boolean; out: string; timedOut?: boolean; compileError?: string };

async function godbolt(code: string, stdin: string): Promise<Run> {
  const r = await fetch('https://godbolt.org/api/compiler/g132/compile', {
    method: 'POST', signal: AbortSignal.timeout(15000), headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ source: code, options: { userArguments: '-O2 -std=c++17 -fdiagnostics-color=never', executeParameters: { stdin: nl(stdin) }, compilerOptions: { executorRequest: true }, filters: { execute: true } } }),
  });
  if (!r.ok) throw new Error('godbolt ' + r.status);
  const d = await r.json();
  const txt = (a: { text: string }[] = []) => a.map(x => x.text).join('\n');
  if (d.buildResult && d.buildResult.code !== 0) return { ok: false, out: '', compileError: clean(txt(d.buildResult.stderr)) || 'Компиляция қатесі' };
  if (!d.didExecute) throw new Error('godbolt did not execute');
  const err = txt(d.stderr);
  return { ok: d.code === 0 && !d.timedOut, out: clean(txt(d.stdout) + (err ? '\n' + err : '')), ...(d.timedOut ? { timedOut: true } : {}) };
}

async function wandbox(code: string, stdin: string): Promise<Run> {
  const r = await fetch('https://wandbox.org/api/compile.json', {
    method: 'POST', signal: AbortSignal.timeout(25000), headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ compiler: 'gcc-13.2.0', code, stdin: nl(stdin), options: 'c++17', 'compiler-option-raw': '-O2' }),
  });
  if (!r.ok) throw new Error('wandbox ' + r.status);
  const d = await r.json();
  if (d.compiler_error && d.status !== '0' && !d.program_output) return { ok: false, out: '', compileError: clean(d.compiler_error) };
  const timedOut = d.signal === 'Killed' || /time/i.test(d.program_message || '') && d.status !== '0';
  return { ok: d.status === '0', out: clean((d.program_output || '') + (d.program_error ? '\n' + d.program_error : '')), ...(timedOut ? { timedOut } : {}) };
}

const run1 = async (code: string, stdin: string): Promise<Run> => {
  try { return await godbolt(code, stdin); } catch (e) {
    // A slow answer is almost always the student's endless loop: report it instead of running it again elsewhere.
    if ((e as Error).name === 'TimeoutError') return { ok: false, out: '⏱ Уақыт бітті (шексіз цикл болуы мүмкін)', timedOut: true };
    return await wandbox(code, stdin);
  }
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  let b: { code?: unknown; inputs?: unknown };
  try { b = await req.json(); } catch { return json({ error: 'bad json' }, 400); }
  const code = typeof b.code === 'string' ? b.code : '';
  const inputs = Array.isArray(b.inputs) && b.inputs.length ? b.inputs.map(x => String(x ?? '')) : [''];
  if (!code.trim() || code.length > MAX_CODE || inputs.length > MAX_RUNS || inputs.some(x => x.length > MAX_IN)) return json({ error: 'too large or empty' }, 400);
  try {
    // First input alone: a compile error stops here instead of being reported once per test.
    const first = await run1(code, inputs[0]);
    if (first.compileError) return json({ ok: false, compileError: first.compileError, runs: [] });
    const rest = await Promise.all(inputs.slice(1).map(x => run1(code, x).catch(e => ({ ok: false, out: 'Сервер қатесі: ' + e.message }))));
    return json({ ok: true, runs: [first, ...rest] });
  } catch (e) {
    return json({ error: 'Компилятор серверіне қосылу мүмкін болмады: ' + (e as Error).message }, 502);
  }
});
