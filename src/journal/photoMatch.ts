/** Matching photo files to students by the names in their path, e.g. «7a/Абдимажитов Нуржан/5273.jpg» → «Абдимажитов Нуржан Нуртаевич». */
const norm = (s: string) => s.toLowerCase().replace(/ё/g, 'е').replace(/[^\p{L}\s]/gu, ' ').split(/\s+/).filter(Boolean);
const key = (s: string) => norm(s).slice(0, 2).join(' '); // surname + first name

export const isImage = (path: string) => /\.(jpe?g|png|webp|heic|heif)$/i.test(path);

/** For each student id: the best photo path (the one nearest to the folder or file that carries the name), or nothing. */
export function matchPhotos(paths: string[], students: { id: string; full_name: string }[]): Map<string, string> {
  const byKey = new Map(students.map(s => [key(s.full_name), s.id]));
  const best = new Map<string, { path: string; depth: number }>();
  for (const path of paths.filter(isImage)) {
    const segs = path.split('/');
    // the deepest segment that names a student: a folder per student, or the file named after them
    for (let i = segs.length - 1; i >= 0; i--) {
      const id = byKey.get(key(i === segs.length - 1 ? segs[i].replace(/\.[^.]+$/, '') : segs[i]));
      if (!id) continue;
      const depth = segs.length - 1 - i; // 0 = the file itself, 1 = directly in the student's folder, 2+ = in a subfolder
      const cur = best.get(id);
      if (!cur || depth < cur.depth) best.set(id, { path, depth });
      break;
    }
  }
  return new Map([...best].map(([id, v]) => [id, v.path]));
}
