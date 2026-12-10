# Board screenshots of lesson slides (simulations are stepped). Usage: DIST=dist TW_CSS=/path/tw.css python3 replica/tools/shots.py <slides.json> <outdir> [indexes]
# tw.css: the site loads Tailwind from a CDN that tests cannot reach; build one with npx tailwindcss@3 over src/ (see the handoff doc).
import json, os, sys, threading, http.server, socketserver, base64
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
import os; DIST=os.path.abspath(os.environ.get('DIST','dist')); CSS=open(os.environ.get('TW_CSS','/var/tmp/tools/tw.css')).read()
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=DIST,**k)
    def log_message(s,*a): pass
socketserver.TCPServer.allow_reuse_address=True
srv=socketserver.TCPServer(('127.0.0.1',5240),H); threading.Thread(target=srv.serve_forever,daemon=True).start()
B='http://127.0.0.1:5240/'
SL=json.load(open(sys.argv[1])); OUT=sys.argv[2]; os.makedirs(OUT,exist_ok=True)
IDX=[int(x) for x in sys.argv[3].split(',')] if len(sys.argv)>3 else range(len(SL))
def jwt(sub):
    e=lambda o: base64.urlsafe_b64encode(json.dumps(o).encode()).decode().rstrip('=')
    return e({'alg':'HS256','typ':'JWT'})+'.'+e({'sub':sub,'role':'authenticated','aud':'authenticated','exp':4102444800})+'.x'
SESSION=json.dumps({'access_token':jwt('t-1'),'token_type':'bearer','expires_in':3600,'expires_at':4102444800,'refresh_token':'r','user':{'id':'t-1','aud':'authenticated','email':'u@x.kz','app_metadata':{},'user_metadata':{},'created_at':'2020-01-01T00:00:00Z'}})
ME={'id':'t-1','full_name':'Мұғалім','role':'teacher','school_id':'sc','class_id':None}
S={'sess':{'id':'s-1','title':'C++','class_id':'c','join_code':'1','current_slide':0,'slide_count':len(SL),'status':'live','active_task_id':None}}
errors=[]
def stub(r):
    q=r.request; u=urlparse(q.url); name=u.path.split('/')[-1]
    h={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'}
    out=lambda d: r.fulfill(status=200,content_type='application/json',headers=h,body=json.dumps(d))
    if q.method=='OPTIONS': return r.fulfill(status=204,headers=h)
    one='pgrst.object' in (q.headers.get('accept') or '')
    if name=='cf-cpp': return out({'ok':True,'runs':[{'ok':True,'out':'Hello, World!'}]})
    if '/rpc/' in u.path:
        if name=='cf_goto': S['sess']['current_slide']=json.loads(q.post_data or '{}')['p_index']; return out(None)
        if name=='cf_slide': return out({'slide':SL[S['sess']['current_slide']]})
        return out(None)
    if name=='profiles': return out(ME)
    if name=='cf_session_private': return out({'slides':SL} if one else [{'slides':SL}])
    if name=='cf_sessions': return out(S['sess'] if one else [S['sess']])
    return out(None if one else [])
def route(r):
    u=r.request.url
    if 'cdn.tailwindcss.com' in u: r.fulfill(content_type='application/javascript',body="window.tailwind={};var s=document.createElement('style');s.textContent="+json.dumps(CSS)+";document.head.appendChild(s);")
    elif u.startswith(B): r.continue_()
    elif 'supabase.co' in u and 'realtime' not in u: stub(r)
    else: r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':1440,'height':900}); c.route('**/*',route)
    c.add_init_script("try{localStorage.setItem('sb-tsaqxuutacgbeaaqzivv-auth-token',%s)}catch(e){}"%json.dumps(SESSION))
    pg=c.new_page(); pg.on('pageerror',lambda e: errors.append(str(e)))
    pg.goto(B+'#board/s-1'); pg.wait_for_timeout(1500)
    for i in range(len(SL)):
        if i:
            for _ in range(4):
                nx=pg.get_by_role('button',name='Алға')
                if nx.count(): nx.last.click(); break
                pg.get_by_role('button',name='Көрсету').last.click(); pg.wait_for_timeout(300)
            pg.wait_for_timeout(700)
        if i not in IDX: continue
        w=SL[i].get('widget',{}).get('kind')
        if w=='chart' and os.environ.get('KIND'): pg.get_by_role('button',name=os.environ['KIND']).first.click(); pg.wait_for_timeout(200)
        if w in ('judge','cppbuild','intdiv','chart','pivot','iffn','pct'):
            for _ in range(6):
                btn=pg.locator('button[aria-label="Келесі қадам"]')
                if btn.count() and btn.first.is_enabled(): btn.first.click(); pg.wait_for_timeout(150)
        if w=='cpp': pg.get_by_role('button',name="Іске қосу").first.click(); pg.wait_for_timeout(500)
        pg.screenshot(path=f'{OUT}/s{i:02d}.png',full_page=True)
    b.close()
print('errors:',errors[:5])
