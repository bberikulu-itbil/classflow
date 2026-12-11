/** Matching photo files to students by the names in their path, e.g. «7a/Абдимажитов Нуржан/5273.jpg» → «Абдимажитов Нуржан Нуртаевич». */
// Kazakh letters fold to their Russian look-alikes: the Drive folder says «Абдіғазы», the roster «Абдигазы»
const FOLD: Record<string, string> = { 'ё': 'е', 'і': 'и', 'ғ': 'г', 'қ': 'к', 'ұ': 'у', 'ү': 'у', 'ң': 'н', 'ө': 'о', 'ә': 'а', 'һ': 'х', 'й': 'и' };
const norm = (s: string) => s.toLowerCase().replace(/[ёіғқұүңөәһй]/g, c => FOLD[c]).replace(/[^\p{L}\s]/gu, ' ').split(/\s+/).filter(Boolean);
const key = (s: string) => norm(s).slice(0, 2).join(' '); // surname + first name

/** A picture by extension, or a file with no extension at all (Drive keeps names like «Аманов Нурасыл» without «.jpg»). */
export const isImage = (path: string) => /\.(jpe?g|png|webp|heic|heif|dng)$/i.test(path) || !/\.[a-z0-9]{2,5}$/i.test(path.split('/').pop() || '');

/** Edit distance, for typos between the folder name and the roster («Сапарғали» / «Саларгали»). */
function dist(a: string, b: string) {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}

/** For each student id: the best photo path (the one nearest to the folder or file that carries the name), or nothing. */
export function matchPhotos(paths: string[], students: { id: string; full_name: string }[]): Map<string, string> {
  const byKey = new Map(students.map(s => [key(s.full_name), s.id]));
  const keys = [...byKey.keys()];
  // exact name first; else the one roster name within 2 typos (only if no other name is as close)
  const find = (seg: string) => {
    const k = key(seg);
    if (byKey.has(k)) return byKey.get(k);
    if (k.split(' ').length < 2) return undefined;
    const near = keys.map(x => [x, dist(x, k)] as const).filter(([, d]) => d <= 2).sort((x, y) => x[1] - y[1]);
    return near.length && (near.length === 1 || near[0][1] < near[1][1]) ? byKey.get(near[0][0]) : undefined;
  };
  const best = new Map<string, { path: string; depth: number }>();
  for (const path of paths.filter(isImage)) {
    const segs = path.split('/');
    // the deepest segment that names a student: a folder per student, or the file named after them
    for (let i = segs.length - 1; i >= 0; i--) {
      const id = find(i === segs.length - 1 ? segs[i].replace(/\.[a-z0-9]{2,5}$/i, '') : segs[i]);
      if (!id) continue;
      const depth = segs.length - 1 - i; // 0 = the file itself, 1 = directly in the student's folder, 2+ = in a subfolder
      const cur = best.get(id);
      if (!cur || depth < cur.depth) best.set(id, { path, depth });
      break;
    }
  }
  return new Map([...best].map(([id, v]) => [id, v.path]));
}
