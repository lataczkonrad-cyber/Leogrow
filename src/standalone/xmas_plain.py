"""Christmas standalone lessons: no branding, no lemur pictures, and a Christmas colour theme.
Called from build_standalone.py when XMAS_THEME is set (see xmas_build.sh)."""
import re

# dark = page background / main text, mid = second background colour, acc = buttons & highlights,
# light = lighter accent, deep = accent shadow, pale = pale boxes, cream = lesson card, dec = second decoration colour
THEMES = {
    'classic': dict(name='Classic red & green', dark='#0b3324', mid='#12583c', end='#0a4a31', acc='#ff5d6c', light='#ff9ca5', deep='#b8202f',
                    pale='#ffe7ea', cream='#fffaf3', dec='#f6c544', text_deep='#8f1522'),
    'icy': dict(name='Icy blue & silver', dark='#0a2342', mid='#16467a', end='#1d5a96', acc='#8fd6ff', light='#c4ecff', deep='#3f8fc4',
                pale='#e8f6ff', cream='#f7fbff', dec='#ffffff', text_deep='#1c5d8c'),
    'ginger': dict(name='Gingerbread & candy', dark='#3a2015', mid='#6b3a22', end='#7d4527', acc='#ffad5c', light='#ffd29e', deep='#c46b1c',
                   pale='#fff0de', cream='#fffaf2', dec='#ff6f91', text_deep='#8a4310'),
    'berry': dict(name='Winter berry & silver', dark='#3d0a22', mid='#6e1740', end='#7d1d4b', acc='#e6c7d6', light='#f6e4ee', deep='#9c5a7a',
                  pale='#fbeef4', cream='#fffafc', dec='#d9e2ec', text_deep='#7a1d48'),
}

JS = r"""
/* ---------- Christmas: no mascot, falling snow ---------- */
(function(){
  try{ renderLemur=function(){return '';}; }catch(e){}
  try{ lemurWave=function(){}; lemurJumpReact=function(){}; }catch(e){}
  const sn=document.createElement('div');sn.id='xmSnow';let h='';
  for(let k=0;k<34;k++){const x=(k*37)%100,s=8+(k*7)%14,d=9+(k*5)%11,dl=-(k*1.7)%14,dx=((k*13)%60)-30;
    h+=`<i style="left:${x}%;font-size:${s}px;animation-duration:${d}s;animation-delay:${dl}s;--dx:${dx}px">${k%3?'•':'❄'}</i>`;}
  sn.innerHTML=h;document.body.prepend(sn);
})();
"""

def _rgb(h):
    h = h.lstrip('#'); return ','.join(str(int(h[i:i + 2], 16)) for i in (0, 2, 4))

def transform(html, theme_key, level, track_label, title):
    t = THEMES[theme_key]
    # ---- 1. every big picture in the app is the lemur (logo, Leo, poses, coins, ages): take them all out
    star = ("data:image/svg+xml;utf8," + re.sub(r'\s+', ' ', """<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'>
      <defs><radialGradient id='g' cx='.4' cy='.35' r='.7'><stop offset='0' stop-color='%23fff7c2'/><stop offset='.6' stop-color='%23ffd23f'/><stop offset='1' stop-color='%23e0a100'/></radialGradient></defs>
      <path d='M32 3l8.6 18.5 20.3 2.4-15 13.9 4 20.1L32 47.8 14.1 57.9l4-20.1-15-13.9 20.3-2.4z' fill='url(%23g)' stroke='%23b87f00' stroke-width='2.5' stroke-linejoin='round'/></svg>"""))
    blank = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
    def strip(m):
        return blank
    html = re.sub(r'(const LEMUR_COIN\s*=\s*")data:image/[a-z+]+;base64,[A-Za-z0-9+/=]+', lambda m: m.group(1) + star, html)
    html = re.sub(r'data:image/(?:webp|png|jpeg);base64,[A-Za-z0-9+/=]{1500,}', strip, html)
    # favicon: a little tree
    tree = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><path d='M32 4 12 30h9L8 46h18v12h12V46h18L43 30h9z' fill='%2321834f'/><circle cx='32' cy='6' r='5' fill='%23ffd23f'/></svg>"
    html = re.sub(r'<link rel="icon"[^>]*>', '', html)
    html = html.replace('</head>', '<link rel="icon" href="%s">\n</head>' % tree, 1)
    html = re.sub(r'<title>[^<]*</title>', '<title>Christmas English — %s (%s)</title>' % (title, level), html, count=1)
    html = re.sub(r'<meta name="description"[^>]*>', '', html)
    html = re.sub(r'<meta property="og:[^>]*>', '', html)
    html = re.sub(r'<meta name="apple-mobile-web-app-title"[^>]*>', '', html)
    html = re.sub(r'<meta name="application-name"[^>]*>', '', html)
    # ---- 2. the brand in the top bar becomes a plain Christmas title
    html = re.sub(r'<div class="brand">.*?</div>\s*</div>\s*(?=<div class="topbar-controls">)',
                  '<div class="brand xm-brand"><span class="xm-logo">🎄</span><div class="xm-title"><b>Christmas English</b><small>%s · %s</small></div></div>\n    ' % (level, track_label),
                  html, count=1, flags=re.S)
    assert 'xm-brand' in html
    # ---- 3. colours: the app's navy & gold become the theme colours
    def remap(r, g, b):
        import colorsys
        h, l, sat = colorsys.rgb_to_hls(r / 255, g / 255, b / 255); h *= 360
        if 212 <= h <= 248 and sat > .35 and l < .36:          # navy family
            return t['dark'] if l < .13 else (t['mid'] if l < .24 else t['end'])
        if 34 <= h <= 52 and sat > .55 and l > .25:             # gold family
            if l > .9: return t['pale']
            if l > .72: return t['light']
            if l > .5: return t['acc']
            return t['deep'] if l > .32 else t['text_deep']
        return None
    def hexsub(m):
        x = m.group(1)
        if len(x) == 3: x = ''.join(c * 2 for c in x)
        n = remap(int(x[0:2], 16), int(x[2:4], 16), int(x[4:6], 16))
        return n if n else m.group(0)
    html = re.sub(r'(?<![&\w])#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-fA-F\w-])', hexsub, html)
    def rgbsub(m):
        n = remap(int(m.group(1)), int(m.group(2)), int(m.group(3)))
        return 'rgba(%s,' % _rgb(n) if n else m.group(0)
    html = re.sub(r'rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,', rgbsub, html)
    css = """
:root{--navy:%(dark)s;--navy2:%(mid)s;--navy-light:%(end)s;--gold:%(acc)s;--gold-light:%(light)s;--gold-pale:%(pale)s;--cream:%(cream)s;--xm-dec:%(dec)s;--xm-deep:%(deep)s}
body{background:radial-gradient(1200px 600px at 15%% -10%%,%(end)s 0%%,transparent 60%%),linear-gradient(160deg,%(dark)s 0%%,%(mid)s 55%%,%(end)s 100%%)!important;background-attachment:fixed!important}
/* no mascot anywhere */
.lemur-wrap,.lemur-corner,#lemurCornerSlot,.lemur-stage,.th-leo,.leo-rig,.lemur-bubble,.sparkle-lemur,.star-lemur.dim,.lg-ov,.lemur-img{display:none!important}
.trail-head{grid-template-columns:1fr!important}
.trail-head>*:first-child:empty{display:none}
.score-hud img,.hud-coin{content:url("%(star)s")}
/* the plain Christmas title */
.xm-brand{display:flex;align-items:center;gap:12px;min-width:0}
.xm-logo{font-size:34px;line-height:1;filter:drop-shadow(0 2px 6px rgba(0,0,0,.35))}
.xm-logo img.emj{width:40px;height:40px}
.xm-title{display:flex;flex-direction:column;line-height:1.1;color:#fff;min-width:0}
.xm-title b{font-family:'Baloo 2','Montserrat',sans-serif;font-size:24px;font-weight:800;letter-spacing:.3px;white-space:nowrap}
.xm-title small{font-size:12px;font-weight:800;color:var(--gold);letter-spacing:1px;text-transform:uppercase}
/* fairy lights along the top bar */
.topbar{position:relative;overflow:visible}
.topbar::before{content:"";position:absolute;left:18px;right:18px;top:-7px;height:14px;pointer-events:none;z-index:2;
 background:radial-gradient(circle,#ff4d5e 0 4px,transparent 5px) 0 0/56px 14px repeat-x,radial-gradient(circle,#ffd23f 0 4px,transparent 5px) 14px 0/56px 14px repeat-x,
 radial-gradient(circle,#4fd18b 0 4px,transparent 5px) 28px 0/56px 14px repeat-x,radial-gradient(circle,#6cc8ff 0 4px,transparent 5px) 42px 0/56px 14px repeat-x;
 animation:xmTw 2.4s steps(2) infinite}
@keyframes xmTw{50%%{filter:brightness(1.6) saturate(1.3)}}
/* falling snow (behind the cards) */
#xmSnow{position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden}
#xmSnow i{position:absolute;top:-20px;color:#fff;opacity:.75;animation:xmFall linear infinite;font-style:normal}
@keyframes xmFall{to{transform:translate(var(--dx),110vh) rotate(360deg)}}
.app{position:relative;z-index:1}
@media (prefers-reduced-motion:reduce){#xmSnow{display:none}.topbar::before{animation:none}}
.sparkle-field{display:none!important}
.sa-hint{color:var(--navy)!important;background:var(--gold-pale)!important;border-color:var(--gold)!important}
img.ffp{width:1.25em;height:1.25em;vertical-align:-.25em;object-fit:contain}
.flash-emoji img.ffp{width:1em;height:1em}
/* the lesson card gets a little candy/ribbon edge */
.panel{border-top:6px solid var(--gold)!important}
@media (max-width:700px){.xm-title b{font-size:19px}.xm-logo{font-size:28px}.xm-logo img.emj{width:30px;height:30px}}
""" % dict(t, star=star)
    html = html.replace('</style>', css + '</style>', 1)
    return html
