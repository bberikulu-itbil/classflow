# Tasks > Interactives catalog + Brain Rain (sample game, editor checks, host flow, scoring rules, results and league), demo mode, no network.
# Run: DIST=dist TOOLS=<dir with tw.css and node_modules/axe-core> python3 brainrain.py
import json, os, sys, threading, http.server, socketserver
from playwright.sync_api import sync_playwright
DIST=os.environ.get('DIST','dist')
T=os.environ.get('TOOLS','/var/tmp/tools'); CSS=open(T+'/tw.css').read(); AXE=open(T+'/node_modules/axe-core/axe.min.js').read()
SHOTS=os.environ.get('SHOTS','')
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=DIST,**k)
    def log_message(s,*a): pass
socketserver.TCPServer.allow_reuse_address=True
srv=socketserver.TCPServer(('127.0.0.1',5207),H); threading.Thread(target=srv.serve_forever,daemon=True).start()
B='http://127.0.0.1:5207/'; errors=[]; results=[]
def ok(n,c,x=''): results.append((n,bool(c),x)); print(('PASS' if c else 'FAIL'),n,x)
def route(r):
    u=r.request.url
    if 'cdn.tailwindcss.com' in u: r.fulfill(content_type='application/javascript',body="window.tailwind={};var s=document.createElement('style');s.textContent="+json.dumps(CSS)+";document.head.appendChild(s);")
    elif u.startswith(B): r.continue_()
    else: r.abort()
def axe(pg,name):
    pg.evaluate(AXE)
    res=pg.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa']}).then(r=>r.violations.map(v=>v.id+':'+v.nodes.length+':'+(v.nodes[0].html||'').slice(0,90)))")
    ok('axe '+name, not res, str(res))
def shot(pg,name):
    if SHOTS: pg.screenshot(path=f'{SHOTS}/{name}.png')
def nxt(pg,n=1):
    for _ in range(n): pg.click('button:has-text("Келесі")')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None)
    def page(vp=(1440,900)):
        c=b.new_context(viewport={'width':vp[0],'height':vp[1]}); c.route('**/*',route); pg=c.new_page()
        pg.on('console',lambda m: errors.append(m.text) if m.type=='error' else None); pg.on('pageerror',lambda e: errors.append(str(e))); return pg
    pg=page(); pg.goto(B+'?demo=teacher#tasks/interactives'); pg.wait_for_selector('a[href="#tasks/brainrain"]')
    tabs=[t.strip() for t in pg.locator('nav[aria-label="Тапсырмалар бөлімдері"] a').all_inner_texts()]
    ok('C1 Tasks has an Interactives tab, current; games have no tab of their own', 'Интерактивтер' in tabs and 'Jeopardy' not in tabs and pg.locator('nav[aria-label="Тапсырмалар бөлімдері"] a[aria-current=page]').inner_text().strip()=='Интерактивтер', str(tabs))
    ok('C1 catalog lists Jeopardy and Brain Rain', pg.locator('a[href="#tasks/jeopardy"]').count()==1 and pg.locator('a[href="#tasks/brainrain"]').count()==1)
    shot(pg,'1-catalog'); axe(pg,'catalog')
    pg.click('a[href="#tasks/brainrain"]'); pg.wait_for_selector('h2:has-text("Brain Rain")')
    ok('C2 Interactives tab stays current inside Brain Rain', pg.locator('nav[aria-label="Тапсырмалар бөлімдері"] a[aria-current=page]').inner_text().strip()=='Интерактивтер')
    ok('C2 empty state', pg.locator('text=Әзірге ойын жоқ').count()==1)
    # editor validation
    pg.click('button:has-text("Жаңа ойын")'); pg.wait_for_selector('h2:has-text("Brain Rain құрастыру")')
    ok('E1 6 rounds, 25 questions', pg.locator('details').count()==6 and pg.locator('textarea[aria-label$=": сұрақ"]').count()==25)
    pg.click('button:text-is("Сақтау")'); ok('E1 asks for a title', pg.locator('[role=alert]:has-text("атау беріңіз")').count()==1)
    pg.fill('label:text-is("Ойын атауы") >> xpath=..//input','X'); pg.click('button:text-is("Сақтау")')
    ok('E1 names the first empty question', pg.locator('[role=alert]:has-text("1-раунд (WARM-UP), 1-сұрақ")').count()==1)
    axe(pg,'editor'); pg.click('button:text-is("Болдырмау")')
    # sample
    pg.click('button:has-text("Үлгі ойынды қосу")'); pg.wait_for_selector('text=Brain Rain 2 (үлгі)')
    ok('S1 sample game: 6 rounds, 25 questions', pg.locator('text=6 раунд · 25 сұрақ').count()==1)
    shot(pg,'2-list')
    pg.click('button:has-text("Ойнау")'); pg.wait_for_selector('h2:has-text("командалар")')
    pg.fill('textarea','7А\n8Б\n10А\n9В'); pg.click('button:has-text("Ойынды бастау")'); pg.wait_for_selector('h3:text-is("WARM-UP")')
    shot(pg,'3-intro'); axe(pg,'round intro')
    nxt(pg); ok('H1 first question with a timer', pg.locator('text=Оның атын атағанда').count()==1 and pg.locator('[role=timer]').inner_text()=='1:00')
    pg.click('button:has-text("Таймер")'); pg.wait_for_timeout(2200); ok('H1 timer counts down', pg.locator('[role=timer]').inner_text() in ('0:58','0:57'), pg.locator('[role=timer]').inner_text())
    shot(pg,'4-question')
    nxt(pg,4); ok('H2 repeat step lists the 4 questions, 10 s for the forms', pg.locator('ol li').count()==4 and pg.locator('[role=timer]').inner_text()=='0:10')
    nxt(pg); pg.click('button:has-text("Жауапты көрсету")'); ok('H3 answer shown', pg.locator('text=Тыныштық').count()==1)
    nxt(pg,4); ok('H4 score table: 4 teams x 4 toggles', pg.locator('button[aria-pressed]').count()==16)
    pg.click('button[aria-label="7А, 1-сұрақ: дұрыс"]'); pg.click('button[aria-label="7А, 2-сұрақ: дұрыс"]'); pg.click('button[aria-label="8Б, 1-сұрақ: дұрыс"]')
    ok('H4 round total adds up', pg.locator('tbody tr').nth(0).locator('td').last.inner_text()=='2')
    shot(pg,'5-score'); axe(pg,'score table')
    pg.keyboard.press('ArrowRight'); ok('H5 arrow key goes on (round 2 intro)', pg.locator('h3:text-is("GDE LOGIKA?")').count()==1)
    nxt(pg); ok('H5 rebus picture', pg.locator('img[alt="Сұрақ суреті"]').count()==1 and pg.locator('[role=timer]').inner_text()=='0:30')
    # reload keeps the game
    pg.reload(); pg.wait_for_selector('text=Аяқталмаған ойын бар'); pg.click('button:has-text("Жалғастыру")'); pg.wait_for_selector('text=1-сұрақ')
    ok('H6 reload: the game goes on from the same step', pg.locator('img[alt="Сұрақ суреті"]').count()==1)
    nxt(pg,4+1+4+1)  # to the standings after round 2
    ok('H7 break with standings after round 2', pg.locator('text=Үзіліс').count()==1 and pg.locator('tbody tr').count()==4)
    shot(pg,'6-standings')
    nxt(pg); nxt(pg,1+4+1+4)  # round 3 (trio) to its score
    pg.select_option('select[aria-label="10А, 1-сұрақ"]','0.75'); pg.select_option('select[aria-label="10А, 2-сұрақ"]','0.5')
    ok('H8 trio: 0,75 + 0,5 = 1,25', pg.locator('tbody tr').nth(2).locator('td').last.inner_text()=='1,25')
    nxt(pg); nxt(pg,1+5+1)  # round 4 (sniper) to the answers
    pg.click('button:has-text("Жауапты көрсету")'); ok('H9 sniper answer marks the right option', pg.locator('li.border-success:has-text("7")').count()==1)
    nxt(pg,5)
    for t,v in (('7А','600'),('8Б','630'),('10А','700'),('9В','1000')): pg.fill(f'input[aria-label="{t}, 5-сұрақ: команданың саны"]',v)
    rows=[pg.locator('tbody tr').nth(i).locator('td').last.inner_text() for i in range(4)]
    ok('H9 closest number: 2 to the nearest, 1 to the next three', rows==['1','2','1','1'], str(rows))
    nxt(pg); ok('H10 break after round 4', pg.locator('text=Үзіліс').count()==1)
    nxt(pg); nxt(pg,1+4+1+4); nxt(pg)  # round 5 shuffle, then round 6 intro
    nxt(pg,1+4+1+4)
    pg.select_option('select[aria-label="9В, 1-сұрақ"]','2'); pg.select_option('select[aria-label="9В, 2-сұрақ"]','-2'); pg.select_option('select[aria-label="9В, 3-сұрақ"]','1')
    ok('H11 go hard: +2 −2 +1 = 1', pg.locator('tbody tr').nth(3).locator('td').last.inner_text()=='1')
    nxt(pg); pg.wait_for_selector('text=Нәтиже тарих пен рейтингке сақталды')
    ok('H12 final with winner and saved result', pg.locator('text=Ойын аяқталды').count()==1 and pg.locator('text=Жеңімпаз: 7А').count()==1 and pg.locator('text=Нәтиже тарих пен рейтингке сақталды').count()==1, pg.locator('[role=status]').all_inner_texts().__str__())
    shot(pg,'7-final'); axe(pg,'final')
    pg.click('button:has-text("Аяқтау")'); pg.wait_for_selector('text=Командалар рейтингі')
    ok('L1 league lists the teams with a rank, no paused game left', pg.locator('table tbody tr').count()==4 and pg.locator('td:text-is("Оқушы")').count()==4 and pg.locator('text=Аяқталмаған ойын бар').count()==0)
    shot(pg,'8-league')
    # phone
    m=page((390,844)); m.goto(B+'?demo=teacher#tasks/brainrain'); m.wait_for_selector('h2:has-text("Brain Rain")')
    m.click('button:has-text("Үлгі ойынды қосу")'); m.wait_for_selector('text=Brain Rain 2 (үлгі)')
    ok('P1 390px list: no sideways scroll', m.evaluate('document.documentElement.scrollWidth')<=390)
    m.click('button:has-text("Ойнау")'); m.click('button:has-text("Ойынды бастау")'); m.wait_for_selector('h3:text-is("WARM-UP")'); nxt(m)
    ok('P1 390px question: no sideways scroll', m.evaluate('document.documentElement.scrollWidth')<=390, str(m.evaluate('document.documentElement.scrollWidth')))
    b.close()
real=[e for e in errors if 'Failed to load resource' not in e and 'ERR_FAILED' not in e]
ok('no console errors',not real,str(real[:3]))
print(sum(1 for r in results if r[1]),'/',len(results),'passed'); sys.exit(0 if all(r[1] for r in results) else 1)
