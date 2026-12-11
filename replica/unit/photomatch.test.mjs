import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';

const out = await build({ entryPoints: ['src/journal/photoMatch.ts'], bundle: true, write: false, format: 'esm', platform: 'node' });
const { matchPhotos } = await import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64'));

test('photos match students by folder or file name, nearest file wins', () => {
  const st = [{ id: 'a', full_name: 'Абдимажитов Нуржан Нуртаевич' }, { id: 'b', full_name: 'Тұрғынбай Айсұлтан Нұржанұлы' }, { id: 'c', full_name: 'Оразалы Ильяс' }, { id: 'd', full_name: 'Жоқ Оқушы' }];
  const m = matchPhotos([
    '7a/Абдимажитов Нуржан/16 personalities /test.png',
    '7a/Абдимажитов Нуржан/5273_121.jpg',
    '7a/Тұрғынбай Айсұлтан /x.JPG',          // trailing space in the folder name
    '7a/Тұрғынбай Айсұлтан /notes.pdf',      // not a picture
    'Оразалы Ильяс.jpeg',                     // a loose file named after the student
    '7a/Бөтен Адам/y.jpg',
  ], st);
  assert.equal(m.get('a'), '7a/Абдимажитов Нуржан/5273_121.jpg');
  assert.equal(m.get('b'), '7a/Тұрғынбай Айсұлтан /x.JPG');
  assert.equal(m.get('c'), 'Оразалы Ильяс.jpeg');
  assert.equal(m.has('d'), false);
  assert.equal(m.size, 3);
});

test('Kazakh spellings, typos and files without an extension still match (Drive 7c folder)', () => {
  const st = [{ id: 'a', full_name: 'Абдигазы Ансар Арланулы' }, { id: 'b', full_name: 'Саларгали Омар Аскарулы' }, { id: 'c', full_name: 'Курмангали Ахмед Әділетулы' },
    { id: 'd', full_name: 'Аманов Нурасыл Торебекович' }, { id: 'e', full_name: 'Кукаев Нурахмет Аканович' }, { id: 'f', full_name: 'Жабыкбай Ернат Аскарбекулы' }];
  const m = matchPhotos(['7c/Абдіғазы Ансар.jpg', '7c/Сапарғали Омар', '7c/Құрманғали Ахмед', '7c/Аманов Нурасыл', '7c/Кукаев Нұрахмет', '7c/Жабықбай Ернат', '7c/notes.txt'], st);
  assert.deepEqual([...m.keys()].sort(), ['a', 'b', 'c', 'd', 'e', 'f']);
  assert.equal(m.get('d'), '7c/Аманов Нурасыл');
});

test('a typo match is refused when two students are equally close', () => {
  const m = matchPhotos(['Сериков Али.jpg'], [{ id: 'a', full_name: 'Серикова Али' }, { id: 'b', full_name: 'Сериков Алим' }]);
  assert.equal(m.size, 0);
});
