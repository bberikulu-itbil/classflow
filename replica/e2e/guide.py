# The user guide (claude.ai doc «ClassFlow: жоба туралы және пайдаланушы нұсқаулығы») checked against the live UI:
# every button and section the guide names must be on screen. Teacher remote and board run on the fake Supabase of remote.py;
# menus, courses and the student side run in ?demo= mode. Run: DIST=dist python3 replica/e2e/guide.py
import os, re
src = open(os.path.join(os.path.dirname(__file__), 'remote.py')).read()
exec(src[:src.index('with sync_playwright() as p:')])  # the fake server, stub, route, SESSION, ok(), errors

NAMES = "Array.from(document.querySelectorAll('button,a,[role=tab],summary,h1,h2,h3,label')).map(e=>((e.getAttribute('aria-label')||'')+' '+e.innerText).replace(/\\s+/g,' ').trim())"
def has(pg, want):
    names = pg.evaluate(NAMES) + [pg.evaluate('document.body.innerText')]; miss = [w for w in want if not any(w.lower() in n.lower() for n in names)]
    return miss
def check(code, what, pg, want):
    miss = has(pg, want); ok(f'{code} {what}', not miss, 'жоқ: ' + ', '.join(miss) if miss else '')

with sync_playwright() as p:
    b = p.chromium.launch()
    def page(vp=(1440, 900)):
        c = b.new_context(viewport={'width': vp[0], 'height': vp[1]}); c.route('**/*', route)
        c.add_init_script("try{localStorage.setItem('sb-tsaqxuutacgbeaaqzivv-auth-token',%s)}catch(e){}" % json.dumps(SESSION))
        pg = c.new_page(); pg.on('pageerror', lambda e: errors.append(str(e))); return pg
    def demo(role, hash_, vp=(1440, 900)):
        c = b.new_context(viewport={'width': vp[0], 'height': vp[1]})
        c.route('**/*', lambda r: r.fulfill(content_type='application/javascript', body="window.tailwind={};var s=document.createElement('style');s.textContent=" + json.dumps(CSS) + ";document.head.appendChild(s);") if 'cdn.tailwindcss.com' in r.request.url else (r.continue_() if r.request.url.startswith(B) else r.abort()))
        pg = c.new_page(); pg.on('pageerror', lambda e: errors.append(str(e))); pg.goto(B + f'?demo={role}#' + hash_); pg.wait_for_timeout(1800); return pg

    # --- Пульт (guide: «Пульт» table, «Сабақ ережелері») ---
    S.clear(); S.update(fresh()); A = page(); A.goto(URL); A.wait_for_selector('text=Цикл дегеніміз не?'); A.wait_for_timeout(500)
    check('G1', 'пульт батырмалары', A, ['Артқа', 'Келесі', 'Ережелер', 'Тақта', 'Аяқтау', 'Оқушы көзімен', 'Жауаптар', 'Ұпай'])
    A.locator('[role=tab]:has-text("Ережелер")').first.click(); A.wait_for_timeout(400)
    check('G2', '9 ереже', A, ['Сұрақ қою', 'Қол көтеру', 'Өз бетімен өту', 'Алға өту', 'Өткенді қарау', 'Авто-тапсырма', 'Жұппен жұмыс', 'Шығуды бақылау', 'Тілді ауыстыру'])
    n0 = len(calls('cf_goto')); seen = []
    A.once('dialog', lambda d: (seen.append(d.message), d.accept()))
    A.get_by_role('button', name=re.compile('^Келесі')).first.click(); A.wait_for_timeout(800)
    ok('G3a ашық тапсырмада әлі жібермегендер туралы растау сұрайды', bool(seen) and 'тапсырмаған' in seen[0], seen[0][:80] if seen else '')
    ok('G3 «Келесі» слайдты ауыстырады (cf_goto)', len(calls('cf_goto')) > n0, str(calls('cf_goto')[-1:]))
    A.get_by_role('button', name=re.compile('^Аяқтау')).first.click(); A.wait_for_timeout(300)
    ok('G4 «Аяқтау» растау сұрайды', A.get_by_text('Иә, аяқтау').count() > 0)
    A.get_by_role('button', name='Иә, аяқтау').click(); A.wait_for_timeout(800)
    ok('G5 «Иә, аяқтау» сабақты жабады (cf_end_session)', len(calls('cf_end_session')) == 1)

    # --- Тақта (guide: «Тақта») ---
    S.clear(); S.update(fresh()); T = page(); T.goto(B + '#board/' + SID); T.wait_for_timeout(2500)
    check('G6', 'тақта батырмалары', T, ['Қосымшалар', 'Артқа', 'Алға', 'Жасыру'])
    T.get_by_role('button', name=re.compile('Қосымшалар')).first.click(); T.wait_for_timeout(400)
    check('G7', 'Қосымшалар ішінде', T, ['Сызу', 'Бөлісу', 'Таймер', 'Сан жүйесі'])

    # --- Мұғалім мәзірі және курстар (demo) ---
    M = demo('teacher', 'lessons/courses')
    check('G8', 'мұғалім мәзірі', M, ['Басты бет', 'Сабақтар', 'Тапсырмалар', 'Сайыстар', 'Кабинет', 'Журнал', 'Сөздігім'])
    check('G9', 'Сабақтар бөлімінің табтары', M, ['Курстар', 'Модульдер', 'Сабақ кестесі', 'КТП'])
    check('G10', 'курс қосу', M, ['Курс қосу', 'Менің курстарым', 'Ортақ', 'Архив'])
    M.get_by_text('Курсты ашу').first.click(); M.wait_for_timeout(1800); M.screenshot(path='/tmp/g_course.png', full_page=True)
    check('G11', 'курс беті', M, ['Модуль қосу', 'Мәліметтерді өзгерту', 'Дәрістер', 'Сабақ журналы', 'КТП'])
    M.get_by_text('Алгоритмдер').first.click(); M.wait_for_timeout(800)
    check('G12', 'ашылған модуль', M, ['Дәріс жасау', 'Емтихан / БЖБ қосу', 'Циклдер: бастау', 'Циклдер: өңдеу', 'Циклдер: тағы әрекеттер'])
    M.goto(B + '?demo=teacher#journal/grid'); M.wait_for_timeout(1500)
    check('G13', 'журнал табтары', M, ['Сабақ журналы', 'Сынып журналы', 'Сыныптар'])
    M.goto(B + '?demo=teacher#lessons/schedule'); M.wait_for_timeout(1500)
    ok('G14 КТП беті ашылады', 'КТП' in M.evaluate('document.body.innerText'))
    M.goto(B + '?demo=teacher#assign'); M.wait_for_timeout(1500)
    check('G15', 'үй тапсырмасы', M, ['Үй тапсырмасын беру', 'Сабақтағы код слайдын таңда', 'Берілген тапсырмалар'])
    M.goto(B + '?demo=teacher#tasks/jeopardy'); M.wait_for_timeout(1500)
    ok('G16 Jeopardy ашылады', 'Jeopardy' in M.evaluate('document.body.innerText'))
    M.goto(B + '?demo=teacher#rooms/list'); M.wait_for_timeout(1500)
    check('G17', 'кабинет табтары', M, ['Кабинеттер мен жабдық', 'Брондау', 'Сатып алу тізімі'])
    M.goto(B + '?demo=teacher#vocab/base'); M.wait_for_timeout(1500)
    check('G18', 'сөздік табтары', M, ['Терминдер базасы', 'Тақырыпқа байлау', 'Сөздік тесті', 'Тарату'])

    # --- Оқушы (demo) ---
    St = demo('student', '')
    check('G19', 'оқушы мәзірі', St, ['Басты бет', 'Тапсырмалар', 'Курстарым', 'Сайыстар', 'Бағаларым', 'Сөздігім'])
    St.goto(B + '?demo=student#vocab/mine'); St.wait_for_timeout(1500)
    check('G20', 'оқушы сөздігі', St, ['Терминдерім', 'Карточкалар', 'Өзін-өзі тексеру'])

    ok('G21 бет қатесіз (pageerror)', not errors, str(errors[:3]))
    b.close()
fails = [r for r in results if not r[1]]
print(f'\n{len(results) - len(fails)} / {len(results)} PASS')
sys.exit(1 if fails else 0)
