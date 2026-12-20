// Self-check of look.ts: npx tsx src/exam/look.check.ts
import { isMatching, levelOf, parseTable, shortName, splitRecall } from './look';

same(splitRecall('Еске сал. A = 1.\nМысал: x.\n\nЖауап беріңіз.'), { recall: 'A = 1.\nМысал: x.', text: 'Жауап беріңіз.' });
same(splitRecall('Жай сұрақ'), { recall: '', text: 'Жай сұрақ' });
same(levelOf('=SUM(B2:B5) (оңай)'), { text: '=SUM(B2:B5)', level: 'e', word: 'оңай' });
same(levelOf('f(x) (2)'), { text: 'f(x) (2)' });
same(shortName('4-тапсырма. Практикалық тапсырма'), 'Практикалық');
same(shortName('1-тапсырма. Тест'), 'Тест');

const shop = parseTable(['D2   fx  =B2*C2', '', '   | A      | B    | C', '---+--------+------+---', ' 1 | Тауар  | Баға |', ' 2 | Дәптер | 150  |'].join('\n'))!;
same(shop.bar, { cell: 'D2', formula: '=B2*C2' });
same(shop.sheet, true);
same(shop.head, ['', 'A', 'B', 'C']);
same(shop.rows[1], ['2', 'Дәптер', '150', '']);
const books = parseTable('id | title\n---+---\n1  | Абай жолы')!;
same(books.sheet, false);
same(books.rows, [['1', 'Абай жолы']]);
same(parseTable('print(1)\nx = 2'), null);

const ch = (o: string[]) => ({ kind: 'choice' as const, text: 'q', points: 1, options: o });
same(isMatching({ prompt: '', ws: 'none', parts: [ch(['1', '2']), ch(['1', '2'])] }), true);
same(isMatching({ prompt: '', ws: 'none', parts: [ch(['1', '2']), ch(['3', '4'])] }), false);
console.log('look.ts: ok');

function same(a: unknown, b: unknown) { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${JSON.stringify(a)} ≠ ${JSON.stringify(b)}`); }
