from PIL import Image
import subprocess,sys,os
os.makedirs('/tmp/show',exist_ok=True)
N={'a':('A','Dark, lighter values','Same purple and yellow as the live preview, every dark shade raised',['#2A1B3F','#372552','#711D96','#FFB800','#F1E6FA']),
'b':('B','Dark, less contrast','One soft purple family, so sections change gently as you scroll',['#392A52','#41305D','#54367A','#FFC640','#E2D6EE']),
'c':('C','Light, high contrast','White pages, strong Avail purple and yellow buttons',['#FFFFFF','#F1E4FA','#69008C','#FFB800','#1B0726']),
'd':('D','Light, less contrast','Soft lavender throughout, with muted purple and warm yellow',['#F3ECF8','#E0D0EC','#7F4A9C','#F6C45A','#3A2550']),
'e':('E','Avail brand colours','Logo purple and grey, brand navy, with the magenta and orange from your social posts',['#FFFFFF','#69008C','#111C55','#C2188B','#FF9F1C'])}
Y=dict(serv=(915,2060),dest=(2140,3010),story=(3120,4000),steps=(4071,4927),news=(4990,5830),tools=(6650,7510),contact=(7560,8390))
for t,(L,n,s,sw) in N.items():
    im=Image.open(f'/tmp/th1/{t}-home-1440.png').convert('RGB'); im.crop((0,0,1440,900)).save(f'/tmp/show/{t}-hero.png')
    for k,(a,b) in Y.items(): im.crop((0,a,1440,b)).save(f'/tmp/show/{t}-{k}.png')
    m=Image.open(f'/tmp/th1/{t}-home-390.png').convert('RGB'); m.crop((0,0,390,820)).save(f'/tmp/show/{t}-m.png')
    lt=t in 'cde'; bg='#E4DCEB' if lt else '#CBBFD6'; fg='#1B0726'; sub='#54435f'
    if t=='e': bg='#DDDFEA'
    W=lambda k,x,y,w,h:f'<div class="w" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px"><div class="b"><i></i><i></i><i></i></div><img src="{t}-{k}.png"></div>'
    C=lambda k,x,y,w,h:f'<div class="c" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px"><img src="{t}-{k}.png"></div>'
    sws=''.join(f'<span><i style="background:{c}"></i>{c}</span>' for c in sw)
    H=f'''<meta charset=utf-8><style>@font-face{{font-family:R;src:url(file:///home/claude/avail/node_modules/@fontsource-variable/red-hat-display/files/red-hat-display-latin-wght-normal.woff2);font-weight:300 900}}
body{{margin:0;width:2400px;height:1660px;background:{bg};color:{fg};font-family:R,sans-serif;position:relative;overflow:hidden}}h1{{position:absolute;left:80px;top:44px;margin:0;font:850 62px R;letter-spacing:-.02em}}p{{position:absolute;left:80px;top:126px;margin:0;font:550 27px R;color:{sub}}}
.s{{position:absolute;right:80px;top:52px;display:flex;gap:26px;font:650 19px R;color:{sub}}}.s span{{display:grid;gap:8px;justify-items:center}}.s i{{width:84px;height:66px;border-radius:14px;box-shadow:0 0 0 2px #88888855}}
.w,.c,.ph{{position:absolute;overflow:hidden;border-radius:20px;box-shadow:0 40px 80px -30px #0009,0 0 0 1.5px #88888840}}.b{{height:38px;background:{'#fff' if lt else '#241a30'};display:flex;gap:9px;align-items:center;padding-left:18px}}.b i{{width:13px;height:13px;border-radius:9px;background:#9a8aa8}}img{{display:block;width:100%}}
.ph{{border-radius:52px;border:12px solid #0b0710;background:#0b0710}}.ph img{{border-radius:40px}}</style>
<h1>{L}. {n}</h1><p>{s}</p><div class=s>{sws}</div>
{W('hero',80,200,1440,938)}{C('serv',1600,200,720,452)}{C('story',1600,686,720,440)}{C('news',80,1174,570,330)}{C('steps',680,1174,554,329)}{C('tools',1600,1174,720,434)}
<div class="ph" style="left:1266px;top:896px;width:322px;height:677px"><img src="{t}-m.png"></div>'''
    open(f'/tmp/show/{t}.html','w').write(H)
    subprocess.run(['google-chrome','--headless','--no-sandbox','--allow-file-access-from-files','--hide-scrollbars','--window-size=2400,1660',f'--screenshot=/tmp/show/{t}.png',f'/tmp/show/{t}.html'],capture_output=True)
    Image.open(f'/tmp/show/{t}.png').convert('RGB').save(f'/tmp/show/{L} {n.replace(",","")}.jpg',quality=92)
W=Image.new('RGB',(1640,1700),'gray')
for i,t in enumerate('abcde'): W.paste(Image.open(f'/tmp/show/{t}.png').convert('RGB').resize((810,560)),(i%2*820,i//2*566))
W.save('/tmp/show/sheet.png')
