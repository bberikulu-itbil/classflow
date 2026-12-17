// The engines a «parts» task is scored with in the browser: SQLite (sql.js) and Python (Pyodide in a worker).
import initSqlJs, { type SqlJsStatic } from 'sql.js';
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url';
import { runPy } from '../utils/pyodide';
import type { Engines } from './parts';
import type { Row } from '../sql/canon';

let engine: Promise<SqlJsStatic> | undefined;
const load = () => (engine ??= initSqlJs({ locateFile: () => wasmUrl }));

export const browserEngines: Engines = {
  sql: async (setup, query) => {
    const SQL = await load(), db = new SQL.Database();
    try { if (setup) db.run(setup); const res = db.exec(query); const last = res[res.length - 1]; return last ? (last.values as Row[]) : []; }
    catch { return null; } finally { db.close(); }
  },
  py: async code => (await runPy(code)).out,
};
