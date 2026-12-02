export type CppRun = { ok: boolean; out: string; timedOut?: boolean };

/** Compiles and runs C++ on the server (edge function cf-cpp → Godbolt / Wandbox, GCC 13, C++17): one compile, one run per input.
 *  A compile error comes back as the output of every run, so callers treat it like a failed run. */
export async function runCpp(code: string, inputs: string[] = ['']): Promise<CppRun[]> {
  const fail = (out: string) => inputs.map(() => ({ ok: false, out }));
  try {
    const { CF } = await import('../config'); // lazy: config touches window, and the widgets are also loaded by Node tests
    const r = await fetch(`${CF.url}/functions/v1/cf-cpp`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', apikey: CF.key }, body: JSON.stringify({ code, inputs }),
    });
    const d = await r.json().catch(() => ({}));
    if (d.compileError) return fail('Компиляция қатесі / Ошибка компиляции:\n' + d.compileError);
    if (!r.ok || !Array.isArray(d.runs)) return fail(d.error || `Сервер қатесі (${r.status}). Қайта көр.`);
    return d.runs;
  } catch {
    return fail('Компилятор серверіне қосылу мүмкін болмады. Интернетті тексеріп, қайта көр.');
  }
}
