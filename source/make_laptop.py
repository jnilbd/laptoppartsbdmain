#!/usr/bin/env python3
"""Generate LaptopParts BD from the PartsBazar BD (mobile) source.
Re-run after any fix to the mobile site:  python3 make_laptop.py <mobile.html> <out.html>
"""
import re, sys, urllib.parse, os
D = os.path.dirname(os.path.abspath(__file__))
src = sys.argv[1] if len(sys.argv) > 1 else os.path.join(D, '..', 'partsbazar.html')
out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(D, 'laptopparts.html')
s = open(src, encoding='utf8').read()
data = open(os.path.join(D, 'laptop_models.js'), encoding='utf8').read() + '\n' + open(os.path.join(D, 'laptop_data.js'), encoding='utf8').read()
funcs = open(os.path.join(D, 'laptop_funcs.js'), encoding='utf8').read()
sec = {k: v.strip('\n') for k, v in re.findall(r'//@@(\w+)\n(.*?)(?=\n//@@|\Z)', funcs, re.S)}

def between(a, b, new, keep_b=True):
    global s
    i = s.index(a); j = s.index(b, i)
    s = s[:i] + new + ('\n' if keep_b else '') + s[j:]
def R(a, b, n=1):
    global s
    assert a in s, ('MISSING: ' + a[:90])
    s = s.replace(a, b) if n == 0 else s.replace(a, b, n)

# ---------- 1. data, symptoms, illustrations ----------
between('/* ===================== DATA ===================== */', '/* ===================== HELPERS', data)
between('const SYM={', 'const symFor=', sec['SYM'])
between('const HL={', 'const FE=', sec['HL'])
between('const MCOL=[', 'const mimg=', sec['MODELART'])
R("const IC={", "const IC={\nkbd:'<rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" rx=\"2\"/><path d=\"M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10\"/>',\nfan:'<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M12 10c0-3 1-5 3-5M14 12c3 0 5 1 5 3M12 14c0 3-1 5-3 5M10 12c-3 0-5-1-5-3\"/>',\nhinge:'<rect x=\"3\" y=\"9\" width=\"18\" height=\"6\" rx=\"3\"/><path d=\"M8 9v6M16 9v6\"/>',\nwifi:'<path d=\"M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0\"/><circle cx=\"12\" cy=\"19.5\" r=\"1\"/>',\nram:'<rect x=\"2\" y=\"7\" width=\"20\" height=\"10\" rx=\"1\"/><path d=\"M6 10v4M10 10v4M14 10v4M18 10v4M5 17v2M19 17v2\"/>',\nssd:'<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"8\" cy=\"15\" r=\"1.5\"/><path d=\"M12 8h5\"/>',")
R("/* ===================== VIEWS ===================== */", sec['UNIV'] + "\n/* ===================== VIEWS ===================== */")

# ---------- 2. wording: mobile → laptop (protect phone-number words first) ----------
protect = ['মোবাইল নম্বর', 'মোবাইল/ইমেইল', '<th>মোবাইল</th>', '\\nমোবাইল: ', 'মোবাইল নেভিগেশন', 'মাইক্রোফোন', 'ফোন করবে', 'আইফোন']
for i, p in enumerate(protect): s = s.replace(p, f'@@P{i}@@')
fixed = {
  'স্যামসাং থেকে সিম্ফনি, @@P7@@ থেকে আইটেল, সব মডেলের পার্টস।': 'HP, Dell, Lenovo থেকে MacBook, সব মডেলের পার্টস।',
  'বাংলাদেশের মোবাইল টেকনিশিয়ান': 'বাংলাদেশের ল্যাপটপ টেকনিশিয়ান',
  'মডেল নিয়ে সন্দেহ থাকলে ফোনের সেটিংস › About phone এর স্ক্রিনশট WhatsApp-এ পাঠান, আমরা মিলিয়ে দেব।': 'মডেল নিয়ে সন্দেহ থাকলে ল্যাপটপের নিচের স্টিকার (মডেল নম্বর) বা পুরনো পার্টসের গায়ে লেখা পার্ট নম্বরের ছবি WhatsApp-এ পাঠান, আমরা মিলিয়ে দেব।',
  'যেমন: ফোন পানিতে পড়েছিল, ডিসপ্লে ১০০% ঠিক আছে, টাচ পারফেক্ট': 'যেমন: ল্যাপটপে পানি পড়েছিল, ডিসপ্লে ১০০% ঠিক আছে, কোনো দাগ নেই',
  '#PartsBazarBD #MobileParts #MobilePartsBD': '#LaptopPartsBD #LaptopParts #LaptopRepairBD',
  'Mobile phone spare parts marketplace in Bangladesh, new and used parts for all phone models': 'Laptop spare parts marketplace in Bangladesh, new and used parts for all laptop models',
  "'Mobile Phone Parts > '": "'Laptop Parts > '",
  'mobile parts bd, mobile parts price in bangladesh, mobile display price in bd, mobile battery price bd, used mobile parts bd, original display, iphone display price bd, samsung display price bd,': 'laptop parts bd, laptop parts price in bangladesh, laptop display price in bd, laptop battery price bd, laptop keyboard price bd, laptop hinge bd, used laptop parts bd, macbook parts bd, hp laptop parts bd, dell laptop parts bd, lenovo laptop parts bd,',
  'Samsung, iPhone, Xiaomi, Realme, Oppo, Vivo, Infinix, Tecno, Symphony ও আরও।': 'HP, Dell, Lenovo, Asus, Acer, MacBook, MSI ও আরও।',
  'Samsung, iPhone, Xiaomi, Realme, Oppo, Vivo, Infinix, Tecno, Symphony।': 'HP, Dell, Lenovo, Asus, Acer, Apple MacBook, MSI, Microsoft Surface।',
  'Samsung, Apple iPhone, Xiaomi, Realme, Oppo, Vivo সহ': 'HP, Dell, Lenovo, Asus, Acer, Apple MacBook সহ',
  'Samsung, iPhone, Xiaomi, Symphony, Walton ও আরও।': 'HP, Dell, Lenovo, Asus, Acer, MacBook ও আরও।',
  'ডিসপ্লে, ব্যাটারি, চার্জিং পোর্ট, ক্যামেরা, মাদারবোর্ডসহ': 'ডিসপ্লে, কিবোর্ড, ব্যাটারি, হিঞ্জ, মাদারবোর্ডসহ',
  'ডিসপ্লে, ব্যাটারি, ক্যামেরা, চার্জিং পোর্ট থেকে মাদারবোর্ড পর্যন্ত।': 'ডিসপ্লে, কিবোর্ড, ব্যাটারি, হিঞ্জ, ফ্যান থেকে মাদারবোর্ড পর্যন্ত। RAM ও SSD-ও আছে।',
  'ডিসপ্লে, ব্যাটারি, চার্জিং পোর্ট, ক্যামেরা, ব্যাক কভার।': 'ডিসপ্লে, কিবোর্ড, ব্যাটারি, হিঞ্জ, ফ্যান, চার্জার।',
  "পার্টস দাম: ডিসপ্লে, ব্যাটারি, ক্যামেরা": "পার্টস দাম: ডিসপ্লে, কিবোর্ড, ব্যাটারি",
  "| ডিসপ্লে, ব্যাটারি, ক্যামেরা": "| ডিসপ্লে, কিবোর্ড, ব্যাটারি",
  'মোবাইল পার্টস ক্যাটাগরি: ডিসপ্লে, ব্যাটারি, ক্যামেরা': 'ল্যাপটপ পার্টস ক্যাটাগরি: ডিসপ্লে, কিবোর্ড, ব্যাটারি',
  'মডেল বা পার্টস লিখুন — যেমন: A52 display, iPhone 13 battery': 'মডেল, পার্টস বা পার্ট নম্বর লিখুন — যেমন: HP 15s display, T480 battery',
  'মডেল + পার্টস লিখুন, যেমন: Galaxy A52 display': 'মডেল + পার্টস লিখুন, যেমন: Dell 3520 keyboard',
  "const tags=['iPhone 13 display','A52 battery','Redmi Note 12 charging port','Realme C55 back cover','iPhone 11 camera','Symphony Z60 display'];": "const tags=['HP 15s display','Dell 3520 keyboard','ThinkPad T480 battery','MacBook Air M1 display','VivoBook X515 hinge','Nitro 5 fan'];",
  "যেমন: J7, Y91, Note 8": "যেমন: 3520, T480, X515",
  "যেমন: Galaxy A57": "যেমন: IdeaPad Slim 5 16",
  "যেমন: Samsung": "যেমন: Lenovo",
  "যেমন: ঈদ অফার! সব ডিসপ্লেতে ১০% ছাড়": "যেমন: ঈদ অফার! সব কিবোর্ডে ১০% ছাড়",
  'কেন PartsBazar থেকে কিনবেন?': 'কেন LaptopParts BD থেকে কিনবেন?',
  'আমি PartsBazar এ সেলার': 'আমি LaptopParts BD তে সেলার',
}
for a, b in fixed.items():
    if a in s: s = s.replace(a, b)
    else: print('note: not found ->', a[:70])
s = s.replace('মোবাইল', 'ল্যাপটপ').replace('ফোন', 'ল্যাপটপ')
for i, p in enumerate(protect): s = s.replace(f'@@P{i}@@', p)
s = s.replace('ল্যাপটপ থেকে খোলা (পুল-আউট)', 'ল্যাপটপ থেকে খোলা (পুল-আউট)')
# brand names
s = s.replace('PartsBazar BD', 'LaptopParts BD').replace('PartsBazar', 'LaptopParts')
s = s.replace('Parts<i>Bazar</i><em>BD</em>', 'Laptop<i>Parts</i><em>BD</em>')
s = s.replace('Parts<i style="color:#5ee0a8">Bazar</i><em>BD</em>', 'Laptop<i style="color:#93c5fd">Parts</i><em>BD</em>')
s = s.replace('www.partsbazar.com.bd', 'www.laptopparts.com')
s = s.replace("'pb_", "'lp_").replace("'PB-'+", "'LP-'+").replace('>PB-${', '>LP-${').replace("'PB'+String", "'LP'+String").replace('কোড: PB-', 'কোড: LP-')

# ---------- 3. logo (header/footer/menu/admin) + favicon ----------
mark = open(os.path.join(D, 'brand', 'logo-mark.svg'), encoding='utf8').read()
def mk(gid, w=40):
    return mark.replace('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">', f'<svg viewBox="0 0 64 64" width="{w}" height="{w}" aria-hidden="true">').replace('lpg', gid).replace('\n', '')
for gid in ['pbgH', 'pbgF', 'pbgM']:
    s = re.sub(r'<svg viewBox="0 0 64 64" width="40" height="40" aria-hidden="true">(?:(?!</svg>).)*?' + gid + r'.*?</svg>', lambda m: mk(gid), s, count=1, flags=re.S)
s = re.sub(r"const LOGO_MARK='<svg.*?</svg>';", lambda m: "const LOGO_MARK='" + mk('pbgA', 52) + "';", s, count=1, flags=re.S)
fav = 'data:image/svg+xml,' + urllib.parse.quote(mark.replace('\n', ''))
s = re.sub(r'<link rel="icon" type="image/svg\+xml" href="data:image/svg\+xml,[^"]*">', f'<link rel="icon" type="image/svg+xml" href="{fav}">', s, count=1)

# ---------- 4. colours: green/red → blue/orange ----------
cmap = {'#0b6e4f': '#1d4ed8', '#06422f': '#0b1f5c', '#08523b': '#1e40af', '#22a67a': '#3b82f6', '#1c9a6f': '#3b82f6', '#1fb37f': '#60a5fa', '#14a374': '#2563eb', '#0a5a41': '#0b2a7a',
        '#5ee0a8': '#93c5fd', '#cfe9dd': '#cfe0ff', '#e7f5ee': '#e8efff', '#b6dfcb': '#bfd3ff', '#14966b': '#3b82f6', '#eef7f3': '#eef3ff', '#d7ece3': '#d6e2ff', '#cfe8dc': '#cddcff',
        '#effcf5': '#f0f5ff', '#d6f0e3': '#d9e5ff', '#bde3d1': '#c2d4ff', '#f3fbf7': '#f3f7ff', '#d4efe2': '#d6e2ff', '#e9f3ee': '#e9effa', '#d8ebe2': '#d8e3f5', '#dfe9e4': '#dfe6f2',
        '#cfded7': '#cfd9ea', '#e63946': '#ea580c', '#c92f3b': '#c2410c', '#fdecee': '#fff1e6', '#ff8a93': '#fdba74', '#ffd166': '#fdba74',
        'rgba(11,110,79': 'rgba(29,78,216', 'rgba(230,57,70': 'rgba(234,88,12'}
for a, b in cmap.items(): s = s.replace(a, b).replace(a.upper(), b)

# ---------- 5. laptop-specific features ----------
# model illustration is landscape
R('.mimg{position:relative;display:inline-block;flex:none;width:44px;height:73px}', '.mimg{position:relative;display:inline-block;flex:none;width:74px;height:52px}')
R('.mhead .mimg{width:64px;height:106px}', '.mhead .mimg{width:120px;height:84px}')
# universal parts: route, nav, cart
R("  else if(hs==='az'){", "  else if(hs==='univ'){viewUniv();nav='cats';setMeta('ইউনিভার্সাল ল্যাপটপ পার্টস: RAM, SSD, অ্যাডাপ্টার দাম | '+SITE_NAME,'ল্যাপটপ RAM (DDR3L/DDR4/DDR5), SSD (SATA/NVMe), HDD, অ্যাডাপ্টার ও ওয়াইফাই কার্ডের দাম বাংলাদেশে। '+D)}\n  else if(hs==='az'){")
R("if(hs==='az')return '/models/';", "if(hs==='az')return '/models/';if(hs==='univ')return '/universal/';")
R("if(g[0]==='models')return 'az';", "if(g[0]==='models')return 'az';if(g[0]==='universal')return 'univ';")
R('<a href="#cats" class="hide-m">ক্যাটাগরি</a>', '<a href="#cats" class="hide-m">ক্যাটাগরি</a>\n        <a href="#univ" class="hide-m">RAM/SSD</a>')
R('<a href="#brands">📱 সব ব্র্যান্ড</a>', '<a href="#brands">💻 সব ব্র্যান্ড</a>\n    <a href="#univ">💾 RAM, SSD ও অ্যাডাপ্টার</a>')
R('<div><h4>কেনাকাটা</h4><a href="#brands">সব ব্র্যান্ড</a>', '<div><h4>কেনাকাটা</h4><a href="#brands">সব ব্র্যান্ড</a><a href="#univ">RAM, SSD ও অ্যাডাপ্টার</a>')
R("const t=e.target.closest('[data-q],[data-add],[data-addu],", "const t=e.target.closest('[data-addun],[data-q],[data-add],[data-addu],")
R("  if(t.dataset.add){", "  if(t.dataset.addun){const r=findUnivOffer(t.dataset.addun);if(r)addCart({id:r.o.id,title:r.u.name,part:'',model:'ইউনিভার্সাল · '+r.u.g,cond:r.o.c.bn,cls:r.o.c.cls,price:r.o.price});return}\n  if(t.dataset.add){")
# home: universal promo after categories
R('<div class="grid g-cat">${PARTS.slice(0,12).map(catCard).join(\'\')}</div>\n  </div></section>',
  '<div class="grid g-cat">${PARTS.slice(0,12).map(catCard).join(\'\')}</div>\n    <a href="#univ" class="cta" style="margin-top:16px;background:linear-gradient(135deg,#0b1f5c,#1d4ed8)"><div><h2 style="font-size:22px">💾 RAM, SSD, অ্যাডাপ্টার: স্পেক দেখে কিনুন</h2><p>8GB DDR4 থেকে 1TB NVMe, HP/Dell/Lenovo চার্জার, ওয়াইফাই কার্ড। সব ল্যাপটপের জন্য।</p></div><span class="btn red">দেখুন →</span></a>\n  </div></section>')
# part numbers: product page, search, admin
R('<tr><td>প্রোডাক্ট কোড</td>', '${pnFor(m,p).length?`<tr><td>কম্প্যাটিবল পার্ট নম্বর</td><td><b style="font-family:Inter">${esc(pnFor(m,p).join(", "))}</b></td></tr>`:\'\'}<tr><td>প্রোডাক্ট কোড</td>')
R("  const {part,models,toks}=parseQuery(q);\n  let body='';", "  const {part,models,toks}=parseQuery(q);\n  let body='';\n  const pnh=searchPN(q);\n  if(pnh.length===1){go('item-'+pnh[0][0].slug+'--'+pnh[0][1].k);return}\n  if(pnh.length>1){app.innerHTML=`<div class=\"phead\"><div class=\"wrap\"><div class=\"crumb\"><a href=\"#\">হোম</a> › সার্চ</div><h1>পার্ট নম্বর “${esc(q)}”</h1></div></div><section><div class=\"wrap\"><div class=\"grid g-model\">${pnh.map(([m,p])=>`<a class=\"mcard\" href=\"#item-${m.slug}--${p.k}\">${mimg(m)}<span><b>${esc(m.full)}</b><small>${p.bn}</small></span></a>`).join('')}</div></div></section>`;fixLinks(app);return}")
R('<th>অটো দাম</th><th>নতুন দাম (৳)</th><th>স্টক</th></tr>', '<th>অটো দাম</th><th>নতুন দাম (৳)</th><th>স্টক</th><th>পার্ট নম্বর</th></tr>')
R('placeholder="${o.stock}" inputmode="numeric"></td></tr>`', 'placeholder="${o.stock}" inputmode="numeric"></td><td><input class="ain" style="width:150px" data-id="${o.id}" data-f="pn" value="${esc(v.pn||\'\')}" placeholder="যেমন: HT03XL"></td></tr>`')
R("const items=Object.values(map).map(x=>x.price===''&&x.stock===''?{id:x.id,reset:1}:{id:x.id,price:x.price===''?0:+x.price,stock:x.stock===''?null:+x.stock});",
  "const items=Object.values(map).map(x=>x.price===''&&x.stock===''&&!x.pn?{id:x.id,reset:1}:{id:x.id,price:x.price===''?0:+x.price,stock:x.stock===''?null:+x.stock,pn:x.pn||''});")
R("items.forEach(it=>{if(it.reset)delete OV[it.id];else OV[it.id]={price:it.price,stock:it.stock}});toast('✓ দাম ও স্টক সেভ হয়েছে')",
  "items.forEach(it=>{if(it.reset)delete OV[it.id];else OV[it.id]={price:it.price,stock:it.stock,pn:it.pn}});toast('✓ দাম, স্টক ও পার্ট নম্বর সেভ হয়েছে')")
R("if(it.reset)delete d.overrides[it.id];else d.overrides[it.id]={price:it.price,stock:it.stock}", "if(it.reset)delete d.overrides[it.id];else d.overrides[it.id]={price:it.price,stock:it.stock,pn:it.pn||''}")
R("<p class=\"amut\">যেকোনো মডেলের যেকোনো পার্টসের দাম ও স্টক বদলান। খালি রাখলে অটো দাম থাকবে।</p>", "<p class=\"amut\">যেকোনো মডেলের যেকোনো পার্টসের দাম, স্টক ও কম্প্যাটিবল পার্ট নম্বর (কমা দিয়ে একাধিক) দিন। পার্ট নম্বর দিলে কাস্টমার সেটা দিয়েও সার্চ করে পাবে। খালি রাখলে অটো দাম থাকবে। ব্র্যান্ডের তালিকার শেষে “ইউনিভার্সাল পার্টস” থেকে RAM/SSD/অ্যাডাপ্টারের দাম বদলান।</p>")
R("<label>ব্র্যান্ড<select id=\"pb\">${BRANDS.map(b=>`<option>${esc(b.name)}</option>`).join('')}</select></label>", "<label>ব্র্যান্ড<select id=\"pb\">${BRANDS.map(b=>`<option>${esc(b.name)}</option>`).join('')}<option value=\"__univ\">💾 ইউনিভার্সাল পার্টস (RAM/SSD/অ্যাডাপ্টার)</option></select></label>")
R("const fillM=()=>{const b=BRANDS.find(x=>x.name===$('#pb').value);$('#pm').innerHTML=b.models.map(m=>`<option value=\"${m.slug}\">${esc(m.full)}</option>`).join('');drawP()};\n    const drawP=()=>{const m=BY[$('#pm').value];if(!m)return;",
  "const fillM=()=>{if($('#pb').value==='__univ'){$('#pm').innerHTML='<option value=\"__univ\">সব ইউনিভার্সাল আইটেম</option>';drawU();return}const b=BRANDS.find(x=>x.name===$('#pb').value);$('#pm').innerHTML=b.models.map(m=>`<option value=\"${m.slug}\">${esc(m.full)}</option>`).join('');drawP()};\n    const drawU=()=>{$('#ptbl').innerHTML=`<div class=\"tblwrap\"><table class=\"atable\"><tr><th>আইটেম</th><th>কন্ডিশন</th><th>অটো দাম</th><th>নতুন দাম (৳)</th><th>স্টক</th></tr>${UNIV_ITEMS.map(u=>univOffers({...u}).map(o=>{const v=OV[o.id]||{};return `<tr><td>${esc(u.name)}</td><td><span class=\"tag ${o.c.cls}\">${o.c.bn}</span></td><td>${tk(o.c.k==='no'?u.new:u.used)}</td><td><input class=\"ain\" data-id=\"${o.id}\" data-f=\"price\" value=\"${v.price||''}\" inputmode=\"numeric\"></td><td><input class=\"ain\" style=\"width:70px\" data-id=\"${o.id}\" data-f=\"stock\" value=\"${v.stock??''}\" inputmode=\"numeric\"></td></tr>`}).join('')).join('')}</table></div><div class=\"contactbox\"><button class=\"btn red\" id=\"usv\">সেভ করুন</button></div>`;\n      $('#usv').onclick=async()=>{const map={};$('#ptbl').querySelectorAll('.ain').forEach(i=>{map[i.dataset.id]=map[i.dataset.id]||{id:i.dataset.id};map[i.dataset.id][i.dataset.f]=i.value.trim()});const items=Object.values(map).map(x=>x.price===''&&x.stock===''?{id:x.id,reset:1}:{id:x.id,price:x.price===''?0:+x.price,stock:x.stock===''?null:+x.stock});await api('POST','/api/admin/overrides',{items});items.forEach(it=>{if(it.reset)delete OV[it.id];else OV[it.id]={price:it.price,stock:it.stock}});toast('✓ সেভ হয়েছে')}};\n    const drawP=()=>{if($('#pb').value==='__univ')return drawU();const m=BY[$('#pm').value];if(!m)return;")
# FAQ extra: part number tip
R('<details><summary>অরিজিনাল আর কপির মধ্যে পার্থক্য কী?</summary>', '<details><summary>পার্ট নম্বর মিলিয়ে নেব কীভাবে?</summary><p>একই মডেলের ভিন্ন ভার্সনে আলাদা পার্টস লাগতে পারে (যেমন ডিসপ্লের পিন সংখ্যা ৩০/৪০, টাচ বা নন-টাচ)। পুরনো পার্টসের গায়ে লেখা পার্ট নম্বর বা ল্যাপটপের নিচের স্টিকারের ছবি WhatsApp করুন (01974585757), অর্ডারের আগে আমরা মিলিয়ে দেব।</p></details>\n    <details><summary>অরিজিনাল আর কপির মধ্যে পার্থক্য কী?</summary>')
# preview demo label
R("'আসসালামু আলাইকুম, আমার ল্যাপটপের মডেল তালিকায় নেই। মডেল: '", "'আসসালামু আলাইকুম, আমার ল্যাপটপের মডেল তালিকায় নেই। মডেল: '")
# ---------- 6. laptoppartsbd.com URL structure (same as the old Lovable site) ----------
R("if(hs==='brands')return '/brands/';if(hs==='cats')return '/parts/';", "if(hs==='brands')return '/brands/';if(hs==='cats')return '/category/';if(hs==='finder')return '/finder/';if(hs==='request')return '/request/';if(hs==='cart')return '/cart/';")
R("if(hs.startsWith('brand-'))return '/brand/'+hs.slice(6)+'/';if(hs.startsWith('model-'))return '/'+hs.slice(6)+'/';if(hs.startsWith('cat-'))return '/parts/'+hs.slice(4)+'/';",
  "if(hs.startsWith('brand-'))return '/brands/'+hs.slice(6)+'/';if(hs.startsWith('model-'))return '/'+hs.slice(6)+'/';if(hs.startsWith('cat-'))return '/category/'+hs.slice(4)+'/';")
R("if(hs.startsWith('item-')){const [a,b]=hs.slice(5).split('--');return '/'+a+'/'+b+'/'}return null}", "if(hs.startsWith('item-')){const [a,b]=hs.slice(5).split('--');return '/parts/'+a+'/'+b+'/'}return null}")
R("if(g[0]==='brand'&&g[1])return 'brand-'+g[1];if(g[0]==='parts')return g[1]?'cat-'+g[1]:'cats';if(g[0]==='brands')return 'brands';",
  "if(g[0]==='brands'&&g[1])return 'brand-'+(g[1]==='toshiba-dynabook'?'toshiba':g[1]);if(g[0]==='brands')return 'brands';if(g[0]==='category'){if(!g[1])return 'cats';if(g[1]==='ram'||g[1]==='ssd')return 'univ';return 'cat-'+g[1]}\n  if(g[0]==='parts'&&g[1]){const ms=resolveSlug(g[1]);if(ms&&ms!==g[1]&&g[2]){try{history.replaceState(null,'','/parts/'+ms+'/'+g[2]+'/')}catch(e){}}return g[2]?'item-'+(ms||g[1])+'--'+g[2]:'model-'+(ms||g[1])}\n  if(['finder','request','cart'].includes(g[0]))return g[0];")
R("if(['sell','login','register','account','admin'].includes(g[0]))return g[0];if(g[1])return 'item-'+g[0]+'--'+g[1];return 'model-'+g[0]}",
  "if(['sell','login','register','account','admin'].includes(g[0]))return g[0];if(g[1])return 'item-'+g[0]+'--'+g[1];const ms=resolveSlug(g[0]);return 'model-'+(ms||g[0])}")
R("  else if(hs==='univ'){", "  else if(hs==='finder'){viewFinder();nav='cats';setMeta('ল্যাপটপ মডেল ফাইন্ডার: ব্র্যান্ড, সিরিজ, মডেল | '+SITE_NAME,'ব্র্যান্ড ও সিরিজ দিয়ে আপনার ল্যাপটপ মডেল খুঁজে সঠিক পার্টস অর্ডার করুন। '+D)}\n  else if(hs==='request'){viewRequest();setMeta('পার্টস রিকোয়েস্ট ও লেবেল মিলানো | '+SITE_NAME,'যে ল্যাপটপ পার্টস খুঁজছেন জানান, লেবেলের ছবি পাঠিয়ে মিলিয়ে নিন। '+D)}\n  else if(hs==='cart'){viewHome();setTimeout(openCart,50);nav='home';setMeta('কার্ট | '+SITE_NAME,D)}\n  else if(hs==='univ'){")
R("POPULAR_PARTS=['display','battery','chargingport','backcover','rearcam','display','battery','motherboard','frontcam','speaker']", "POPULAR_PARTS=['battery','charger','display','keyboard','battery','charger','cooling-fan','hinges','display','dc-jack']")
# nav + home sections
R('<a href="#univ" class="hide-m">RAM/SSD</a>', '<a href="#finder" class="hide-m">মডেল ফাইন্ডার</a>\n        <a href="#univ" class="hide-m">RAM/SSD</a>')
R('<a href="#az">🔤 সব মডেল A–Z</a>', '<a href="#finder">🔎 মডেল ফাইন্ডার</a>\n    <a href="#az">🔤 সব মডেল A–Z</a>\n    <a href="#request">📨 পার্টস রিকোয়েস্ট / লেবেল মিলান</a>')
R('<span class="btn red">দেখুন →</span></a>\n  </div></section>', '<span class="btn red">দেখুন →</span></a>\n    <div style="margin-top:16px">${labelCard()}</div>\n  </div></section>')
R('<div class="sh"><div><h2>সবচেয়ে বেশি খোঁজা মডেল</h2>', '<div class="sh"><div><h2>সবচেয়ে বেশি খোঁজা মডেল</h2><p><a href="#finder" style="color:var(--g);font-weight:600">🔎 ব্র্যান্ড → সিরিজ → মডেল দিয়ে খুঁজুন</a></p>')
# old-site good bits: keyword title, couriers, bank transfer
R("setMeta('LaptopParts BD — ল্যাপটপ পার্টস, নতুন ও ইউজড | ডিসপ্লে, কিবোর্ড, ব্যাটারি'", "setMeta('LaptopParts BD — ল্যাপটপ ব্যাটারি, চার্জার ও সব পার্টস | ৬৪ জেলায় ডেলিভারি'")
s = s.replace('<title>LaptopParts BD — ল্যাপটপ পার্টস, নতুন ও ইউজড | ডিসপ্লে, কিবোর্ড, ব্যাটারি</title>', '<title>LaptopParts BD — ল্যাপটপ ব্যাটারি, চার্জার ও সব পার্টস | ৬৪ জেলায় ডেলিভারি</title>')
s = s.replace('· পেমেন্ট: বিকাশ · নগদ · রকেট · ক্যাশ অন ডেলিভারি', '· পেমেন্ট: বিকাশ · নগদ · রকেট · ব্যাংক ট্রান্সফার · ক্যাশ অন ডেলিভারি · কুরিয়ার: Steadfast · Sundarban · SA Paribahan')
s = s.replace('<span>✓ ঢাকার বাইরে ২–৪ দিন</span>', '<span>✓ ঢাকার বাইরে Steadfast/Sundarban/SA Paribahan</span>')
s = s.replace('www.laptopparts.com', 'laptoppartsbd.com')
# finder css
R('.pcard .hd a.more{', '.finder{display:grid;grid-template-columns:1fr 1fr 1.3fr;gap:14px;margin:18px 0}.finder>div{background:#fff;border:1px solid var(--line);border-radius:16px;padding:14px;min-width:0}.finder h3{margin:0 0 10px;font-size:16px}.flist{display:flex;flex-direction:column;gap:4px;max-height:420px;overflow:auto}.flist button,.flist a{display:flex;align-items:center;gap:8px;justify-content:space-between;text-align:left;border:1px solid transparent;background:none;padding:8px 10px;border-radius:10px;font-size:14.5px;font-weight:500;color:var(--ink);font-family:inherit;cursor:pointer}.flist button:hover,.flist a:hover{background:var(--gl)}.flist button.on{background:var(--g);color:#fff}.flist small{color:inherit;opacity:.7}@media(max-width:800px){.finder{grid-template-columns:1fr}}\n.labelcard{display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap;background:#fff;border:2px dashed var(--g);border-radius:18px;padding:18px 20px}.labelcard h2{margin:0 0 4px;font-size:19px}.labelcard p{margin:0;color:var(--mut);max-width:640px}\n.pcard .hd a.more{')
# CSV import of real prices (e.g. exported from the old Lovable site)
R('<div id="ptbl" style="margin-top:14px"></div>', '<div id="ptbl" style="margin-top:14px"></div>\n     <div class="apanel" style="margin-top:18px"><h3>📥 CSV থেকে দাম ইমপোর্ট (পুরনো সাইট/এক্সেল থেকে)</h3><p class="amut" style="margin:0 0 8px">প্রতি লাইনে: <code>model,part,condition,price,stock,part_number</code>। condition = new / copy / used। model পুরনো সাইটের slug হলেও চলবে (যেমন lenovo-thinkpad-t-t480), part = battery, charger, display, keyboard ইত্যাদি। এক্সেল থেকে কপি করে পেস্ট করুন।</p><textarea id="csvin" rows="6" style="width:100%;border:1.5px solid var(--line);border-radius:10px;padding:10px;font-family:Inter,monospace;font-size:13px" placeholder="dell-latitude-7490,battery,used,2900,5,\nlenovo-thinkpad-t-t480,charger,new,1150,10,\napple-macbook-air-a2337-m1,battery,used,7650,2,A2389"></textarea><div class="contactbox"><button class="btn" id="csvgo">ইমপোর্ট করুন</button><span id="csvres" class="amut" style="margin:0"></span></div></div>')
R("    $('#pb').onchange=fillM;$('#pm').onchange=drawP;fillM();", """    $('#pb').onchange=fillM;$('#pm').onchange=drawP;fillM();
    $('#csvgo').onclick=async()=>{const CK={new:'no',original:'no',no:'no',copy:'nc',oem:'nc',nc:'nc',used:'us',us:'us'};const items=[],bad=[];
      $('#csvin').value.split(/\\r?\\n/).map(l=>l.trim()).filter(l=>l&&!/^model\\b/i.test(l)).forEach((l,i)=>{const c=l.split(/[,\\t]/).map(x=>x.trim());const ms=resolveSlug(slug(c[0]||''));const pk=(c[1]||'').toLowerCase();const ck=CK[(c[2]||'new').toLowerCase()];
        if(!ms||!PBY[pk]||!ck||!(+c[3]>0)){bad.push(i+1);return}items.push({id:ms+'|'+pk+'|'+ck,price:+c[3],stock:c[4]===''||c[4]==null?null:+c[4],pn:c[5]||''})});
      if(items.length){await api('POST','/api/admin/overrides',{items});items.forEach(it=>OV[it.id]={price:it.price,stock:it.stock,pn:it.pn})}
      $('#csvres').textContent='✓ '+bn(items.length)+'টি দাম ইমপোর্ট হয়েছে'+(bad.length?' · ভুল লাইন: '+bad.slice(0,15).join(', '):'');drawP()};""")
open(out, 'w', encoding='utf8').write(s)
left = [w for w in ['মোবাইল', 'PartsBazar', 'Galaxy', 'iPhone'] if w in s]
print('written', out, len(s), 'bytes; leftover words:', {w: s.count(w) for w in left})
