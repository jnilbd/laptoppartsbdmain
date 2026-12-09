if(!document.getElementById('bnav'))document.body.insertAdjacentHTML('beforeend',"<nav class=\"bnav\" id=\"bnav\" aria-label=\"মোবাইল নেভিগেশন\">\n  <a href=\"#\" data-nav=\"home\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z\"/></svg>হোম</a>\n  <a href=\"#cats\" data-nav=\"cats\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"2\"/></svg>ক্যাটাগরি</a>\n  <button class=\"mid\" data-searchfocus aria-label=\"খুঁজুন\"><span><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.4\" stroke-linecap=\"round\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M20 20l-3.5-3.5\"/></svg></span>খুঁজুন</button>\n\n  <button data-opencart data-nav=\"cart\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 4h2l2.4 11h11l2-8H6.2\"/><circle cx=\"9\" cy=\"20\" r=\"1.5\"/><circle cx=\"18\" cy=\"20\" r=\"1.5\"/></svg>কার্ট<b class=\"bn-badge\" id=\"cartN2\">০</b></button>\n  <a href=\"#login\" data-nav=\"account\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6\"/></svg>অ্যাকাউন্ট</a>\n</nav>\n<aside class=\"smenu\" id=\"smenu\" aria-label=\"মেনু\">\n  <div class=\"smh\"><a href=\"#\" class=\"logo\"><svg viewBox=\"0 0 64 64\" width=\"40\" height=\"40\" aria-hidden=\"true\"><defs><linearGradient id=\"pbgM\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#3b82f6\"/><stop offset=\"1\" stop-color=\"#0b1f5c\"/></linearGradient></defs><rect width=\"64\" height=\"64\" rx=\"16\" fill=\"url(#pbgM)\"/><rect x=\"12\" y=\"15\" width=\"34\" height=\"23\" rx=\"3.5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.8\"/><path d=\"M6.5 44 H40\" stroke=\"#fff\" stroke-width=\"4.2\" stroke-linecap=\"round\"/><path d=\"M55.19 42.02 L58.49 42.32 L58.49 45.68 L55.19 45.98 L53.90 49.10 L56.02 51.64 L53.64 54.02 L51.10 51.90 L47.98 53.19 L47.68 56.49 L44.32 56.49 L44.02 53.19 L40.90 51.90 L38.36 54.02 L35.98 51.64 L38.10 49.10 L36.81 45.98 L33.51 45.68 L33.51 42.32 L36.81 42.02 L38.10 38.90 L35.98 36.36 L38.36 33.98 L40.90 36.10 L44.02 34.81 L44.32 31.51 L47.68 31.51 L47.98 34.81 L51.10 36.10 L53.64 33.98 L56.02 36.36 L53.90 38.90 Z\" fill=\"#0b2a7a\" stroke=\"#0b2a7a\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M55.19 42.02 L58.49 42.32 L58.49 45.68 L55.19 45.98 L53.90 49.10 L56.02 51.64 L53.64 54.02 L51.10 51.90 L47.98 53.19 L47.68 56.49 L44.32 56.49 L44.02 53.19 L40.90 51.90 L38.36 54.02 L35.98 51.64 L38.10 49.10 L36.81 45.98 L33.51 45.68 L33.51 42.32 L36.81 42.02 L38.10 38.90 L35.98 36.36 L38.36 33.98 L40.90 36.10 L44.02 34.81 L44.32 31.51 L47.68 31.51 L47.98 34.81 L51.10 36.10 L53.64 33.98 L56.02 36.36 L53.90 38.90 Z\" fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"1\" stroke-linejoin=\"round\"/><circle cx=\"46\" cy=\"44\" r=\"3.5\" fill=\"#fff\"/></svg><span>Laptop<i>Parts</i><em>BD</em></span></a><button class=\"x\" data-close>×</button></div>\n  <form class=\"sbox\" data-search style=\"margin:0 16px 10px;display:flex\"><input name=\"q\" placeholder=\"মডেল / পার্টস খুঁজুন…\" autocomplete=\"off\"><button>খুঁজুন</button></form>\n  <nav class=\"sml\">\n    <a href=\"#\">🏠 হোম</a>\n    <a href=\"#brands\">💻 সব ব্র্যান্ড</a>\n    <a href=\"#univ\">💾 RAM, SSD ও অ্যাডাপ্টার</a>\n    <a href=\"#finder\">🔎 মডেল ফাইন্ডার</a>\n    <a href=\"#az\">🔤 সব মডেল A–Z</a>\n    <a href=\"#request\">📨 পার্টস রিকোয়েস্ট / লেবেল মিলান</a>\n    <details><summary>🧩 পার্টস ক্যাটাগরি</summary><div id=\"smcats\"></div></details>\n    <details><summary>🏷 জনপ্রিয় ব্র্যান্ড</summary><div id=\"smbrands\"></div></details>\n    <a href=\"#sell\">➕ ইউজড পার্টস বিক্রি করুন</a>\n    <a href=\"#account\">👤 আমার অ্যাকাউন্ট / লগইন</a>\n    <a href=\"#admin\" id=\"smAdm\" style=\"display:none\">⚙ অ্যাডমিন প্যানেল</a>\n    <button data-opencart>🛒 আমার কার্ট</button>\n    <a href=\"#help\">❓ ওয়ারেন্টি ও ডেলিভারি</a>\n  </nav>\n  <div class=\"smc\"><b>যোগাযোগ</b>\n    <a class=\"btn wa\" style=\"width:100%\" href=\"https://wa.me/8801974585757\" target=\"_blank\" rel=\"noopener\">💬 WhatsApp: 01974585757</a>\n    <a class=\"btn\" style=\"width:100%\" href=\"tel:+8801974585757\">☎ কল করুন: 01974585757</a>\n    <a class=\"btn ghost\" style=\"width:100%\" href=\"mailto:info@laptoppartsbd.com\">✉ info@laptoppartsbd.com</a>\n    <small>সকাল ১০টা – রাত ১০টা, প্রতিদিন</small></div>\n</aside>\n<div class=\"ov\" id=\"ov\"></div>\n<aside class=\"drawer\" id=\"drawer\"></aside>\n<div class=\"modal\" id=\"modal\"></div>\n<div class=\"toast\" id=\"toast\"></div>\n<div class=\"fab\">\n  <a href=\"https://wa.me/8801974585757?text=%E0%A6%86%E0%A6%B8%E0%A6%B8%E0%A6%BE%E0%A6%B2%E0%A6%BE%E0%A6%AE%E0%A7%81%20%E0%A6%86%E0%A6%B2%E0%A6%BE%E0%A6%87%E0%A6%95%E0%A7%81%E0%A6%AE%2C%20%E0%A6%AE%E0%A7%8B%E0%A6%AC%E0%A6%BE%E0%A6%87%E0%A6%B2%20%E0%A6%AA%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%9F%E0%A6%B8%20%E0%A6%B8%E0%A6%AE%E0%A7%8D%E0%A6%AA%E0%A6%B0%E0%A7%8D%E0%A6%95%E0%A7%87%20%E0%A6%9C%E0%A6%BE%E0%A6%A8%E0%A6%A4%E0%A7%87%20%E0%A6%9A%E0%A6%BE%E0%A6%87\" target=\"_blank\" rel=\"noopener\" class=\"wa\" title=\"WhatsApp: 01974585757\"><svg viewBox=\"0 0 24 24\" width=\"26\" height=\"26\" fill=\"#fff\"><path d=\"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.3-.5-.5-1-1.1-1.3-1.7-.1-.2 0-.4.1-.5l.4-.5.3-.5v-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.6.6-.9 1.4-.9 2.2.1 1 .5 2 1.1 2.8 1.2 1.7 2.7 3 4.6 3.8.5.2 1 .4 1.5.5.6.2 1.2.1 1.7-.1.5-.3 1-.7 1.2-1.3.1-.3.1-.6 0-.9l-.5-.2z\"/></svg><span>WhatsApp</span></a>\n  <a href=\"tel:+8801974585757\" class=\"call\" title=\"কল: 01974585757\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z\"/></svg><span>01974585757</span></a>\n</div>");
/* ===================== DATA ===================== */
/* Laptop model catalogue, generated from series × generation lists of real model lines. */
const RAW={};
const BRAND_COL={HP:'#0096d6',Dell:'#007db8',Lenovo:'#e2231a',Asus:'#00539b',Acer:'#83b81a',Apple:'#1d1d1f',MSI:'#e60012',Microsoft:'#737373',Samsung:'#1428a0',Huawei:'#c7000b',Honor:'#0f62fe',Xiaomi:'#ff6900',LG:'#a50034',Gigabyte:'#ff6600',Razer:'#44d62c',Toshiba:'#e60012',Sony:'#000000',Fujitsu:'#e60012',Panasonic:'#0049ab',Google:'#4285f4',Infinix:'#00a650',Tecno:'#0057b8',Realme:'#f5c400',Chuwi:'#2b2b2b',Walton:'#004b9b',Avita:'#00a3e0'};
const _seen=new Set();
function G(brand,tier,names){RAW[brand]=RAW[brand]||{c:BRAND_COL[brand]||'#555',m:''};const add=[];
  for(const n of names){const k=(brand+' '+n).toLowerCase();if(_seen.has(k))continue;_seen.add(k);add.push(n.replace(/[,:]/g,' ').replace(/\s+/g,' ').trim()+':'+tier)}
  RAW[brand].m+=(RAW[brand].m?',':'')+add.join(',')}
const R=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const X=(pre,arr,post='')=>arr.map(v=>pre+v+post);

/* ---------- HP ---------- */
G('HP',2,['14s','15s','HP 14','HP 15','15-da','15-db','15-dw','15-ef','15-fc','15-fd','15-dy','15-ac','15-ay','15-ba','15-bs','15-bw','15-cs','14-dq','14-cf','14-ck','14-cm','14-ep','14-dk','14-bs']);
G('HP',2,[...X('240 G',R(6,10)),...X('245 G',R(6,10)),...X('250 G',R(6,10)),...X('255 G',R(6,10)),'250 G4','250 G5','240 G4','240 G5','255 G4','255 G5']);
G('HP',1,['Pavilion g4','Pavilion g6','Pavilion g7','Pavilion dv4','Pavilion dv5','Pavilion dv6','Pavilion dv7','Pavilion dm4','Compaq CQ42','Compaq CQ43','Compaq CQ57','Compaq CQ58','Stream 11','Stream 14','Chromebook 11 G8','Chromebook 14 G7','Chromebook 14a']);
G('HP',3,['Pavilion 14-ce','Pavilion 14-dv','Pavilion 14-ec','Pavilion 14-dh','Pavilion 15-cs','Pavilion 15-cw','Pavilion 15-eg','Pavilion 15-eh','Pavilion 15-au','Pavilion 15-ab','Pavilion 15-cc','Pavilion 13-an','Pavilion 13-bb','Pavilion x360 14-dh','Pavilion x360 14-dw','Pavilion x360 14-dy','Pavilion x360 14-ek','Pavilion x360 15','Pavilion Plus 14','Pavilion Plus 16','Pavilion Aero 13','Pavilion Gaming 15-cx','Pavilion Gaming 15-dk','Pavilion Gaming 15-ec','Pavilion Gaming 16']);
G('HP',3,[...X('ProBook 440 G',R(1,11)),...X('ProBook 450 G',R(1,10)),...X('ProBook 430 G',R(1,8)),...X('ProBook 445 G',R(6,10)),...X('ProBook 455 G',R(6,10)),...X('ProBook 640 G',R(1,8)),...X('ProBook 650 G',R(1,8)),'ProBook 470 G5','ProBook 4540s','ProBook 4530s','ProBook 4440s','ProBook x360 11 G1','ProBook x360 435 G7']);
G('HP',4,[...X('EliteBook 840 G',R(1,11)),...X('EliteBook 850 G',R(1,8)),...X('EliteBook 820 G',R(1,4)),...X('EliteBook 830 G',R(5,11)),...X('EliteBook 860 G',R(9,11)),...X('EliteBook 640 G',R(9,11)),...X('EliteBook 650 G',R(9,11)),...X('EliteBook 745 G',R(3,6)),...X('EliteBook 840 Aero G',R(8,8)),...X('EliteBook x360 1030 G',R(2,8)),...X('EliteBook x360 1040 G',R(5,11)),...X('EliteBook x360 830 G',R(5,10)),'EliteBook Folio 9470m','EliteBook Folio 9480m','EliteBook Folio 1040 G3','EliteBook 8460p','EliteBook 8470p','EliteBook 2560p','EliteBook 2570p','Elite Dragonfly G1','Elite Dragonfly G2','Elite Dragonfly G3']);
G('HP',4,['Envy 13','Envy 14','Envy 15','Envy 16','Envy 17','Envy x360 13','Envy x360 14','Envy x360 15','Envy x360 16','Victus 15 (15-fa)','Victus 15 (15-fb)','Victus 16 (16-d)','Victus 16 (16-e)','Victus 16 (16-r)']);
G('HP',5,['Spectre x360 13','Spectre x360 14','Spectre x360 15','Spectre x360 16','Omen 15','Omen 16','Omen 17','Omen Transcend 14','Omen Transcend 16',...X('ZBook Firefly 14 G',R(7,10)),...X('ZBook Firefly 15 G',R(7,8)),...X('ZBook Power 15 G',R(7,10)),...X('ZBook Studio G',R(7,10)),...X('ZBook 15 G',R(3,6)),...X('ZBook 17 G',R(5,6)),'ZBook Fury 15 G7','ZBook Fury 16 G9']);

/* ---------- Dell ---------- */
const insp=n=>{const s=String(n),sz=s[1]==='4'?'14':s[1]==='6'?'16':'15';return `Inspiron ${sz} ${n}`};
G('Dell',2,[3420,3430,3440,3501,3502,3505,3510,3511,3515,3520,3525,3530,3535,3541,3542,3543,3552,3558,3565,3567,3576,3580,3581,3583,3584,3585,3590,3593,3595,3493,3480,3481,3467,3468,3462,3458].map(insp));
G('Dell',3,[5410,5415,5418,5420,5425,5430,5435,5440,5501,5502,5505,5510,5515,5518,5520,5525,5530,5535,5570,5575,5580,5584,5590,5593,5594,5620,5625,5630,5635,5640,5482,5491,5480,5485,5488,5468,5459,5558,5559,5567,5568,5578,5579].map(insp));
G('Dell',4,[7400,7405,7420,7425,7430,7435,7440,7500,7501,7506,7510,7590,7591,7610,7620,7630,7640,7472,7460,7560,7570,7580,7586,7373,7380,7391].map(insp));
G('Dell',2,[3400,3401,3405,3410,3420,3430,3440,3500,3501,3510,3515,3520,3525,3530,3568,3578,3580,3581,3583,3584,3590,3468,3478,3480,3481,3490,3491].map(n=>`Vostro ${n}`));
G('Dell',3,[5401,5402,5410,5415,5418,5490,5501,5502,5510,5515,5620,5625,5630,5635,5471,5468,5568,5370,5481,5581,5391].map(n=>`Vostro ${n}`));
G('Dell',2,[3380,3390,3400,3410,3420,3430,3440,3450,3490,3500,3510,3520,3530,3540,3550,3570,3580,3590,3190,3189].map(n=>`Latitude ${n}`));
G('Dell',3,['Latitude E5420','Latitude E5430','Latitude E5440','Latitude E5450','Latitude E5470','Latitude E5520','Latitude E5530','Latitude E5540','Latitude E5550','Latitude E5570','Latitude E6420','Latitude E6430','Latitude E6440','Latitude E6320','Latitude E6330',...[5480,5490,5400,5410,5420,5430,5440,5450,5580,5590,5500,5510,5520,5530,5540,5550,5300,5310,5320,5330,5340,5350,5289,5290].map(n=>`Latitude ${n}`)]);
G('Dell',4,['Latitude E7240','Latitude E7250','Latitude E7270','Latitude E7440','Latitude E7450','Latitude E7470',...[7280,7290,7300,7310,7320,7330,7340,7350,7480,7490,7400,7410,7420,7430,7440,7450,7390,7389,7200,7210,7220,7230,7520,7530,9410,9420,9430,9440,9510,9520].map(n=>`Latitude ${n}`)]);
G('Dell',5,[...[9343,9350,9360,9365,9370,9380,9300,9305,9310,9315,9320,9340,9345].map(n=>`XPS 13 ${n}`),...[9550,9560,9570,9575,9500,9510,9520,9530].map(n=>`XPS 15 ${n}`),...[9700,9710,9720,9730].map(n=>`XPS 17 ${n}`),'XPS 14 9440','XPS 16 9640',...X('Alienware m15 R',R(1,7)),...X('Alienware m17 R',R(1,5)),'Alienware x14','Alienware x15 R1','Alienware x15 R2','Alienware x17 R1','Alienware x17 R2','Alienware m16','Alienware m18','Alienware Area-51m','Alienware 15 R3','Alienware 17 R4']);
G('Dell',4,['G3 15 3579','G3 15 3590','G3 15 3500','G5 15 5587','G5 15 5590','G5 15 5500','G5 15 5505','G7 15 7588','G7 15 7590','G7 15 7500','G7 17 7790',...[5510,5511,5515,5520,5525,5530,5535].map(n=>`G15 ${n}`),'G16 7620','G16 7630']);
G('Dell',5,[...[3510,3520,3530,3540,3541,3550,3551,3560,3561,3570,3571,3580,3581].map(n=>`Precision ${n}`),...[5510,5520,5530,5540,5550,5560,5570,5470,5480,5490,5680,5690].map(n=>`Precision ${n}`),...[7510,7520,7530,7540,7550,7560,7670,7680,7710,7720,7730,7740,7750,7760,7770,7780].map(n=>`Precision ${n}`)]);
G('Dell',1,['Chromebook 3100','Chromebook 3110','Chromebook 3180','Inspiron N5110','Inspiron N5010','Inspiron N4050','Inspiron N4110','Inspiron 3521','Inspiron 3537','Inspiron 5521','Inspiron 5537','Vostro 2420','Vostro 2520','Vostro 3450','Vostro 3550']);

/* ---------- Lenovo ---------- */
G('Lenovo',4,[...['T420','T430','T440','T440p','T440s','T450','T450s','T460','T460s','T460p','T470','T470s','T470p','T480','T480s','T490','T490s','T495','T495s','T520','T530','T540p','T550','T560','T570','T580','T590'].map(n=>'ThinkPad '+n),...X('ThinkPad T14 Gen ',R(1,5)),...X('ThinkPad T14s Gen ',R(1,5)),...X('ThinkPad T15 Gen ',R(1,2)),...X('ThinkPad T16 Gen ',R(1,3)),...X('ThinkPad T15p Gen ',R(1,3)),...X('ThinkPad T15g Gen ',R(1,2))]);
G('Lenovo',4,[...['X220','X230','X240','X250','X260','X270','X280','X390','X395','X13 Yoga Gen 1','X13 Yoga Gen 2','X13 Yoga Gen 3','X13 Yoga Gen 4'].map(n=>'ThinkPad '+n),...X('ThinkPad X13 Gen ',R(1,5))]);
G('Lenovo',5,[...X('ThinkPad X1 Carbon Gen ',R(1,12)),...X('ThinkPad X1 Yoga Gen ',R(1,8)),...X('ThinkPad X1 Extreme Gen ',R(1,5)),...X('ThinkPad X1 Nano Gen ',R(1,3)),...X('ThinkPad P1 Gen ',R(1,7)),...X('ThinkPad P14s Gen ',R(1,5)),...X('ThinkPad P15 Gen ',R(1,2)),...X('ThinkPad P16 Gen ',R(1,2)),...X('ThinkPad P15v Gen ',R(1,3)),...X('ThinkPad P16s Gen ',R(1,3)),...X('ThinkPad P15s Gen ',R(1,2)),...['P50','P51','P52','P53','P50s','P51s','P52s','P53s','P43s','P70','P71','P72','P73','Z13 Gen 1','Z16 Gen 1'].map(n=>'ThinkPad '+n)]);
G('Lenovo',3,[...X('ThinkPad E14 Gen ',R(1,6)),...X('ThinkPad E15 Gen ',R(1,4)),...X('ThinkPad E16 Gen ',R(1,2)),...['E440','E450','E460','E470','E480','E490','E495','E540','E550','E560','E570','E580','E590','E595'].map(n=>'ThinkPad '+n),...X('ThinkPad L13 Gen ',R(1,5)),...X('ThinkPad L14 Gen ',R(1,5)),...X('ThinkPad L15 Gen ',R(1,4)),'ThinkPad L16 Gen 1',...['L380','L390','L460','L470','L480','L490','L560','L570','L580','L590','L440','L540','L450'].map(n=>'ThinkPad '+n),'ThinkPad 11e','ThinkPad 13','ThinkPad Edge E430','ThinkPad Edge E530']);
G('Lenovo',3,[...['13s G2','13s G3','13s G4','14 G2','14 G3','14 G4','14 G5','14 G6','15 G2','15 G3','15 G4','15 G5','16 G4','16 G6','14s Yoga','13x','Plus G3'].map(n=>'ThinkBook '+n)]);
G('Lenovo',2,['IdeaPad 100-15IBD','IdeaPad 110-15ISK','IdeaPad 110-15IBR','IdeaPad 310-15IKB','IdeaPad 310-15ISK','IdeaPad 320-15IKB','IdeaPad 320-15ISK','IdeaPad 320-15AST','IdeaPad 330-15IKB','IdeaPad 330-15ICH','IdeaPad 330-15AST','IdeaPad 330-14IKB','IdeaPad 330S-15IKB','IdeaPad 330S-14IKB','IdeaPad S145-15IWL','IdeaPad S145-14IWL','IdeaPad S145-15API','IdeaPad S340-15IWL','IdeaPad S340-14IWL','IdeaPad L340-15IWL','IdeaPad 3 14IIL05','IdeaPad 3 15IIL05','IdeaPad 3 15ADA05','IdeaPad 3 15IGL05','IdeaPad 3 14ITL6','IdeaPad 3 15ITL6','IdeaPad 3 15ALC6','IdeaPad 3 15IAU7','IdeaPad 3 15ABA7','IdeaPad 3 14IAU7','IdeaPad 1 15IGL7','IdeaPad 1 15AMN7','IdeaPad 1 15ADA7','IdeaPad 1 14IGL05','IdeaPad 1 15IJL7','IdeaPad Slim 3 15IAH8','IdeaPad Slim 3 15IRU8','IdeaPad Slim 3 14IAH8','IdeaPad Slim 3 15AMN8','IdeaPad Slim 3 15IAN8','IdeaPad Slim 1 15AMN7',...X('V14 G',R(1,4)),...X('V15 G',R(1,4)),'V130-15IKB','V130-14IKB','V145-15AST','V330-15IKB','V330-14IKB','V510-15IKB','V310-15ISK','B50-80','B40-80','G50-70','G50-80','G40-70','G40-80','G580','G570','Z50-70','IdeaPad Z500']);
G('Lenovo',3,['IdeaPad 5 14IIL05','IdeaPad 5 14ALC05','IdeaPad 5 15ITL05','IdeaPad 5 15IIL05','IdeaPad 5 14IAL7','IdeaPad 5 Pro 14','IdeaPad 5 Pro 16','IdeaPad Flex 5 14ITL05','IdeaPad Flex 5 14ALC05','IdeaPad Flex 5 14IAU7','IdeaPad Slim 5 14IRL8','IdeaPad Slim 5 16IRL8','IdeaPad Slim 5 14ABR8','IdeaPad S540-14IWL','IdeaPad 520-15IKB','IdeaPad 720S-14IKB','IdeaPad Gaming 3 15IMH05','IdeaPad Gaming 3 15ACH6','IdeaPad Gaming 3 15IHU6','IdeaPad Gaming 3 15ARH7','IdeaPad Gaming 3 15IAH7','IdeaPad L340-15IRH Gaming','IdeaPad Y700-15ISK']);
G('Lenovo',4,['Legion Y520','Legion Y530','Legion Y540','Legion Y7000','Legion 5 15IMH05','Legion 5 15ARH05','Legion 5 15ACH6','Legion 5 15ITH6H','Legion 5 15IAH7H','Legion 5 15ARH7H','Legion Slim 5 16APH8','Legion Slim 5 16IRH8','LOQ 15IRH8','LOQ 15APH8','LOQ 15IAX9','LOQ 15IRX9','Yoga 520','Yoga 530','Yoga 720','Yoga 730','Yoga Slim 7 14ITL05','Yoga Slim 7 14ARE05','Yoga Slim 7 Pro 14','Yoga 7 14ITL5','Yoga 7 14ARB7','Yoga 7 14IAL7','Yoga 6 13ALC6','Yoga Pro 7','Yoga Slim 6 14']);
G('Lenovo',5,['Legion 5 Pro 16ACH6H','Legion 5 Pro 16IAH7H','Legion Pro 5 16IRX8','Legion Pro 5 16IRX9','Legion Pro 7 16IRX8H','Legion 7 16IAX7','Legion 7 16ACHg6','Legion Slim 7 16','Legion 9 16IRX8','Yoga 9 14ITL5','Yoga 9 14IAP7','Yoga 920','Yoga C930','Yoga C940','Yoga Book 9i','Yoga Pro 9']);
G('Lenovo',1,['IdeaPad 3 Chromebook','IdeaPad Duet Chromebook','100e Chromebook','300e Chromebook','IdeaPad 100S']);

/* ---------- Asus ---------- */
G('Asus',2,[...['X540','X541','X542','X543','X505','X507','X509','X510','X512','X513','X515','X415','X409','X412','X1400','X1402','X1404','X1500','X1502','X1504','X1605','M509','M513','M515','M1502','M1603','K513','K3502','E410','E510','E203','E402','E406','E1404 (Go 14)','E1504 (Go 15)','Flip 14 TP412','Flip 14 TP470','16X K3605','15 OLED K513','14 X1405','15 X1504VA'].map(n=>'VivoBook '+n),'X550','X555','X556','A455','X450','X453','X455','X200','E202','K401','K501','X441','X442','X407','X411','X403','X553','A540']);
G('Asus',3,['VivoBook S14 S433','VivoBook S15 S533','VivoBook S14 S3402','VivoBook S15 S3502','VivoBook S16 S5602','VivoBook S14 S410','VivoBook S15 S510','VivoBook S13 S330','VivoBook Pro 14 OLED','VivoBook Pro 15 OLED','VivoBook Pro 16X OLED','VivoBook 16X','ExpertBook B1400','ExpertBook B1500','ExpertBook B1402','ExpertBook B1502','ExpertBook P1440','ExpertBook P2451','ExpertBook B5302','ExpertBook B9400','ExpertBook B9403']);
G('Asus',4,['ZenBook UX303','ZenBook UX305','ZenBook UX310','ZenBook UX330','ZenBook UX331','ZenBook UX333','ZenBook UX334','ZenBook UX430','ZenBook UX431','ZenBook UX433','ZenBook UX434','ZenBook 14 UX425','ZenBook 13 UX325','ZenBook 14 UM425','ZenBook 14 UM431','ZenBook 14 OLED UX3402','ZenBook 14 OLED UX3405','ZenBook 14 OLED UM3402','ZenBook 15 OLED UM3504','ZenBook S 13 UX5304','ZenBook Flip 13 UX363','ZenBook Flip 14 UX463','ZenBook Flip 15 UX564','ZenBook Duo UX481','ZenBook Duo 14 UX482','ZenBook Pro Duo UX581','ZenBook 14X OLED UX5401',...['FX504','FX505','FX506','FX507','FX516','FX517','FA506','FA507','FA617','FX707','FA707','FX705','FX706','FA706','FX506HC','FX506LH','FX506LHB','FX506HF','FX507ZC','FA506IHR','FA506NF','FA507NV'].map(n=>'TUF Gaming '+n),'TUF Dash F15 FX516','TUF Dash F15 FX517','TUF FX505DT','TUF FX504GD','GL552','GL553','GL753','GL702','GL503','GL504','GL531','GL731']);
G('Asus',5,['ROG Strix G531','ROG Strix G512','ROG Strix G513','ROG Strix G533','ROG Strix G614','ROG Strix G634','ROG Strix G713','ROG Strix G733','ROG Strix G814','ROG Strix G834','ROG Strix Scar 15 G533','ROG Strix Scar 17 G733','ROG Strix Scar 16 G634','ROG Strix Scar 18 G834','ROG Zephyrus G14 GA401','ROG Zephyrus G14 GA402','ROG Zephyrus G14 GA403','ROG Zephyrus G15 GA502','ROG Zephyrus G15 GA503','ROG Zephyrus G16 GU603','ROG Zephyrus M16 GU603','ROG Zephyrus Duo 16 GX650','ROG Zephyrus S GX531','ROG Flow X13 GV301','ROG Flow Z13 GZ301','ROG Flow X16 GV601','ProArt StudioBook 16','ZenBook Pro 14 UX6404']);
G('Asus',1,['Chromebook C202','Chromebook C423','Chromebook CX1','EeeBook X205','EeeBook E202','EeePC 1015']);

/* ---------- Acer ---------- */
G('Acer',2,[...X('Aspire 3 A315-',['21','22','23','24P','31','32','33','34','41','42','44P','51','53','54','55','56','57','58','59','510P','35','36','43']),...X('Aspire 3 A314-',['21','22','23','31','32','33','35','36','41','42']),...X('Aspire 3 A317-',['51','52','53','54']),...X('Extensa EX215-',['21','22','23','31','32','51','52','53','54','55','56']),'Extensa 2519','Extensa 2540','Extensa 2511',...X('TravelMate P214-',['52','53','54','55']),...X('TravelMate P215-',['52','53','54']),'TravelMate P249-M','TravelMate P259-M','TravelMate P259-G2','TravelMate B311','TravelMate P2 P215','Aspire Vero AV15-51','Aspire Vero AV15-52','Aspire Lite AL15-51','Aspire Lite AL14-31','Aspire Go 15','Aspire One 14 Z1401','Aspire One Cloudbook 14','Aspire A114-31','Aspire A114-32','Aspire A311-31']);
G('Acer',1,[...X('Aspire E5-',['475','475G','575','575G','576','576G','571','572','573','574','523','553','411','421','471']),'Aspire E1-571','Aspire E1-531','Aspire E1-431','Aspire E1-471','Aspire ES1-512','Aspire ES1-521','Aspire ES1-531','Aspire ES1-572','Aspire ES1-432','Aspire ES1-533','Aspire V3-571','Aspire V5-471','Aspire 4738','Aspire 4739','Aspire 4741','Aspire 4750','Aspire 5742','Aspire 5750','Chromebook 314','Chromebook 315','Chromebook Spin 311','Chromebook 11 C732']);
G('Acer',3,[...X('Aspire 5 A514-',['51','52','53','54','55','56']),...X('Aspire 5 A515-',['41','43','44','45','46','47','48','51','52','54','55','56','57','58']),...X('Aspire 5 A517-',['51','52','53']),...X('Aspire 7 A715-',['41G','42G','43G','51G','71G','72G','74G','75G','76G','51']),...X('Aspire 7 A717-',['71G','72G']),'Aspire V5-591G','Aspire VX5-591G','Aspire F5-573G','Spin 3 SP314-54N','Spin 3 SP314-21','Spin 5 SP513-54N','Spin 5 SP514-51N']);
G('Acer',4,[...X('Swift 1 SF114-',['32','33','34']),'Swift 3 SF113-31',...X('Swift 3 SF314-',['41','42','43','52','54','55','56','57','58','59','511','512','71']),...X('Swift 5 SF514-',['52','54','55','56']),'Swift 5 SF515-51','Swift Go 14 SFG14-71','Swift Go 14 SFG14-72','Swift Go 16 SFG16-71','Swift X SFX14-41','Swift X SFX16-51','Swift Edge 16',...X('Nitro 5 AN515-',['31','41','42','43','44','45','46','47','51','52','53','54','55','56','57','58']),...X('Nitro 5 AN517-',['51','52','54','55']),'Nitro 7 AN715-51','Nitro 7 AN715-52','Nitro V 15 ANV15-41','Nitro V 15 ANV15-51','Nitro 16 AN16-41','Nitro 16 AN16-51','Nitro 17 AN17-51']);
G('Acer',5,[...X('Predator Helios 300 PH315-',['51','52','53','54','55']),'Predator Helios 300 PH317-53','Predator Helios 300 PH317-54','Predator Helios Neo 16 PHN16-71','Predator Helios Neo 16 PHN16-72','Predator Helios 16 PH16-71','Predator Helios 18 PH18-71','Predator Triton 300 PT315-52','Predator Triton 300 SE PT314-51s','Predator Triton 500 PT515-51','Predator Triton 500 SE PT516-51s','Predator Helios 700']);

/* ---------- Apple (with A-numbers to help match parts) ---------- */
G('Apple',3,['MacBook Air 11 (2013–2015 · A1465)','MacBook Air 13 (2010–2011 · A1369)','MacBook Air 13 (2013–2017 · A1466)','MacBook 12 (2015–2017 · A1534)','MacBook Pro 13 (2009–2012 · A1278)','MacBook Pro 13 Retina (2012–2013 · A1425)','MacBook Pro 13 Retina (2013–2015 · A1502)','MacBook Pro 15 Retina (2012–2015 · A1398)','MacBook Pro 15 (2008–2012 · A1286)']);
G('Apple',4,['MacBook Air 13 (2018–2019 · A1932)','MacBook Air 13 (2020 Intel · A2179)','MacBook Pro 13 (2016–2017 · A1708)','MacBook Pro 13 Touch Bar (2016–2017 · A1706)','MacBook Pro 13 (2018–2019 · A1989)','MacBook Pro 13 (2019 · A2159)','MacBook Pro 13 (2020 · A2289)','MacBook Pro 13 (2020 · A2251)','MacBook Pro 15 (2016–2017 · A1707)','MacBook Pro 15 (2018–2019 · A1990)','MacBook Air M1 (2020 · A2337)']);
G('Apple',5,['MacBook Pro 16 (2019 · A2141)','MacBook Pro 13 M1 (2020 · A2338)','MacBook Pro 13 M2 (2022 · A2338)','MacBook Air M2 13 (2022 · A2681)','MacBook Air 15 M2 (2023 · A2941)','MacBook Air M3 13 (2024)','MacBook Air 15 M3 (2024)','MacBook Air M4 13 (2025)','MacBook Air 15 M4 (2025)','MacBook Pro 14 M1 Pro/Max (2021 · A2442)','MacBook Pro 16 M1 Pro/Max (2021 · A2485)','MacBook Pro 14 M2 Pro/Max (2023 · A2779)','MacBook Pro 16 M2 Pro/Max (2023 · A2780)','MacBook Pro 14 M3 (2023)','MacBook Pro 14 M3 Pro/Max (2023)','MacBook Pro 16 M3 Pro/Max (2023)','MacBook Pro 14 M4 (2024)','MacBook Pro 14 M4 Pro/Max (2024)','MacBook Pro 16 M4 Pro/Max (2024)']);

/* ---------- MSI ---------- */
G('MSI',4,['GF63 Thin 8RC','GF63 Thin 9SC','GF63 Thin 10SC','GF63 Thin 11SC','GF63 Thin 11UC','GF63 Thin 12VE','GF65 Thin','GF75 Thin','GL63','GL65 Leopard','GL75 Leopard','GP63 Leopard','GP65 Leopard','GP66 Leopard','GP75 Leopard','GP76 Leopard','GE63 Raider','GE65 Raider','GE73 Raider','GE75 Raider','GS63 Stealth','GS65 Stealth','GS66 Stealth','GS75 Stealth','GV62','GV72','Katana GF66','Katana GF76','Katana 15','Katana 17','Sword 15','Sword 17','Cyborg 15','Cyborg 14','Bravo 15','Bravo 17','Alpha 15','Alpha 17','Crosshair 15','Crosshair 16','Crosshair 17','Pulse GL66','Pulse GL76','Pulse 15','Pulse 17','Thin 15','Thin GF63 12UC','Delta 15']);
G('MSI',3,['Modern 14 B11M','Modern 14 C12M','Modern 14 C13M','Modern 14 B4M','Modern 15 A11M','Modern 15 B12M','Modern 15 B13M','Modern 15 A5M','Prestige 13','Prestige 14','Prestige 15','Prestige 16','Summit E13 Flip','Summit E14','Summit E15','Summit E16 Flip','PS42','PS63','Venture A14']);
G('MSI',5,['Vector GP66','Vector GP76','Vector 16 HX','Vector 17 HX','Raider GE66','Raider GE76','Raider GE68 HX','Raider GE78 HX','Raider 18 HX','Stealth GS66','Stealth GS76','Stealth 14 Studio','Stealth 15M','Stealth 16 Studio','Stealth 17 Studio','Titan GT77 HX','Titan 18 HX','Creator 15','Creator 17','Creator Z16','GT75 Titan','GT76 Titan']);

/* ---------- Microsoft ---------- */
G('Microsoft',4,['Surface Laptop 1','Surface Laptop 2','Surface Laptop 3 13.5','Surface Laptop 3 15','Surface Laptop 4 13.5','Surface Laptop 4 15','Surface Laptop 5 13.5','Surface Laptop 5 15','Surface Laptop 6 13.5','Surface Laptop 6 15','Surface Laptop 7 13.8','Surface Laptop 7 15','Surface Laptop Go','Surface Laptop Go 2','Surface Laptop Go 3','Surface Laptop SE','Surface Pro 3','Surface Pro 4','Surface Pro 5 (2017)','Surface Pro 6','Surface Pro 7','Surface Pro 7+','Surface Pro 8','Surface Pro 9','Surface Pro 10','Surface Pro 11','Surface Pro X','Surface Go','Surface Go 2','Surface Go 3','Surface Go 4']);
G('Microsoft',5,['Surface Book','Surface Book 2 13.5','Surface Book 2 15','Surface Book 3 13.5','Surface Book 3 15','Surface Laptop Studio','Surface Laptop Studio 2']);

/* ---------- Samsung, LG, Huawei, Honor, Xiaomi, Google ---------- */
G('Samsung',3,['Galaxy Book','Galaxy Book Flex','Galaxy Book Ion','Galaxy Book Go','Galaxy Book2','Galaxy Book2 360','Galaxy Book3','Galaxy Book3 360','Galaxy Book4','Galaxy Book4 360','Galaxy Book4 Edge','Notebook 9','Notebook 7','Notebook 5','NP300E5','NP350V5','NP300E4']);
G('Samsung',4,['Galaxy Book Pro','Galaxy Book Pro 360','Galaxy Book2 Pro','Galaxy Book2 Pro 360','Galaxy Book3 Pro','Galaxy Book3 Pro 360','Galaxy Book4 Pro','Galaxy Book4 Pro 360']);
G('Samsung',5,['Galaxy Book3 Ultra','Galaxy Book4 Ultra']);
G('LG',4,['Gram 14 (2019)','Gram 14 (2020)','Gram 14 (2021)','Gram 14 (2022)','Gram 14 (2023)','Gram 15 (2019)','Gram 15 (2020)','Gram 16 (2021)','Gram 16 (2022)','Gram 16 (2023)','Gram 16 (2024)','Gram 17 (2019)','Gram 17 (2021)','Gram 17 (2022)','Gram 17 (2023)','Gram 14 2-in-1','Gram 16 2-in-1','Gram Style 14','Gram Style 16','Ultra PC 15U']);
G('Huawei',3,['MateBook D14 (2020)','MateBook D14 (2021)','MateBook D14 (2022)','MateBook D14 (2023)','MateBook D14 (2024)','MateBook D15 (2020)','MateBook D15 (2021)','MateBook D15 (2022)','MateBook D16','MateBook 13','MateBook 14','MateBook 14s','MateBook 16','MateBook 16s','MateBook E']);
G('Huawei',5,['MateBook X Pro (2018)','MateBook X Pro (2019)','MateBook X Pro (2020)','MateBook X Pro (2021)','MateBook X Pro (2022)','MateBook X Pro (2023)','MateBook X Pro (2024)','MateBook X']);
G('Honor',3,['MagicBook 14','MagicBook 15','MagicBook 14 (2022)','MagicBook 14 (2023)','MagicBook 16','MagicBook Pro 16','MagicBook X14','MagicBook X15','MagicBook X16','MagicBook X14 Pro','MagicBook Art 14']);
G('Xiaomi',3,['RedmiBook 13','RedmiBook 14','RedmiBook 15','RedmiBook 16','Redmi Book Pro 14','Redmi Book Pro 15','Mi Notebook Air 12.5','Mi Notebook Air 13.3','Mi Notebook Pro 15.6','Mi Notebook 14','Mi Notebook Ultra','Xiaomi Book Air 13','Xiaomi Book S','Xiaomi Book Pro 14','Redmi G']);
G('Google',4,['Pixelbook','Pixelbook Go','Chromebook Pixel']);

/* ---------- Gaming & others ---------- */
G('Gigabyte',4,['G5 GD','G5 KC','G5 KD','G5 KE','G5 KF','G5 ME','G5 MF','G6 KF','G6X 9KG','Aorus 5','Aorus 7','Aorus 15G','Aorus 15P','Aorus 15 (2023)','Aorus 16X','Aorus 17','Aorus 17X','Aorus 17G','U4']);
G('Gigabyte',5,['Aero 14','Aero 15','Aero 15 OLED','Aero 16','Aero 17','Aero 14 OLED']);
G('Razer',5,['Blade 14 (2021)','Blade 14 (2022)','Blade 14 (2023)','Blade 14 (2024)','Blade 15 (2018)','Blade 15 (2019)','Blade 15 (2020)','Blade 15 (2021)','Blade 15 (2022)','Blade 15 (2023)','Blade 16','Blade 17','Blade 18','Blade Stealth 13','Book 13']);
G('Toshiba',1,['Satellite C40','Satellite C50','Satellite C55','Satellite C850','Satellite C855','Satellite C640','Satellite C660','Satellite L50','Satellite L55','Satellite L640','Satellite L645','Satellite L650','Satellite L745','Satellite L750','Satellite L840','Satellite L850','Satellite Pro C50','Satellite Pro R50','Satellite Pro C40','Satellite Pro L50','Tecra A40','Tecra A50','Tecra Z40','Tecra C50','Portege Z30','Portege X20W','Portege X30','Dynabook Tecra A40-J','Dynabook Portege X30L','Dynabook Satellite Pro C40-G']);
G('Sony',1,['VAIO E Series SVE14','VAIO E Series SVE15','VAIO Fit 14','VAIO Fit 15','VAIO S Series SVS13','VAIO S Series SVS15','VAIO Pro 13','VAIO T Series SVT13','VAIO T Series SVT14','VAIO VPCEB','VAIO VPCEA','VAIO VPCEH','VAIO VPCEG','VAIO VPCCW','VAIO VPCEE','VAIO SX14','VAIO FE14']);
G('Fujitsu',2,['LifeBook A555','LifeBook A556','LifeBook A557','LifeBook A3510','LifeBook A3511','LifeBook AH544','LifeBook AH532','LifeBook E544','LifeBook E546','LifeBook E548','LifeBook E549','LifeBook E554','LifeBook E556','LifeBook E558','LifeBook E5410','LifeBook E5411','LifeBook E5510','LifeBook E5511','LifeBook U747','LifeBook U748','LifeBook U749','LifeBook U757','LifeBook U758','LifeBook U759','LifeBook U7310','LifeBook U7410','LifeBook U7510','LifeBook U939','LifeBook T937','LifeBook S936','LifeBook S937','LifeBook S938']);
G('Panasonic',4,['Toughbook CF-19','Toughbook CF-31','Toughbook CF-33','Toughbook CF-53','Toughbook CF-54','Toughbook 55','Toughbook FZ-55','Let\'s note CF-SV','Let\'s note CF-LV','Let\'s note CF-SZ']);
G('Infinix',2,['InBook X1','InBook X1 Pro','InBook X1 Slim','InBook X1 Neo','InBook X2','InBook X2 Plus','InBook X2 Slim','InBook X3 Slim','InBook X3 Plus','InBook Y1 Plus','InBook Y1 Plus Neo','InBook Y2 Plus','InBook Air Pro','GT Book']);
G('Tecno',2,['Megabook T1','Megabook S1','Megabook T1 Pro','Megabook K16']);
G('Realme',2,['Book','Book Slim','Book Prime','Book Enhanced']);
G('Chuwi',1,['HeroBook Pro','HeroBook Plus','HeroBook Air','GemiBook','GemiBook Pro','GemiBook X','CoreBook X','CoreBook XPro','LarkBook','MiniBook X','FreeBook','UBook X','AeroBook']);
G('Walton',2,['Tamarind Series','Prelude Series','Passion Series']);
G('Avita',1,['Liber V14','Liber 14','Pura 14','Pura E14','Admiror 14','Essential 14','Satus S102']);
/* ---------- Models that existed on the old laptoppartsbd.com (Lovable) site, kept so every Google link still works ---------- */
G("HP",3,["EliteBook 845 G7", "EliteBook 845 G8", "EliteBook 1040 G4", "ProBook 6470b", "ProBook 6560b", "ZBook 14u G5", "ZBook 15u G5", "Victus 15-fa", "Victus 15-fb", "Victus 16-d", "Omen 15-ce", "Omen 15-dc", "Omen 15-en", "Omen 16-b", "Omen 17-cb", "Envy 13-ad", "Envy 13-ba", "Envy 15-as", "240 G2", "250 G2", "Notebook 15-bs", "Notebook 15-da", "Notebook 14-bs", "Notebook 14-ck", "ZBook Studio G5", "Spectre x360 13-ac", "Spectre x360 13-aw", "Spectre x360 14-ea", "Spectre x360 15-df", "Envy x360 13-ay", "Envy x360 15-ed", "14s-cf", "14s-dq", "14s-fq", "15s-du", "15s-eq", "15s-fq", "15s-gr", "240 G5", "Chromebook 11 G5", "Chromebook 14 G5"]);
G("Dell",3,["Alienware 15 R4","Latitude E6230", "Latitude E6520", "Latitude 5280", "Latitude 7380", "Inspiron 3421", "Inspiron 3442", "Inspiron 3443", "Inspiron 3476", "Inspiron 5370", "Inspiron 5379", "Inspiron 5401", "Inspiron 5402", "Inspiron 5458", "Inspiron 5509", "Vostro 14 3446", "Vostro 15 3558"]);
G("Lenovo",3,["IdeaPad G470", "IdeaPad G480", "IdeaPad G500", "IdeaPad G505", "IdeaPad G580", "IdeaPad Z480", "IdeaPad Z580", "IdeaPad 100-15IBY", "IdeaPad 320-14IKB", "IdeaPad 3 14ITL05", "Legion 5 Pro 16ACH6", "Yoga C740", "ThinkBook 15 G2 ITL", "IdeaPad Slim 3", "IdeaPad Slim 5", "IdeaPad Flex 5 14", "Yoga Slim 7", "Yoga Slim 7 Pro"]);
G("Asus",3,["VivoBook X407", "VivoBook A412", "VivoBook A512", "VivoBook M415", "VivoBook S15 S530", "ZenBook UX410", "TUF Gaming F15 FX507", "ROG Strix G15 G513", "ROG Strix Scar 15", "ROG GL552", "ROG GL553", "ROG GL703", "ExpertBook B9450", "K455"]);
G("Acer",3,["Aspire ES1-411", "Aspire 1 A114", "Aspire 7 A715-41", "Aspire 7 A715-42", "TravelMate P449", "Swift Go 14", "Predator Helios Neo 16", "Predator Triton 300"]);
G("Apple",3,["MacBook Air A3113 M3", "MacBook A1342 White", "MacBook Air A1466 (2012)", "MacBook Air A1466 (2015)", "MacBook Air A1466 (2017)", "MacBook Air A1932 (2018)", "MacBook Air A1932 (2019)"]);
G("MSI",3,["Modern 14", "Modern 15"]);
G("Samsung",3,["NP530U3"]);
G("Huawei",3,["MateBook X Pro", "MateBook Honor MagicBook 14", "MateBook Honor MagicBook 15"]);
G("Xiaomi",3,["RedmiBook Pro 14"]);
G("Walton",3,["Passion BX5800", "Prelude N41", "Tamarind EX510", "Tamarind ZX7", "Karonda KX3", "WKBN14"]);
G("Toshiba-Dynabook",3,["Satellite C650", "Satellite L755", "Tecra A40", "Tecra A50", "Tecra Z40", "Portege Z30", "Portege X30", "Portege R30"]);
G("Fujitsu",3,["Lifebook A544", "Lifebook A574", "Lifebook S935", "Lifebook U727", "Lifebook U937", "Lifebook U938"]);

const REGION={"HP":"us","Dell":"us","Apple":"us","Microsoft":"us","Razer":"us","Google":"us","Asus":"tw","Acer":"tw","MSI":"tw","Gigabyte":"tw","Samsung":"kr","LG":"kr","Toshiba":"jp","Sony":"jp","Fujitsu":"jp","Panasonic":"jp","Walton":"bd"};

const REG={bd:'🇧🇩 বাংলাদেশি',cn:'চাইনিজ',kr:'কোরিয়ান',us:'আমেরিকান',jp:'জাপানি',tw:'তাইওয়ানিজ',eu:'ইউরোপিয়ান',in:'ভারতীয়'};
const regionOf=b=>REGION[b]||'cn';
const PARTS=[
{k:'display',bn:'ডিসপ্লে / স্ক্রিন প্যানেল',en:'Display / LCD / LED Panel',b:6500,s:1,i:'screen',kw:['display','lcd','led','screen','panel','oled','ডিসপ্লে','স্ক্রিন','এলসিডি']},
{k:'keyboard',bn:'কিবোর্ড',en:'Keyboard',b:1800,s:1,i:'kbd',kw:['keyboard','kb','keypad','কিবোর্ড','কী বোর্ড']},
{k:'battery',bn:'ব্যাটারি',en:'Battery',b:3800,s:1,i:'battery',kw:['battery','batt','ব্যাটারি']},
{k:'charger',bn:'চার্জার / অ্যাডাপ্টার',en:'Charger / Power Adapter',b:1700,s:0,i:'plug',kw:['charger','adapter','adaptor','power','চার্জার','অ্যাডাপ্টার','এডাপ্টার']},
{k:'motherboard',bn:'মাদারবোর্ড',en:'Motherboard / Logic Board',b:16000,s:1,i:'chip',nc:1,kw:['motherboard','board','logic','mainboard','মাদারবোর্ড','বোর্ড']},
{k:'hinges',bn:'হিঞ্জ (কব্জা)',en:'Hinge Set',b:900,s:0,i:'hinge',kw:['hinge','hinges','হিঞ্জ','হিন্জ','কব্জা']},
{k:'top-cover',bn:'টপ কভার (A প্যানেল)',en:'Top Cover / A Panel',b:2600,s:1,i:'frame',kw:['top','cover','a-panel','lid','back cover','টপ','কভার']},
{k:'bottom-base',bn:'বটম কেস (D প্যানেল)',en:'Bottom Case / D Panel',b:2200,s:1,i:'frame',kw:['bottom','base','d-panel','বটম','নিচের কভার']},
{k:'palmrest',bn:'পামরেস্ট (C প্যানেল)',en:'Palmrest / C Panel',b:3200,s:1,i:'frame',kw:['palmrest','palm','c-panel','পামরেস্ট']},
{k:'touchpad',bn:'টাচপ্যাড',en:'Touchpad / Trackpad',b:1600,s:1,i:'tray',kw:['touchpad','trackpad','mousepad','টাচপ্যাড','মাউসপ্যাড']},
{k:'cooling-fan',bn:'কুলিং ফ্যান',en:'Cooling Fan / Heatsink',b:1100,s:0,i:'fan',kw:['fan','cooling','heatsink','ফ্যান','কুলিং','গরম']},
{k:'dc-jack',bn:'চার্জিং পোর্ট / DC জ্যাক',en:'DC Jack / Charging Port',b:450,s:0,i:'port',kw:['dc','jack','charging','port','usb-c','চার্জিং','পোর্ট','জ্যাক']},
{k:'ioboard',bn:'USB / IO বোর্ড',en:'USB / IO Board',b:1400,s:0,i:'port',kw:['usb','io','io-board','ইউএসবি']},
{k:'wifi-card',bn:'ওয়াইফাই কার্ড',en:'WiFi / Wireless Card',b:950,s:0,i:'wifi',kw:['wifi','wireless','wlan','bluetooth','ওয়াইফাই']},
{k:'webcam',bn:'ওয়েবক্যাম',en:'Webcam / Camera',b:900,s:0,i:'cam',kw:['webcam','camera','cam','ক্যামেরা','ওয়েবক্যাম']},
{k:'speaker',bn:'স্পিকার',en:'Speaker Set',b:800,s:0,i:'spk',kw:['speaker','sound','audio','স্পিকার','সাউন্ড']},
{k:'lcdcable',bn:'ডিসপ্লে কেবল (LVDS/EDP)',en:'Display Cable (LVDS / eDP)',b:650,s:0,i:'flex',kw:['cable','lvds','edp','flex','কেবল','ক্যাবল']},
{k:'bezel',bn:'স্ক্রিন বেজেল (B প্যানেল)',en:'Screen Bezel / B Panel',b:950,s:1,i:'screen',kw:['bezel','b-panel','বেজেল']}
];
const COND=[
{k:'no',bn:'নতুন · অরিজিনাল',m:1,w:'৬ মাস ওয়ারেন্টি',cls:'new'},
{k:'nc',bn:'নতুন · কপি / OEM',m:.55,w:'৭ দিন রিপ্লেসমেন্ট',cls:'copy'},
{k:'us',bn:'ইউজড · অরিজিনাল',m:.55,w:'৭ দিন চেকিং ওয়ারেন্টি',cls:'used'}
];
const SELLERS=[
{n:'ল্যাপটপ কেয়ার পয়েন্ট',a:'মাল্টিপ্ল্যান সেন্টার, এলিফ্যান্ট রোড, ঢাকা'},{n:'নোটবুক সলিউশন',a:'আইডিবি ভবন, আগারগাঁও, ঢাকা'},
{n:'টেক রিপেয়ার হাব',a:'বসুন্ধরা সিটি, ঢাকা'},{n:'চট্টগ্রাম ল্যাপটপ পার্টস',a:'চট্টগ্রাম'},
{n:'সিলেট নোটবুক সেন্টার',a:'জিন্দাবাজার, সিলেট'},{n:'রাজশাহী কম্পিউটার জোন',a:'সাহেব বাজার, রাজশাহী'},
{n:'খুলনা ল্যাপটপ হাউস',a:'খুলনা'},{n:'গাজীপুর টেক কর্নার',a:'চৌরাস্তা, গাজীপুর'},
{n:'ল্যাপটপ ডক্টর বিডি',a:'যমুনা ফিউচার পার্ক, ঢাকা'},{n:'নোটবুক স্পেয়ারস',a:'মাল্টিপ্ল্যান সেন্টার, ঢাকা'}
];
const TIER=['','বেসিক','বাজেট','মিডরেঞ্জ','আপার-মিড','প্রিমিয়াম'];
const POPULAR=['hp-15s','dell-inspiron-15-3520','lenovo-ideapad-3-15itl6','asus-vivobook-x515','acer-aspire-3-a315-58','apple-macbook-air-m1-2020-a2337','lenovo-thinkpad-t480','hp-elitebook-840-g5','dell-latitude-5420','hp-victus-15-15-fa','asus-tuf-gaming-fx506','lenovo-legion-5-15ach6'];
/* universal (spec-based) parts: work across many laptops */
const UNIV=[
{g:'RAM',i:'ram',items:[['4GB DDR3L 1600 SODIMM',900,500],['8GB DDR3L 1600 SODIMM',1500,900],['4GB DDR4 2666 SODIMM',1500,850],['8GB DDR4 3200 SODIMM',2600,1600],['16GB DDR4 3200 SODIMM',4800,3000],['32GB DDR4 3200 SODIMM',9500,6000],['8GB DDR5 4800 SODIMM',3200,2200],['16GB DDR5 5600 SODIMM',5800,4000]]},
{g:'SSD',i:'ssd',items:[['128GB SATA 2.5" SSD',1500,900],['256GB SATA 2.5" SSD',2300,1400],['512GB SATA 2.5" SSD',3800,2400],['256GB NVMe M.2 SSD',2600,1600],['512GB NVMe M.2 SSD',4200,2700],['1TB NVMe M.2 SSD',7500,5000],['2TB NVMe M.2 SSD',14500,10000]]},
{g:'HDD',i:'ssd',items:[['500GB 2.5" SATA HDD',1800,900],['1TB 2.5" SATA HDD',3500,1800]]},
{g:'অ্যাডাপ্টার',i:'plug',items:[['65W Universal Adapter (একাধিক পিন)',1400,0],['HP 65W Blue/Smart Pin',1600,900],['Dell 65W Small Pin',1600,900],['Lenovo 65W Square (USB-type) Pin',1500,850],['Lenovo 65W USB-C',2000,1200],['Asus 65W Small Pin',1500,850],['Acer 65W Yellow Pin',1500,850],['90W Universal Gaming Adapter',2200,0],['Apple 67W USB-C',4500,2800],['USB-C 65W GaN (সব USB-C ল্যাপটপে)',2500,0]]},
{g:'অন্যান্য',i:'chip',items:[['Intel AX200 WiFi 6 + Bluetooth Card',1500,900],['Intel 9560 AC WiFi Card',1100,600],['CMOS / RTC Battery',250,0],['থার্মাল পেস্ট (Arctic MX-4)',600,0],['ল্যাপটপ কুলিং প্যাড',1300,700],['M.2 NVMe Enclosure (USB-C)',1600,0],['2.5" SSD/HDD Caddy',450,0]]}
];

/* ===================== HELPERS ===================== */
const $=s=>document.querySelector(s);
const bnD='০১২৩৪৫৬৭৮৯';
const bn=x=>String(x).replace(/\d/g,d=>bnD[d]);
const en=x=>String(x).replace(/[০-৯]/g,d=>bnD.indexOf(d));
const tk=n=>'৳'+bn(Math.round(n).toLocaleString('en-IN'));
const slug=s=>s.toLowerCase().replace(/\+/g,'-plus').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function h(s){let x=2166136261;for(let i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,16777619)}return x>>>0}
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const IC={
kbd:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
fan:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 10c0-3 1-5 3-5M14 12c3 0 5 1 5 3M12 14c0 3-1 5-3 5M10 12c-3 0-5-1-5-3"/>',
hinge:'<rect x="3" y="9" width="18" height="6" rx="3"/><path d="M8 9v6M16 9v6"/>',
wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',
ram:'<rect x="2" y="7" width="20" height="10" rx="1"/><path d="M6 10v4M10 10v4M14 10v4M18 10v4M5 17v2M19 17v2"/>',
ssd:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="15" r="1.5"/><path d="M12 8h5"/>',
screen:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M10 19h4"/>',
battery:'<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M10 2h4M12 9l-2 4h4l-2 4"/>',
cam:'<circle cx="12" cy="13" r="4"/><path d="M4 8h3l2-3h6l2 3h3v12H4z"/>',
port:'<rect x="5" y="9" width="14" height="6" rx="3"/><path d="M12 15v6M12 3v6"/>',
chip:'<rect x="7" y="7" width="10" height="10" rx="1"/><path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"/>',
spk:'<path d="M5 9h3l5-4v14l-5-4H5z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4"/>',
frame:'<rect x="6" y="2" width="12" height="20" rx="3"/><rect x="9" y="5" width="6" height="14" rx="1"/>',
flex:'<path d="M4 6h6v4h4v4h6M4 18h6"/><circle cx="4" cy="6" r="1.5"/><circle cx="20" cy="14" r="1.5"/>',
fp:'<path d="M12 4a7 7 0 0 0-7 7v3M19 14v-3a7 7 0 0 0-3-5.7M9 21v-6a3 3 0 0 1 6 0v3M12 15v6"/>',
plug:'<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/>',
tray:'<rect x="3" y="9" width="18" height="6" rx="2"/><circle cx="7" cy="12" r="1"/><path d="M11 11h7v2h-7z"/>',
vib:'<rect x="8" y="6" width="8" height="12" rx="2"/><path d="M4 9v6M20 9v6M2 11v2M22 11v2"/>'
};
const WA='8801974585757', MAIL='info@laptoppartsbd.com';
const waLink=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
const mailLink=(s,t)=>'mailto:'+MAIL+'?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(t);
let fitPref=false;
const ST=!!window.PB_STATIC;
function pathFor(hs){
  if(hs===''||hs==='home')return '/';if(hs==='brands')return '/brands/';if(hs==='cats')return '/category/';if(hs==='finder')return '/finder/';if(hs==='request')return '/request/';if(hs==='contact')return '/contact/';if(hs.startsWith('info-'))return '/'+hs.slice(5)+'/';if(hs==='cart')return '/cart/';if(hs==='sell')return '/sell/';if(hs==='az')return '/models/';if(hs==='univ')return '/universal/';if(['login','register','account','admin'].includes(hs))return '/'+hs+'/';if(hs==='help')return '/#help';if(hs==='search')return '#search';
  if(hs.startsWith('brand-'))return '/brands/'+hs.slice(6)+'/';if(hs.startsWith('model-'))return '/'+hs.slice(6)+'/';if(hs.startsWith('cat-'))return '/category/'+hs.slice(4)+'/';
  if(hs.startsWith('item-')){const [a,b]=hs.slice(5).split('--');return '/parts/'+a+'/'+b+'/'}return null}
function routeFromPath(){const p=location.pathname.replace(/^\/+|\/+$/g,'').replace(/index\.html$/,'');if(!p)return '';const g=p.split('/');
  if(g[0]==='brands'&&g[1])return 'brand-'+(g[1]==='toshiba-dynabook'?'toshiba':g[1]);if(g[0]==='brands')return 'brands';if(g[0]==='category'){if(!g[1])return 'cats';if(g[1]==='ram'||g[1]==='ssd')return 'univ';return 'cat-'+g[1]}
  if(g[0]==='parts'&&g[1]){const ms=resolveSlug(g[1]);if(ms&&ms!==g[1]&&g[2]){try{history.replaceState(null,'','/parts/'+ms+'/'+g[2]+'/')}catch(e){}}return g[2]?'item-'+(ms||g[1])+'--'+g[2]:'model-'+(ms||g[1])}
  if(['finder','request','cart','contact'].includes(g[0]))return g[0];if(['about','privacy-policy','terms','return-policy'].includes(g[0]))return 'info-'+g[0];if(g[0]==='models')return 'az';if(g[0]==='universal')return 'univ';
  if(['sell','login','register','account','admin'].includes(g[0]))return g[0];if(g[1])return 'item-'+g[0]+'--'+g[1];const ms=resolveSlug(g[0]);return 'model-'+(ms||g[0])}
function go(hs){if(ST&&hs!=='search')location.href=pathFor(hs);else if(location.hash==='#'+hs)route();else location.hash=hs}
function fixLinks(root){if(!ST)return;(root||document).querySelectorAll('a[href^="#"]').forEach(a=>{const hs=a.getAttribute('href').slice(1);if(hs==='buy')return;const u=pathFor(hs);if(u)a.setAttribute('href',u)})}
const MCOL=[['#1f2937','#4b5563'],['#1e3a8a','#3b82f6'],['#334155','#94a3b8'],['#c0c7d1','#f1f5f9'],['#0f172a','#334155'],['#7c2d12','#c2410c'],['#115e59','#2dd4bf'],['#4c1d95','#8b5cf6'],['#9f1239','#fb7185'],['#3f3f46','#a1a1aa']];
function modelArt(m){
  const s=h(m.slug),ci=s%MCOL.length,[c1,c2]=MCOL[ci],gid='la'+ci,light=ci===3;
  return `<svg viewBox="0 0 100 70" role="img" aria-label="${esc(m.full)}"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c2}"/><stop offset="1" stop-color="${c1}"/></linearGradient><linearGradient id="lsc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b82f6"/><stop offset="1" stop-color="#0b1f5c"/></linearGradient></defs>
  <rect x="11" y="3" width="78" height="50" rx="4" fill="url(#${gid})"/><rect x="15" y="7" width="70" height="42" rx="2" fill="url(#lsc)"/><path d="M15 40 L52 7 L70 7 L33 49 L15 49Z" fill="#fff" opacity=".08"/>
  <text x="50" y="31" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="8" fill="#fff" opacity=".9">${esc(m.brand.toUpperCase())}</text>
  <path d="M3 54 L97 54 L100 62 Q100 64 98 64 L2 64 Q0 64 0 62Z" fill="${light?'#cbd5e1':'url(#'+gid+')'}"/><rect x="42" y="54" width="16" height="2.5" rx="1" fill="rgba(0,0,0,.25)"/></svg>`;
}
const mimg=m=>{const u=imgSrc('model-'+m.slug);return `<span class="mimg">${modelArt(m)}${u?`<img src="${u}" alt="${esc(m.full)}" loading="lazy" onerror="this.remove()">`:ST?`<img src="/assets/models/${m.slug}.webp" alt="${esc(m.full)}" loading="lazy" onerror="this.remove()">`:''}</span>`};
const brandMark=(b,st='')=>{const u=imgSrc('brand-'+b.slug);return `<span class="bav" style="background:${b.c};${st}">${esc(b.name.slice(0,2).toUpperCase())}${u?`<img src="${u}" alt="${esc(b.name)} logo" loading="lazy" onerror="this.remove()">`:ST?`<img src="/assets/brands/${b.slug}.png" alt="${esc(b.name)} logo" loading="lazy" onerror="this.remove()">`:''}</span>`};
function setMeta(title,desc,ld){
  document.title=title;
  let md=document.querySelector('meta[name=description]');if(md)md.setAttribute('content',desc);
  document.querySelectorAll('meta[property="og:title"]').forEach(x=>x.setAttribute('content',title));
  document.querySelectorAll('meta[property="og:description"]').forEach(x=>x.setAttribute('content',desc));
  const l=document.getElementById('ld-page');if(l)l.textContent=ld?JSON.stringify(ld):'';
}
function productLD(m,p){const os=offers(m,p);return {"@context":"https://schema.org","@type":"Product","name":m.full+' '+p.en,"alternateName":m.full+' '+p.bn,"category":'Laptop Parts > '+p.en,"brand":{"@type":"Brand","name":m.brand},"sku":'LP-'+(h(m.slug+p.k)%90000+10000),"description":`${m.full} ${p.en} (${p.bn}) - original, copy and used options with warranty. Cash on delivery all over Bangladesh.`,"offers":{"@type":"AggregateOffer","priceCurrency":"BDT","lowPrice":Math.min(...os.map(o=>o.price)),"highPrice":Math.max(...os.map(o=>o.price)),"offerCount":os.length,"availability":os.some(o=>o.stock)?"https://schema.org/InStock":"https://schema.org/OutOfStock","seller":{"@type":"Organization","name":"LaptopParts BD"}}}}
const itemHref=(m,p)=>'#item-'+m.slug+'--'+p.k;
const SYM={
display:['স্ক্রিন ফেটে গেছে বা ভেঙে গেছে','স্ক্রিনে লাইন, কালো দাগ বা ঝিলমিল','ল্যাপটপ চলে কিন্তু ডিসপ্লে আসে না','আলো খুব কম, ছবি অন্ধকার দেখায়'],
keyboard:['কিছু কী কাজ করে না','কী নিজে নিজে চাপ পড়ে বা টাইপ ভুল আসে','কিবোর্ডে পানি/চা পড়েছিল','কী-ক্যাপ উঠে গেছে বা ভেঙে গেছে'],
battery:['চার্জ খুব দ্রুত শেষ হয়ে যায়','চার্জার খুললেই ল্যাপটপ বন্ধ হয়ে যায়','ব্যাটারি ফুলে টাচপ্যাড/বডি উঁচু হয়ে গেছে','“Plugged in, not charging” দেখায়'],
'charger':['চার্জার লাগালে চার্জ হয় না','চার্জার খুব গরম হয়','কেবল কেটে গেছে বা পিন ঢিলা','আসল চার্জার হারিয়ে গেছে'],
motherboard:['ল্যাপটপ একদম চালু হয় না (ডেড)','পাওয়ার লাইট জ্বলে কিন্তু ডিসপ্লে আসে না','পানি পড়ে নষ্ট হয়ে গেছে','বারবার রিস্টার্ট বা হ্যাং হয়'],
'hinges':['ডালা খুলতে-বন্ধ করতে কটকট শব্দ','হিঞ্জ ভেঙে গেছে, স্ক্রিন ঢিলা','বডির কোণা ফেটে যাচ্ছে'],
'top-cover':['ডালার পেছনের কভার ফেটে গেছে','কভারে দাগ বা রং উঠে গেছে','হিঞ্জের জায়গা ভেঙে গেছে'],
'bottom-base':['নিচের কভার ভাঙা বা স্ক্রু হোল ফেটে গেছে','রাবার ফিট হারিয়ে গেছে','কভার ঠিকমতো বসে না'],
palmrest:['কিবোর্ডের পাশের বডি ফেটে গেছে','পামরেস্টে দাগ, রং উঠে গেছে','হিঞ্জের জায়গা ভেঙে গেছে'],
touchpad:['টাচপ্যাড কাজ করে না','ক্লিক আটকে থাকে বা কাজ করে না','কার্সার নিজে নিজে নড়ে'],
'cooling-fan':['ল্যাপটপ অনেক গরম হয়','ফ্যানে জোরে শব্দ হয়','গরম হয়ে নিজে নিজে বন্ধ হয়ে যায়','গেম/কাজের সময় খুব স্লো হয়ে যায়'],
'dc-jack':['চার্জার নাড়ালে চার্জ আসে-যায়','চার্জিং পোর্ট ঢিলা বা ভেঙে গেছে','চার্জ লাইট জ্বলে না'],
ioboard:['USB পোর্ট কাজ করে না','হেডল্যাপটপ জ্যাক কাজ করে না','কার্ড রিডার কাজ করে না'],
'wifi-card':['ওয়াইফাই খুঁজে পায় না','ইন্টারনেট বারবার কেটে যায়','ব্লুটুথ কাজ করে না'],
webcam:['ক্যামেরা চালু হয় না','ভিডিও কলে ছবি ঝাপসা আসে','“No camera found” দেখায়'],
speaker:['শব্দ খুব কম বা ফাটা ফাটা','একপাশের স্পিকারে শব্দ নেই','কোনো শব্দই আসে না'],
lcdcable:['ডালা নাড়ালে ডিসপ্লে ঝিলমিল করে','স্ক্রিনে লাইন আসে-যায়','কিছুক্ষণ পর ডিসপ্লে চলে যায়'],
bezel:['স্ক্রিনের চারপাশের ফ্রেম ভেঙে গেছে','বেজেল ঢিলা হয়ে উঠে আসছে']
};
const symFor=p=>SYM[p.k]||[p.bn+' ঠিকমতো কাজ করছে না','ভেঙে গেছে বা ক্ষতিগ্রস্ত'];
const HL={screen:[150,90],kbd:[150,190],battery:[150,90],chip:[150,90],fan:[150,90],hinge:[78,163],frame:[150,90],tray:[150,213],port:[10,195],wifi:[150,90],cam:[150,27],spk:[52,212],flex:[150,150],plug:[150,90],ram:[150,90],ssd:[150,90]};
function phoneSVG(p){
  const k=p.k,t=p.i,R='#ea580c';
  const xray=['battery','motherboard','fan','wifi','ioboard','bottom-base'].includes(k);
  let [x,y]=HL[t]||[150,90];
  if(k==='top-cover'||k==='bezel'){x=150;y=90}
  let scr=`<rect x="48" y="30" width="204" height="120" rx="4" fill="url(#lgS)"/><path d="M48 120 L150 30 L210 30 L80 150 L48 150Z" fill="#fff" opacity=".07"/>`;
  if(xray){scr=`<rect x="48" y="30" width="204" height="120" rx="4" fill="#dde5f3"/>
   <rect x="60" y="40" width="110" height="46" rx="5" fill="${k==='battery'?'#1d4ed8':'#94a3b8'}" ${k==='battery'?`stroke="${R}" stroke-width="3"`:''}/><text x="115" y="68" text-anchor="middle" font-family="Inter,Arial" font-weight="700" font-size="13" fill="#fff">BATTERY</text>
   <rect x="60" y="94" width="120" height="48" rx="5" fill="${k==='motherboard'?'#2e7d5b':'#7c9a8c'}" ${k==='motherboard'?`stroke="${R}" stroke-width="3"`:''}/><rect x="110" y="104" width="26" height="26" rx="3" fill="#14213d"/>
   <circle cx="215" cy="70" r="26" fill="${k==='cooling-fan'?'#334155':'#64748b'}" ${k==='cooling-fan'?`stroke="${R}" stroke-width="3"`:''}/><path d="M215 70 l0 -20 a10 10 0 0 1 10 10z M215 70 l18 8 a10 10 0 0 1-12 6z M215 70 l-18 8 a10 10 0 0 1 2-14z" fill="#cbd5e1"/>
   <rect x="190" y="110" width="44" height="18" rx="3" fill="${k==='wifi-card'?'#475569':'#94a3b8'}" ${k==='wifi-card'?`stroke="${R}" stroke-width="3"`:''}/><rect x="238" y="96" width="10" height="44" rx="2" fill="${k==='ioboard'?'#475569':'#94a3b8'}" ${k==='ioboard'?`stroke="${R}" stroke-width="3"`:''}/>
   ${k==='bottom-base'?`<rect x="50" y="32" width="200" height="116" rx="4" fill="none" stroke="${R}" stroke-width="3.5" stroke-dasharray="9 7"/>`:''}`;
   [x,y]={battery:[115,63],motherboard:[123,117],'cooling-fan':[215,70],'wifi-card':[212,119],ioboard:[243,118],'bottom-base':[150,90]}[k];}
  let extra='';
  if(k==='display')extra=`<rect x="48" y="30" width="204" height="120" rx="4" fill="none" stroke="${R}" stroke-width="3.5" stroke-dasharray="9 7"/>`;
  if(k==='bezel')extra=`<rect x="40" y="22" width="220" height="136" rx="8" fill="none" stroke="${R}" stroke-width="3.5" stroke-dasharray="9 7"/><rect x="48" y="30" width="204" height="120" rx="4" fill="none" stroke="#fff" stroke-width="1" opacity=".3"/>`;
  if(k==='top-cover')extra=`<rect x="36" y="18" width="228" height="144" rx="10" fill="none" stroke="${R}" stroke-width="4" stroke-dasharray="10 7"/>`;
  if(k==='keyboard')extra=`<rect x="44" y="171" width="212" height="34" rx="4" fill="none" stroke="${R}" stroke-width="3.5" stroke-dasharray="8 6"/>`;
  if(k==='touchpad')extra=`<rect x="120" y="207" width="60" height="14" rx="3" fill="none" stroke="${R}" stroke-width="3"/>`;
  if(k==='palmrest')extra=`<path d="M22 168 L278 168 L296 226 L4 226Z" fill="none" stroke="${R}" stroke-width="3.5" stroke-dasharray="9 7"/>`;
  if(k==='hinges')extra=`<rect x="64" y="157" width="28" height="12" rx="4" fill="${R}"/><rect x="208" y="157" width="28" height="12" rx="4" fill="${R}"/>`;
  if(k==='speaker')extra=`<g fill="${R}">${[0,1,2,3].map(i=>`<circle cx="${40+i*7}" cy="212" r="2"/><circle cx="${240+i*7}" cy="212" r="2"/>`).join('')}</g>`;
  if(k==='dc-jack')extra=`<rect x="2" y="190" width="12" height="9" rx="2" fill="${R}"/>`;
  if(k==='lcdcable'){extra=`<path d="M150 150 L150 165" stroke="${R}" stroke-width="5"/>`;y=157}
  if(k==='charger')extra=`<g transform="translate(232 208)"><rect width="56" height="30" rx="6" fill="#1f2937" stroke="${R}" stroke-width="3"/><path d="M0 15 C-30 15 -40 -5 -60 -15" stroke="#1f2937" stroke-width="4" fill="none"/></g>`;
  const keys=[];for(let r=0;r<4;r++)for(let c=0;c<14;c++)keys.push(`<rect x="${50+c*14.3}" y="${174+r*7.6}" width="12" height="5.6" rx="1.2" fill="#334155"/>`);
  return `<svg class="ph" viewBox="0 0 300 250" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="lgS" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#60a5fa"/><stop offset=".55" stop-color="#1d4ed8"/><stop offset="1" stop-color="#0b1f5c"/></linearGradient></defs>
  <ellipse cx="150" cy="238" rx="140" ry="8" fill="#000" opacity=".12"/>
  <rect x="40" y="22" width="220" height="136" rx="8" fill="#1e293b"/>
  ${scr}<circle cx="150" cy="26" r="2.4" fill="#475569"/>
  <path d="M22 160 L278 160 L298 228 L2 228Z" fill="#cbd5e1"/><path d="M22 160 L278 160 L280 166 L20 166Z" fill="#94a3b8"/>
  ${keys.join('')}<rect x="120" y="207" width="60" height="14" rx="3" fill="#b6c2d1"/>
  ${extra}
  <circle class="pl" cx="${x}" cy="${y}" r="14" fill="none" stroke="${R}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="6" fill="${R}"/>
  </svg>`;
}
const FE=(f,n)=>f.querySelector('[name="'+n+'"]');
const FV=(f,n)=>(f.querySelector('[name="'+n+'"]:checked')||{}).value;
const icon=k=>`<svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${IC[k]||IC.chip}</svg>`;

/* build model index */
/* old laptoppartsbd.com URL slugs: keep them so links indexed by Google keep working */
const SLUG_FIX={"hp-elitebook-x360-1030-g2":"hp-elitebook-1030-g2","hp-240-g4":"hp-2xx-series-240-g4","hp-240-g6":"hp-2xx-series-240-g6","hp-240-g7":"hp-2xx-series-240-g7","hp-240-g8":"hp-2xx-series-240-g8","hp-245-g7":"hp-2xx-series-245-g7","hp-250-g4":"hp-2xx-series-250-g4","hp-250-g5":"hp-2xx-series-250-g5","hp-250-g6":"hp-2xx-series-250-g6","hp-250-g7":"hp-2xx-series-250-g7","hp-250-g8":"hp-2xx-series-250-g8","hp-255-g7":"hp-2xx-series-255-g7","hp-255-g6":"hp-chromebook-11-g6","dell-inspiron-14-3467":"dell-inspiron-3467","dell-inspiron-14-3480":"dell-inspiron-3480","dell-inspiron-14-3493":"dell-inspiron-3493","dell-inspiron-15-3501":"dell-inspiron-3501","dell-inspiron-15-3502":"dell-inspiron-3502","dell-inspiron-15-3511":"dell-inspiron-3511","dell-inspiron-15-3520":"dell-inspiron-3520","dell-inspiron-15-3542":"dell-inspiron-3542","dell-inspiron-15-3543":"dell-inspiron-3543","dell-inspiron-15-3567":"dell-inspiron-3567","dell-inspiron-15-3576":"dell-inspiron-3576","dell-inspiron-15-3580":"dell-inspiron-3580","dell-inspiron-15-3593":"dell-inspiron-3593","dell-inspiron-14-5410":"dell-inspiron-5410","dell-inspiron-14-5420":"dell-inspiron-5420","dell-inspiron-14-5482":"dell-inspiron-5482","dell-inspiron-14-5491":"dell-inspiron-5491","dell-inspiron-15-5502":"dell-inspiron-5502","dell-inspiron-15-5559":"dell-inspiron-5559","dell-inspiron-15-5567":"dell-inspiron-5567","dell-inspiron-15-5570":"dell-inspiron-5570","dell-inspiron-15-5584":"dell-inspiron-5584","dell-inspiron-15-7373":"dell-inspiron-7373","dell-inspiron-14-7472":"dell-inspiron-7472","dell-inspiron-15-7570":"dell-inspiron-7570","dell-g3-15-3579":"dell-g-series-g3-3579","dell-g3-15-3590":"dell-g-series-g3-3590","dell-g5-15-5587":"dell-g-series-g5-5587","dell-g5-15-5590":"dell-g-series-g5-5590","dell-g15-5510":"dell-g-series-g15-5510","dell-g15-5511":"dell-g-series-g15-5511","dell-g15-5515":"dell-g-series-g15-5515","dell-g15-5520":"dell-g-series-g15-5520","dell-g16-7620":"dell-g-series-g16-7620","lenovo-thinkpad-t420":"lenovo-thinkpad-t-t420","lenovo-thinkpad-t430":"lenovo-thinkpad-t-t430","lenovo-thinkpad-t440":"lenovo-thinkpad-t-t440","lenovo-thinkpad-t440p":"lenovo-thinkpad-t-t440p","lenovo-thinkpad-t440s":"lenovo-thinkpad-t-t440s","lenovo-thinkpad-t450":"lenovo-thinkpad-t-t450","lenovo-thinkpad-t450s":"lenovo-thinkpad-t-t450s","lenovo-thinkpad-t460":"lenovo-thinkpad-t-t460","lenovo-thinkpad-t460p":"lenovo-thinkpad-t-t460p","lenovo-thinkpad-t460s":"lenovo-thinkpad-t-t460s","lenovo-thinkpad-t470":"lenovo-thinkpad-t-t470","lenovo-thinkpad-t470p":"lenovo-thinkpad-t-t470p","lenovo-thinkpad-t470s":"lenovo-thinkpad-t-t470s","lenovo-thinkpad-t480":"lenovo-thinkpad-t-t480","lenovo-thinkpad-t480s":"lenovo-thinkpad-t-t480s","lenovo-thinkpad-t490":"lenovo-thinkpad-t-t490","lenovo-thinkpad-t490s":"lenovo-thinkpad-t-t490s","lenovo-thinkpad-t495":"lenovo-thinkpad-t-t495","lenovo-thinkpad-t14-gen-1":"lenovo-thinkpad-t-t14-gen-1","lenovo-thinkpad-t14-gen-2":"lenovo-thinkpad-t-t14-gen-2","lenovo-thinkpad-t14s-gen-1":"lenovo-thinkpad-t-t14s-gen-1","lenovo-thinkpad-t570":"lenovo-thinkpad-t-t570","lenovo-thinkpad-t580":"lenovo-thinkpad-t-t580","lenovo-thinkpad-t15-gen-1":"lenovo-thinkpad-t-t15-gen-1","lenovo-thinkpad-x220":"lenovo-thinkpad-x-x220","lenovo-thinkpad-x230":"lenovo-thinkpad-x-x230","lenovo-thinkpad-x240":"lenovo-thinkpad-x-x240","lenovo-thinkpad-x250":"lenovo-thinkpad-x-x250","lenovo-thinkpad-x260":"lenovo-thinkpad-x-x260","lenovo-thinkpad-x270":"lenovo-thinkpad-x-x270","lenovo-thinkpad-x280":"lenovo-thinkpad-x-x280","lenovo-thinkpad-x390":"lenovo-thinkpad-x-x390","lenovo-thinkpad-x395":"lenovo-thinkpad-x-x395","lenovo-thinkpad-x13-gen-1":"lenovo-thinkpad-x-x13-gen-1","lenovo-thinkpad-x1-carbon-gen-3":"lenovo-thinkpad-x-x1-carbon-gen-3","lenovo-thinkpad-x1-carbon-gen-4":"lenovo-thinkpad-x-x1-carbon-gen-4","lenovo-thinkpad-x1-carbon-gen-5":"lenovo-thinkpad-x-x1-carbon-gen-5","lenovo-thinkpad-x1-carbon-gen-6":"lenovo-thinkpad-x-x1-carbon-gen-6","lenovo-thinkpad-x1-carbon-gen-7":"lenovo-thinkpad-x-x1-carbon-gen-7","lenovo-thinkpad-x1-carbon-gen-8":"lenovo-thinkpad-x-x1-carbon-gen-8","lenovo-thinkpad-x1-yoga-gen-3":"lenovo-thinkpad-x-x1-yoga-gen-3","lenovo-thinkpad-l440":"lenovo-thinkpad-l-l440","lenovo-thinkpad-l450":"lenovo-thinkpad-l-l450","lenovo-thinkpad-l460":"lenovo-thinkpad-l-l460","lenovo-thinkpad-l470":"lenovo-thinkpad-l-l470","lenovo-thinkpad-l480":"lenovo-thinkpad-l-l480","lenovo-thinkpad-l490":"lenovo-thinkpad-l-l490","lenovo-thinkpad-l14-gen-1":"lenovo-thinkpad-l-l14-gen-1","lenovo-thinkpad-l540":"lenovo-thinkpad-l-l540","lenovo-thinkpad-l560":"lenovo-thinkpad-l-l560","lenovo-thinkpad-l580":"lenovo-thinkpad-l-l580","lenovo-thinkpad-e440":"lenovo-thinkpad-e-e440","lenovo-thinkpad-e450":"lenovo-thinkpad-e-e450","lenovo-thinkpad-e460":"lenovo-thinkpad-e-e460","lenovo-thinkpad-e470":"lenovo-thinkpad-e-e470","lenovo-thinkpad-e480":"lenovo-thinkpad-e-e480","lenovo-thinkpad-e490":"lenovo-thinkpad-e-e490","lenovo-thinkpad-e14-gen-2":"lenovo-thinkpad-e-e14-gen-2","lenovo-thinkpad-e14-gen-3":"lenovo-thinkpad-e-e14-gen-3","lenovo-thinkpad-e15-gen-3":"lenovo-thinkpad-e-e15","lenovo-thinkpad-e550":"lenovo-thinkpad-e-e550","lenovo-thinkpad-e570":"lenovo-thinkpad-e-e570","lenovo-thinkpad-e580":"lenovo-thinkpad-e-e580","lenovo-ideapad-l340-15irh-gaming":"lenovo-ideapad-l340-15irh","lenovo-ideapad-flex-5-14itl05":"lenovo-ideapad-5-14itl05","lenovo-yoga-520":"lenovo-yoga-520-14","lenovo-yoga-530":"lenovo-yoga-530-14","lenovo-yoga-720":"lenovo-yoga-720-13","lenovo-yoga-730":"lenovo-yoga-730-13","asus-vivobook-e410":"asus-vivobook-go-14-e410","asus-vivobook-e510":"asus-vivobook-go-15-e510","asus-zenbook-14-ux425":"asus-zenbook-ux425","asus-zenbook-13-ux325":"asus-zenbook-ux325","asus-zenbook-flip-13-ux363":"asus-zenbook-ux363","asus-tuf-dash-f15-fx516":"asus-tuf-gaming-dash-f15","asus-rog-zephyrus-g14-ga402":"asus-rog-zephyrus-g14","asus-rog-zephyrus-g15-ga502":"asus-rog-zephyrus-g15","asus-rog-flow-x13-gv301":"asus-rog-flow-x13","asus-x453":"asus-x-k-series-x453","asus-x455":"asus-x-k-series-x455","asus-x550":"asus-x-k-series-x550","asus-k401":"asus-x-k-series-k401","acer-aspire-3-a314-21":"acer-aspire-a314-21","acer-aspire-3-a314-22":"acer-aspire-a314-22","acer-aspire-3-a314-35":"acer-aspire-a314-35","acer-extensa-ex215-51":"acer-extensa-15-ex215-51","acer-extensa-ex215-52":"acer-extensa-15-ex215-52","acer-extensa-ex215-54":"acer-extensa-15-ex215-54","acer-travelmate-p214-54":"acer-travelmate-p214","acer-travelmate-p215-53":"acer-travelmate-p215","acer-travelmate-p249-m":"acer-travelmate-p249","acer-travelmate-p259-m":"acer-travelmate-p259","acer-swift-1-sf114-34":"acer-swift-1-sf114","acer-swift-5-sf514-54":"acer-swift-5-sf514","acer-nitro-7-an715-51":"acer-nitro-7-an715","apple-macbook-air-13-2010-2011-a1369":"apple-macbook-air-a1369-2011","apple-macbook-air-13-2020-intel-a2179":"apple-macbook-air-a2179-2020","apple-macbook-air-m1-2020-a2337":"apple-macbook-air-a2337-m1","apple-macbook-air-m2-13-2022-a2681":"apple-macbook-air-a2681-m2","apple-macbook-pro-13-2009-2012-a1278":"apple-macbook-pro-a1278-2012","apple-macbook-pro-13-retina-2013-2015-a1502":"apple-macbook-pro-a1502-retina-2015","apple-macbook-pro-13-touch-bar-2016-2017-a1706":"apple-macbook-pro-a1706","apple-macbook-pro-15-2016-2017-a1707":"apple-macbook-pro-a1707","apple-macbook-pro-13-2016-2017-a1708":"apple-macbook-pro-a1708","apple-macbook-pro-13-2018-2019-a1989":"apple-macbook-pro-a1989","apple-macbook-pro-15-2018-2019-a1990":"apple-macbook-pro-a1990","apple-macbook-pro-13-2019-a2159":"apple-macbook-pro-a2159","apple-macbook-pro-13-2020-a2251":"apple-macbook-pro-a2251","apple-macbook-pro-13-2020-a2289":"apple-macbook-pro-a2289","apple-macbook-pro-13-m1-2020-a2338":"apple-macbook-pro-a2338-m1","apple-macbook-pro-13-m2-2022-a2338":"apple-macbook-pro-a2338-m2","apple-macbook-pro-14-m1-pro-max-2021-a2442":"apple-macbook-pro-a2442-m1-pro-14","apple-macbook-pro-16-m1-pro-max-2021-a2485":"apple-macbook-pro-a2485-m1-pro-16","apple-macbook-pro-14-m2-pro-max-2023-a2779":"apple-macbook-pro-a2779-m2-pro-14","msi-gf63-thin-9sc":"msi-gaming-gf63-thin","msi-gf65-thin":"msi-gaming-gf65-thin","msi-gl63":"msi-gaming-gl63","msi-gl65-leopard":"msi-gaming-gl65","msi-gp63-leopard":"msi-gaming-gp63","msi-gs65-stealth":"msi-gaming-gs65","msi-katana-gf66":"msi-gaming-katana-gf66","msi-sword-15":"msi-gaming-sword-15","msi-bravo-15":"msi-gaming-bravo-15","msi-cyborg-15":"msi-gaming-cyborg-15","msi-pulse-gl66":"msi-gaming-pulse-gl66","msi-prestige-14":"msi-modern-prestige-prestige-14","msi-prestige-15":"msi-modern-prestige-prestige-15","samsung-np300e4":"samsung-notebook-np300e4","samsung-np300e5":"samsung-notebook-np300e5","samsung-np350v5":"samsung-notebook-np350v5","samsung-galaxy-book":"samsung-notebook-galaxy-book","samsung-galaxy-book2":"samsung-notebook-galaxy-book2","samsung-galaxy-book-pro":"samsung-notebook-galaxy-book-pro","microsoft-surface-go-3":"microsoft-surface-laptop-3","microsoft-surface-go-4":"microsoft-surface-laptop-4","microsoft-surface-pro-5-2017":"microsoft-surface-pro-5","huawei-matebook-d14-2020":"huawei-matebook-d14","huawei-matebook-d15-2021":"huawei-matebook-d15","xiaomi-redmibook-15":"xiaomi-mi-notebook-redmibook-15","apple-macbook-air-15-m2-2023-a2941":"apple-macbook-air-a2941-m2-15-inch","apple-macbook-air-11-2013-2015-a1465":"apple-macbook-air-a1465-11-inch","apple-macbook-pro-15-retina-2012-2015-a1398":"apple-macbook-pro-a1398-15-inch","apple-macbook-pro-16-2019-a2141":"apple-macbook-pro-a2141-16-inch","apple-macbook-12-2015-2017-a1534":"apple-macbook-a1534-12-inch","lenovo-thinkbook-14-g2":"lenovo-thinkbook-14-g2-itl","lenovo-thinkbook-14-g3":"lenovo-thinkbook-14-g3-acl","microsoft-surface-book-2-15":"microsoft-surface-book-2","hp-240-g2":"hp-2xx-series-240-g2","hp-250-g2":"hp-2xx-series-250-g2","hp-notebook-15-bs":"hp-2xx-series-notebook-15-bs","hp-notebook-15-da":"hp-2xx-series-notebook-15-da","hp-notebook-14-bs":"hp-2xx-series-notebook-14-bs","hp-notebook-14-ck":"hp-2xx-series-notebook-14-ck","asus-k455":"asus-x-k-series-k455","msi-modern-14":"msi-modern-prestige-modern-14","msi-modern-15":"msi-modern-prestige-modern-15","samsung-np530u3":"samsung-notebook-np530u3","xiaomi-redmibook-pro-14":"xiaomi-mi-notebook-redmibook-pro-14","walton-passion-bx5800":"walton-laptop-passion-bx5800","walton-prelude-n41":"walton-laptop-prelude-n41","walton-tamarind-ex510":"walton-laptop-tamarind-ex510","walton-tamarind-zx7":"walton-laptop-tamarind-zx7","walton-karonda-kx3":"walton-laptop-karonda-kx3","walton-wkbn14":"walton-laptop-wkbn14","toshiba-dynabook-satellite-c650":"toshiba-satellite-c650","toshiba-dynabook-satellite-l755":"toshiba-satellite-l755","toshiba-dynabook-tecra-a40":"toshiba-tecra-portege-tecra-a40","toshiba-dynabook-tecra-a50":"toshiba-tecra-portege-tecra-a50","toshiba-dynabook-tecra-z40":"toshiba-tecra-portege-tecra-z40","toshiba-dynabook-portege-z30":"toshiba-tecra-portege-portege-z30","toshiba-dynabook-portege-x30":"toshiba-tecra-portege-portege-x30","toshiba-dynabook-portege-r30":"toshiba-tecra-portege-portege-r30","hp-14s-cf":"hp-14s-15s-14s-cf","hp-14s-dq":"hp-14s-15s-14s-dq","hp-14s-fq":"hp-14s-15s-14s-fq","hp-15s-du":"hp-14s-15s-15s-du","hp-15s-eq":"hp-14s-15s-15s-eq","hp-15s-fq":"hp-14s-15s-15s-fq","hp-15s-gr":"hp-14s-15s-15s-gr","hp-240-g5":"hp-2xx-series-240-g5"};
const BRANDS=[],MODELS=[],BY={};
for(const [b,o] of Object.entries(RAW)){
  const ms=o.m.split(',').map(s=>{const [n,t]=s.split(':');const name=n.trim();
    const m={brand:b,bs:slug(b),name,full:b==='Apple'?name:b+' '+name,tier:+t||3,slug:SLUG_FIX[slug(b+' '+name)]||slug(b+' '+name)};
    m.key=(b+' '+name).toLowerCase().replace(/[^a-z0-9+ ]/g,' ');MODELS.push(m);BY[m.slug]=m;return m});
  BRANDS.push({name:b,slug:slug(b),c:o.c,models:ms});
}
const PBY=Object.fromEntries(PARTS.map(p=>[p.k,p]));
const F1=[.4,.6,1,1.7,3],F0=[.6,.8,1,1.3,1.8];
const PRICE_MULT=2; /* সব অটো দাম এই গুণক দিয়ে গুণ হয় */
function offersRaw(m,p){
  return COND.filter(c=>!(p.nc&&c.k==='nc')).map(c=>{
    const seed=h(m.slug+p.k+c.k);
    let pr=p.b*(p.s?F1:F0)[m.tier-1]*c.m*(m.brand==='Apple'?1.25:1)*(.92+(seed%17)/100);
    const grade=c.k==='us'?(seed%3?'A':'B'):'';
    if(grade==='B')pr*=.85;
    pr=Math.max(80,Math.round(pr/10)*10)*PRICE_MULT;
    const mrp=Math.round(pr*1.18/10)*10;
    return {id:m.slug+'|'+p.k+'|'+c.k,c,price:pr,mrp,stock:seed%11,seller:SELLERS[(seed>>>3)%SELLERS.length],grade};
  });
}
function offers(m,p){return offersRaw(m,p).map(applyOV)}
function findOffer(id){const [ms,pk,ck]=id.split('|');const m=BY[ms],p=PBY[pk];if(!m||!p)return null;const o=offers(m,p).find(x=>x.c.k===ck);return o&&{o,m,p}}

let cart=store.get('lp_cart',[]);
let listings=store.get('lp_list',[]);
let partFocus=null, lastQ='';
const saveCart=()=>{store.set('lp_cart',cart);const n=bn(cart.reduce((a,c)=>a+c.q,0));$('#cartN').textContent=n;const n2=document.getElementById('cartN2');if(n2)n2.textContent=n};

/* ===================== API, ACCOUNTS, SETTINGS ===================== */
let SET={din:70,dout:130,free:5000,fit:300,notice:'',ads_pub:'',ads_slot:'',wa_gate:true};
let ME=null, OV={};
const STATUS={pending:'নতুন',confirmed:'কনফার্মড',shipped:'পাঠানো হয়েছে',delivered:'ডেলিভারড',cancelled:'বাতিল'};
const STCLS={pending:'used',confirmed:'copy',shipped:'copy',delivered:'new',cancelled:'user'};
function applyOV(o){const v=OV[o.id];if(!v)return o;const r={...o};if(v.price>0){r.price=+v.price;r.mrp=Math.round(r.price*1.18/10)*10}if(v.stock!=null&&v.stock!=='')r.stock=+v.stock;return r}
function addCustomModel(cm){
  if(BY[slug(cm.brand+' '+cm.name)])return;
  let b=BRANDS.find(x=>x.name.toLowerCase()===cm.brand.toLowerCase());
  if(!b){b={name:cm.brand,slug:slug(cm.brand),c:'#475569',models:[]};BRANDS.push(b)}
  const name=cm.name.trim(),m={brand:b.name,bs:b.slug,name,full:b.name==='Apple'?name:b.name+' '+name,tier:+cm.tier||2,slug:slug(b.name+' '+name),custom:cm.id};
  m.key=(b.name+' '+name).toLowerCase().replace(/[^a-z0-9+ ]/g,' ');b.models.unshift(m);MODELS.push(m);BY[m.slug]=m;
}
/* --- browser demo backend (used only when the site runs without the Cloudflare API, e.g. this preview) --- */
const MOCK={
  db(){const d=store.get('lp_db',null)||{};for(const k of ['users','orders','listings','requests','models','visits','errors','notifs'])d[k]=d[k]||[];d.overrides=d.overrides||{};d.images=d.images||{};d.config=d.config||{fb_hour:10,graph_version:'v23.0',alert_sms:true,alert_email:true,admin_phone:'01974585757',admin_email:'info@laptoppartsbd.com'};d.fb=d.fb||[];d.settings=d.settings||{};d.sessions=d.sessions||{};d.seq=d.seq||1;return d},
  save(d){if(d.visits.length>3000)d.visits=d.visits.slice(-3000);if(d.errors.length>500)d.errors=d.errors.slice(-500);if(d.notifs.length>500)d.notifs=d.notifs.slice(-500);store.set('lp_db',d)},
  hash(s){let x=0;for(let i=0;i<s.length;i++)x=(x*31+s.charCodeAt(i))|0;return 'm'+(x>>>0).toString(36)}
};
function mockNotify(d,kind,o){const t=NOTE[kind]&&NOTE[kind](o);if(!t)return;const now=new Date().toISOString();
  if(o.phone)d.notifs.push({channel:'sms',to:o.phone,kind,body:t.sms,status:'ডেমো: পাঠানো হয়নি',created:now});
  if(o.email)d.notifs.push({channel:'email',to:o.email,kind,body:t.subject,status:'ডেমো: পাঠানো হয়নি',created:now});
  if(t.admin){d.notifs.push({channel:'sms',to:'01974585757 (অ্যাডমিন)',kind:kind+'-admin',body:t.admin,status:'ডেমো: পাঠানো হয়নি',created:now})}}
function mockApi(method,url,body){
  const d=MOCK.db(),[pth,qs]=url.split('?'),q=new URLSearchParams(qs||''),seg=pth.replace(/^\/api\//,'').split('/');
  const tok=store.get('lp_tok',''),me=d.sessions[tok]?d.users.find(u=>u.id===d.sessions[tok]):null;
  const now=new Date().toISOString(),id=()=>d.seq++;
  const fail=(m,c=400)=>{const e=new Error(m);e.code=c;throw e};
  const pub=u=>u&&{id:u.id,name:u.name,phone:u.phone,email:u.email,role:u.role};
  const admin=()=>{if(!me||me.role!=='admin')fail('অ্যাডমিন অনুমতি নেই',403)};
  const done=r=>{MOCK.save(d);return Promise.resolve(JSON.parse(JSON.stringify(r)))};
  try{
  const r=seg.join('/');
  if(r==='catalog')return done({overrides:d.overrides,models:d.models,settings:d.settings,listings:d.listings.filter(l=>l.status==='approved'),images:d.images,online:!!d.config.ssl_enabled});
  if(r==='me')return done({user:pub(me)});
  if(r==='auth/register'){const b=body;if(!b.name||!b.password||b.password.length<6)fail('নাম ও কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন');
    if(d.users.some(u=>u.phone===b.phone||(b.email&&u.email===b.email.toLowerCase())))fail('এই মোবাইল/ইমেইল দিয়ে আগেই অ্যাকাউন্ট আছে');
    const u={id:id(),name:b.name,phone:b.phone,email:(b.email||'').toLowerCase(),pw:MOCK.hash(b.password),role:(b.email||'').toLowerCase()==='info@laptoppartsbd.com'?'admin':'customer',blocked:0,created:now};
    d.users.push(u);mockNotify(d,'welcome',u);const t='t'+Math.random().toString(36).slice(2);d.sessions[t]=u.id;store.set('lp_tok',t);return done({user:pub(u)})}
  if(r==='auth/login'){const k=(body.id||'').toLowerCase();const u=d.users.find(x=>x.phone===k||x.email===k);if(!u||u.pw!==MOCK.hash(body.password||''))fail('মোবাইল/ইমেইল বা পাসওয়ার্ড ভুল',401);if(u.blocked)fail('অ্যাকাউন্টটি ব্লক করা আছে',403);
    const t='t'+Math.random().toString(36).slice(2);d.sessions[t]=u.id;store.set('lp_tok',t);return done({user:pub(u)})}
  if(r==='auth/logout'){delete d.sessions[tok];store.set('lp_tok','');return done({ok:1})}
  if(r==='orders'&&method==='POST'){const o={...body,id:id(),code:'LP'+String(Date.now()).slice(-7),user_id:me?me.id:null,status:'pending',note:'',created:now};d.orders.push(o);mockNotify(d,'order',o);return done({order:{id:o.id,code:o.code}})}
  if(r==='orders/mine'){if(!me)fail('লগইন করুন',401);return done({orders:d.orders.filter(o=>o.user_id===me.id).reverse()})}
  if(r==='listings'&&method==='POST'){const l={...body,id:id(),user_id:me?me.id:null,status:'pending',created:now};d.listings.push(l);return done({listing:l})}
  if(r==='listings/mine'){if(!me)fail('লগইন করুন',401);return done({listings:d.listings.filter(l=>l.user_id===me.id).reverse()})}
  if(r==='pay/init'){const o=d.orders.find(x=>x.code===body.code);if(o){o.paid=1;o.pay_ref='DEMO';}return done({demo:true})}
  if(r==='requests'){d.requests.push({...body,id:id(),status:'open',created:now});return done({ok:1})}
  if(r==='track'){d.visits.push({...body,id:id(),country:'BD',city:'Dhaka (ডেমো)',device:/Mobi/.test(navigator.userAgent)?'mobile':'desktop',created:now});return done({ok:1})}
  if(r==='errors'&&method==='POST'){d.errors.push({...body,id:id(),created:now});return done({ok:1})}
  if(seg[0]==='admin'){admin();const t=seg[1],rid=+seg[2];
    if(t==='stats')return done(adminStats(d));
    if(t==='orders'&&method==='GET')return done({items:d.orders.filter(o=>!q.get('status')||o.status===q.get('status')).slice().reverse()});
    if(t==='orders'&&method==='PATCH'){const o=d.orders.find(x=>x.id===rid);const ch=body.status&&body.status!==o.status;Object.assign(o,body);if(ch)mockNotify(d,'status',o);return done({ok:1})}
    if(t==='overrides'&&method==='POST'){for(const it of body.items){if(it.reset)delete d.overrides[it.id];else d.overrides[it.id]={price:it.price,stock:it.stock,pn:it.pn||''}}return done({ok:1})}
    if(t==='models'&&method==='POST'){const m={...body,id:id(),created:now};d.models.push(m);return done({model:m})}
    if(t==='models'&&method==='DELETE'){d.models=d.models.filter(m=>m.id!==rid);return done({ok:1})}
    if(t==='listings'&&method==='GET')return done({items:d.listings.slice().reverse()});
    if(t==='listings'&&method==='PATCH'){const l=d.listings.find(x=>x.id===rid);Object.assign(l,body);if(body.status==='approved')mockNotify(d,'listing',l);return done({ok:1})}
    if(t==='listings'&&method==='DELETE'){d.listings=d.listings.filter(x=>x.id!==rid);return done({ok:1})}
    if(t==='requests'&&method==='GET')return done({items:d.requests.slice().reverse()});
    if(t==='requests'&&method==='PATCH'){const rq=d.requests.find(x=>x.id===rid);Object.assign(rq,body);if(body.status==='done')mockNotify(d,'request',rq);return done({ok:1})}
    if(t==='notify-status')return done({sms:false,email:false,demo:true});
    if(t==='notify'&&method==='GET')return done({items:d.notifs.slice().reverse()});
    if(t==='notify'&&method==='POST'){const targets=body.all?d.users.map(u=>({phone:u.phone,email:u.email})):[{phone:body.phone,email:body.email}];targets.forEach(x=>mockNotify(d,'custom',{...x,subject:body.subject,message:body.message}));return done({sent:targets.length})}
    if(t==='images'&&method==='POST'){d.images[body.key]=body.data;return done({ok:1})}
    if(t==='images'&&method==='DELETE'){delete d.images[seg[2]];return done({ok:1})}
    if(t==='users'&&method==='GET')return done({items:d.users.map(u=>({...pub(u),blocked:u.blocked,created:u.created})).reverse()});
    if(t==='users'&&method==='PATCH'){Object.assign(d.users.find(x=>x.id===rid),body);return done({ok:1})}
    if(t==='integrations'&&method==='GET'){const c={...d.config};return done(c)}
    if(t==='integrations'&&method==='PUT'){Object.assign(d.config,body);return done({ok:1})}
    if(t==='fb'&&method==='GET')return done({items:d.fb.slice().reverse(),connected:!!(d.config.fb_page_id&&d.config.fb_token),auto:!!d.config.fb_auto,hour:+d.config.fb_hour||10});
    if(t==='fb'&&seg[2]==='queue'){body.items.forEach(x=>d.fb.push({...x,id:id(),status:'queued',created:now}));return done({ok:1})}
    if(t==='fb'&&seg[2]==='post'){d.fb.push({...body,id:id(),status:'posted',posted:now,created:now});return done({ok:1,demo:true})}
    if(t==='fb'&&method==='DELETE'){d.fb=seg[2]==='queued'?d.fb.filter(x=>x.status!=='queued'):d.fb.filter(x=>x.id!==+seg[2]);return done({ok:1})}
    if(t==='courier'&&method==='POST'){const o=d.orders.find(x=>x.id===rid);o.courier='Steadfast (ডেমো)';o.tracking='DEMO'+String(Date.now()).slice(-6);o.courier_status='in_review';if(o.status==='pending'||o.status==='confirmed'){o.status='shipped';mockNotify(d,'status',o)}return done({ok:1,tracking:o.tracking})}
    if(t==='courier'&&method==='GET'){const o=d.orders.find(x=>x.id===rid);return done({status:o.courier_status||'unknown'})}
    if(t==='settings'&&method==='PUT'){d.settings=body;return done({ok:1})}
    if(t==='visits')return done(visitStats(d.visits,+(q.get('days')||7)));
    if(t==='errors'&&method==='GET')return done({items:d.errors.slice().reverse()});
    if(t==='errors'&&method==='DELETE'){d.errors=[];return done({ok:1})}
  }
  fail('পাওয়া যায়নি',404);
  }catch(e){return Promise.reject(e)}
}
function adminStats(d){const today=new Date().toISOString().slice(0,10),live=d.orders.filter(o=>o.status!=='cancelled');
  return {orders:d.orders.length,pending:d.orders.filter(o=>o.status==='pending').length,today:d.orders.filter(o=>(o.created||'').startsWith(today)).length,revenue:live.filter(o=>o.status==='delivered').reduce((a,o)=>a+(+o.total||0),0),pipeline:live.filter(o=>o.status!=='delivered').reduce((a,o)=>a+(+o.total||0),0),listingsPending:d.listings.filter(l=>l.status==='pending').length,requestsOpen:d.requests.filter(r=>r.status==='open').length,users:d.users.length,visitsToday:d.visits.filter(v=>(v.created||'').startsWith(today)).length,errors:d.errors.length}}
function visitStats(vs,days){const since=new Date(Date.now()-days*864e5).toISOString();const v=vs.filter(x=>x.created>=since);
  const top=(f,n=10)=>{const c={};v.forEach(x=>{const k=f(x);if(k)c[k]=(c[k]||0)+1});return Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,n)};
  const byDay={};v.forEach(x=>{const k=x.created.slice(0,10);byDay[k]=byDay[k]||{pv:0,s:new Set()};byDay[k].pv++;byDay[k].s.add(x.sid)});
  return {pageviews:v.filter(x=>x.type!=='search').length,visitors:new Set(v.map(x=>x.sid)).size,
    days:Object.keys(byDay).sort().map(k=>[k,byDay[k].pv,byDay[k].s.size]),
    pages:top(x=>x.type==='search'?null:x.path),sources:top(x=>x.type==='search'?null:x.source),countries:top(x=>x.country),cities:top(x=>x.city),devices:top(x=>x.device),
    searches:top(x=>x.type==='search'?x.q:null,15),recent:v.slice(-40).reverse()}}

const NOTE={
  welcome:u=>({sms:`LaptopParts BD তে স্বাগতম ${u.name}! আপনার অ্যাকাউন্ট তৈরি হয়েছে। সাহায্যে WhatsApp: 01974585757`,subject:'LaptopParts BD তে স্বাগতম'}),
  order:o=>({sms:`ধন্যবাদ ${o.name}! অর্ডার ${o.code} পেয়েছি, মোট ${o.total} টাকা। শিগগিরই কল করে কনফার্ম করব। 01974585757`,subject:'অর্ডার পেয়েছি: '+o.code,admin:`নতুন অর্ডার ${o.code}: ${o.name} ${o.phone}, ${o.total} টাকা`}),
  status:o=>({sms:`অর্ডার ${o.code}: ${STATUS[o.status]||o.status}। প্রশ্ন থাকলে কল/WhatsApp: 01974585757 - LaptopParts BD`,subject:'অর্ডার আপডেট: '+o.code+' ('+(STATUS[o.status]||o.status)+')'}),
  listing:l=>({sms:`আপনার বিজ্ঞাপন অনুমোদিত হয়েছে এবং LaptopParts BD তে প্রকাশিত। ক্রেতা সরাসরি আপনাকে কল করবে।`,subject:'বিজ্ঞাপন প্রকাশিত হয়েছে'}),
  request:r=>({sms:`আপনার খোঁজা পার্টস পাওয়া গেছে! অর্ডার করতে কল/WhatsApp করুন: 01974585757 - LaptopParts BD`,subject:'আপনার পার্টস পাওয়া গেছে'}),
  custom:o=>({sms:o.message,subject:o.subject||'LaptopParts BD'})
};
let IMGS={};
const imgSrc=k=>IMGS[k]?(ST?'/api/img/'+k+'?v='+IMGS[k]:IMGS[k]):null;
async function api(method,url,body){
  if(ST){
    const r=await fetch(url,{method,headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined,credentials:'same-origin'});
    let j={};try{j=await r.json()}catch(e){}
    if(!r.ok){const e=new Error(j.error||('সার্ভার সমস্যা ('+r.status+')'));e.code=r.status;throw e}
    return j;
  }
  return mockApi(method,url,body);
}
/* --- visitor tracking & error reporting --- */
const SID=(()=>{let s='';try{s=sessionStorage.getItem('lp_sid')||''}catch(e){}if(!s){s=Math.random().toString(36).slice(2,10);try{sessionStorage.setItem('lp_sid',s)}catch(e){}}return s})();
function sourceOf(){const p=new URLSearchParams(location.search);if(p.get('utm_source'))return p.get('utm_source');const r=document.referrer;if(!r)return 'সরাসরি (Direct)';try{const hst=new URL(r).hostname.replace(/^www\./,'');if(hst===location.hostname.replace(/^www\./,''))return null;if(/google\./.test(hst))return 'Google';if(/facebook|fb\.|messenger/.test(hst))return 'Facebook';if(/bing\./.test(hst))return 'Bing';if(/youtube/.test(hst))return 'YouTube';if(/whatsapp|wa\.me/.test(hst))return 'WhatsApp';return hst}catch(e){return null}}
const FIRST_SOURCE=(()=>{let s=null;try{s=sessionStorage.getItem('lp_src')}catch(e){}if(!s){s=sourceOf()||'সরাসরি (Direct)';try{sessionStorage.setItem('lp_src',s)}catch(e){}}return s})();
function track(type,extra){api('POST','/api/track',{type,sid:SID,path:(ST?location.pathname:'/')+(location.hash||''),title:document.title.slice(0,120),source:FIRST_SOURCE,...extra}).catch(()=>{})}
let errCount=0;
function reportError(msg,src,line){if(errCount++>20)return;api('POST','/api/errors',{msg:String(msg).slice(0,500),src:String(src||'').slice(0,200),line:line||0,path:location.pathname+location.hash,ua:navigator.userAgent.slice(0,160)}).catch(()=>{})}
window.addEventListener('error',e=>reportError(e.message,e.filename,e.lineno));
window.addEventListener('unhandledrejection',e=>{const m=e.reason&&e.reason.message||String(e.reason);if(!/লগইন|অনুমতি|ভুল|আছে|দিন/.test(m))reportError('Promise: '+m,'',0)});
/* --- Cloudflare Turnstile (enabled when window.PB_TS_KEY is set on the live site) --- */
function tsSlot(){return window.PB_TS_KEY?'<div class="full ts-slot"></div>':''}
function tsRender(root){if(!window.PB_TS_KEY)return;const go2=()=>root.querySelectorAll('.ts-slot').forEach(el=>{if(!el.dataset.r){el.dataset.r=1;turnstile.render(el,{sitekey:window.PB_TS_KEY})}});
  if(window.turnstile)go2();else if(!document.getElementById('ts-js')){const s=document.createElement('script');s.id='ts-js';s.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';s.onload=go2;document.head.appendChild(s)}else setTimeout(()=>tsRender(root),400)}
const tsToken=f=>{const i=f.querySelector('[name="cf-turnstile-response"]');return i?i.value:''};

function univAll(){const out=[];UNIV.forEach(g=>g.items.forEach(([n,pn,pu])=>{const sl=slug(n);out.push({g:g.g,i:g.i,name:n,slug:sl,new:pn*PRICE_MULT,used:pu?pu*PRICE_MULT:pu})}));return out}
const UNIV_ITEMS=univAll();
function univOffers(u){const o=[{id:'univ-'+u.slug+'|u|no',c:COND[0],price:u.new,mrp:Math.round(u.new*1.15/10)*10,stock:3+(h(u.slug)%9),seller:SELLERS[h(u.slug)%SELLERS.length],grade:''}];
  if(u.used)o.push({id:'univ-'+u.slug+'|u|us',c:COND[2],price:u.used,mrp:Math.round(u.used*1.15/10)*10,stock:1+(h(u.slug+'u')%5),seller:SELLERS[(h(u.slug)>>>3)%SELLERS.length],grade:'A'});
  return o.map(applyOV)}
function viewUniv(){
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › ইউনিভার্সাল পার্টস</div><h1>ইউনিভার্সাল পার্টস: স্পেক দেখে কিনুন</h1><p>RAM, SSD, HDD, অ্যাডাপ্টার ও ওয়াইফাই কার্ড অনেক মডেলে একই লাগে। আপনার ল্যাপটপের স্পেক মিলিয়ে কিনুন। নিশ্চিত না হলে WhatsApp করুন: 01974585757</p></div></div>
  <div class="wrap">${UNIV.map(g=>`<section style="padding:22px 0 0"><div class="sh"><div><h2>${esc(g.g)}</h2></div></div><div class="pgrid" style="margin-top:0">${UNIV_ITEMS.filter(u=>u.g===g.g).map(u=>`<div class="pcard"><div class="hd"><span class="ib">${icon(u.i)}</span><div style="flex:1"><b>${esc(u.name)}</b><small>${esc(u.g)} · সব সামঞ্জস্যপূর্ণ ল্যাপটপে</small></div></div>${univOffers(u).map(o=>`<div class="orow"><div class="l"><span><span class="tag ${o.c.cls}">${o.c.bn}${o.grade?' · গ্রেড '+o.grade:''}</span></span><span class="meta">🛡 ${o.c.w}</span></div><div class="r"><span class="pr"><s>${tk(o.mrp)}</s>${tk(o.price)}</span>${o.stock?`<button class="btn sm" data-addun="${o.id}">কার্টে যোগ</button>`:'<span class="stock no">স্টক আউট</span>'}</div></div>`).join('')}<div class="orow"><a class="btn wa sm" target="_blank" rel="noopener" href="${waLink('আসসালামু আলাইকুম, '+u.name+' কিনতে চাই। আমার ল্যাপটপের মডেল: ')}">💬 মিলিয়ে নিতে WhatsApp</a></div></div>`).join('')}</div></section>`).join('')}
  <div class="panel" style="margin:26px 0 10px"><h3 style="margin:0 0 4px">কোন RAM/SSD লাগবে বুঝতে পারছেন না?</h3><p style="margin:0;color:var(--mut)">ল্যাপটপের মডেল বা নিচের স্টিকারের ছবি WhatsApp করুন (01974585757), আমরা সঠিকটা বলে দেব।</p></div></div>`;
}
function findUnivOffer(id){const sl=id.split('|')[0].slice(5);const u=UNIV_ITEMS.find(x=>x.slug===sl);if(!u)return null;const o=univOffers(u).find(x=>x.id===id);return o&&{o,u}}
/* part numbers saved by admin (overrides.pn) */
function pnFor(m,p){const set=new Set();for(const c of COND){const v=OV[m.slug+'|'+p.k+'|'+c.k];if(v&&v.pn)String(v.pn).split(/[,;\/]+/).map(x=>x.trim()).filter(Boolean).forEach(x=>set.add(x))}return [...set]}
function searchPN(q){const n=q.toLowerCase().replace(/[\s-]/g,'');if(n.length<3)return [];const hits=[];const seen=new Set();
  for(const [id,v] of Object.entries(OV)){if(!v.pn)continue;if(String(v.pn).toLowerCase().replace(/[\s-]/g,'').includes(n)){const [ms,pk]=id.split('|');const k=ms+'|'+pk;if(seen.has(k)||!BY[ms]||!PBY[pk])continue;seen.add(k);hits.push([BY[ms],PBY[pk]])}}return hits}
/* ---- old-site compatibility: resolve old model slugs (e.g. lenovo-thinkpad-t-t480 → lenovo-thinkpad-t480) ---- */
function resolveSlug(old){if(BY[old])return old;const tk=old.split('-').filter(t=>t.length>1||/\d/.test(t));if(tk.length<2)return null;
  let best=null,bs=1e9;for(const m of MODELS){const mt=m.slug.split('-');if(!tk.every(t=>mt.includes(t)))continue;const extra=mt.length-tk.length;if(extra<bs){bs=extra;best=m.slug}}return best}
/* ---- model finder: brand → series → model ---- */
function seriesOf(m){const w=m.name.split(' ');if(/^\d/.test(w[0]))return 'সাধারণ সিরিজ';if(['Galaxy','Surface','MateBook','MagicBook','Gram'].includes(w[0]))return w.slice(0,2).join(' ').replace(/\(.*$/,'').trim();return w[0]}
function viewFinder(){
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › মডেল ফাইন্ডার</div><h1>আপনার ল্যাপটপ খুঁজে নিন</h1><p>ব্র্যান্ড → সিরিজ → মডেল বেছে নিন, তারপর দরকারি পার্টস। মডেল জানা না থাকলে ল্যাপটপের নিচের স্টিকারের ছবি WhatsApp করুন: 01974585757</p></div></div>
  <div class="wrap"><div class="finder"><div><h3>১. ব্র্যান্ড</h3><div id="fb1" class="flist">${BRANDS.map(b=>`<button data-fb="${esc(b.name)}">${brandMark(b,'width:30px;height:30px;font-size:11px;display:inline-grid;margin:0')} ${esc(b.name)} <small>${bn(b.models.length)}</small></button>`).join('')}</div></div>
  <div><h3>২. সিরিজ</h3><div id="fb2" class="flist"><p class="amut">আগে ব্র্যান্ড বাছুন</p></div></div><div><h3>৩. মডেল</h3><div id="fb3" class="flist"><p class="amut">আগে সিরিজ বাছুন</p></div></div></div>
  ${labelCard()}</div>`;
  let brand=null;
  $('#fb1').onclick=e=>{const b=e.target.closest('[data-fb]');if(!b)return;brand=BRANDS.find(x=>x.name===b.dataset.fb);$('#fb1').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
    const ser={};brand.models.forEach(m=>{const s=seriesOf(m);ser[s]=(ser[s]||0)+1});
    $('#fb2').innerHTML=Object.entries(ser).sort((a,c)=>c[1]-a[1]).map(([s,n])=>`<button data-fs="${esc(s)}">${esc(s)} <small>${bn(n)}</small></button>`).join('');$('#fb3').innerHTML='<p class="amut">সিরিজ বাছুন</p>';if(innerWidth<800)$('#fb2').scrollIntoView({behavior:'smooth'})};
  $('#fb2').onclick=e=>{const b=e.target.closest('[data-fs]');if(!b)return;$('#fb2').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
    $('#fb3').innerHTML=brand.models.filter(m=>seriesOf(m)===b.dataset.fs).sort((a,c)=>a.name.localeCompare(c.name,'en',{numeric:true})).map(m=>`<a href="#model-${m.slug}">${esc(m.name)}</a>`).join('');fixLinks($('#fb3'));if(innerWidth<800)$('#fb3').scrollIntoView({behavior:'smooth'})};
}
function labelCard(){return `<div class="labelcard"><div><h2>🏷 লেবেল মিলিয়ে নিন: ভুল পার্টস কেনার ঝুঁকি নেই</h2><p>পুরনো ব্যাটারি/চার্জার/পার্টসের গায়ের লেবেল অথবা ল্যাপটপের নিচের স্টিকারের একটা ছবি তুলে WhatsApp করুন। আমরা পার্ট নম্বর মিলিয়ে সঠিক পার্টস আর দাম জানিয়ে দেব।</p></div><a class="btn wa" target="_blank" rel="noopener" href="${waLink('আসসালামু আলাইকুম, আমার পার্টসের লেবেলের ছবি পাঠাচ্ছি। মিলিয়ে দাম জানাবেন।')}">📷 লেবেলের ছবি পাঠান: 01974585757</a></div>`}
function viewRequest(){
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › পার্টস রিকোয়েস্ট</div><h1>যে পার্টস খুঁজছেন তা জানান</h1><p>সাইটে না পেলেও চিন্তা নেই। রিকোয়েস্ট দিন, স্টক জোগাড় করে আমরা কল/SMS দেব।</p></div></div>
  <section><div class="wrap">${labelCard()}<div class="panel" style="margin-top:16px"><h3 style="margin:0 0 12px">রিকোয়েস্ট ফর্ম</h3>${reqForm('','battery')}</div></div></section>`;
}
/* ===================== VIEWS ===================== */
const app=$('#app');
function brandCard(b){return `<a class="bcard" href="#brand-${b.slug}">${brandMark(b,'display:grid;margin:0 auto 8px')}<b>${esc(b.name)}</b><small>${bn(b.models.length)}টি মডেল</small></a>`}
function catCard(p){return `<a class="ccard" href="#cat-${p.k}"><span class="ib">${icon(p.i)}</span><b>${p.bn}</b><small>${p.en}</small></a>`}
function modelCard(m,extra=''){return `<a class="mcard" href="${extra?'#item-'+m.slug+'--'+extra:'#model-'+m.slug}">${mimg(m)}<span><b>${esc(m.full)}</b><span class="tier t${m.tier}">${TIER[m.tier]}</span></span></a>`}
function usedFeed(){
  const gen=[];for(let i=0;i<8;i++){const m=MODELS[h('L'+i+'x')%MODELS.length],p=PARTS[h('P'+i+'y')%PARTS.length];const o=offers(m,p).find(x=>x.c.k==='us');gen.push({m,p,price:o.price,grade:o.grade,where:o.seller.a,who:o.seller.n,user:false})}
  const mine=listings.slice().reverse().map(l=>({m:BY[l.model],p:PBY[l.part],price:l.price,grade:l.grade,where:l.area,who:l.name,user:true})).filter(x=>x.m&&x.p);
  return mine.concat(gen).slice(0,12);
}
function lcard(x){return `<a class="lcard" href="#item-${x.m.slug}--${x.p.k}"><div class="top"><span class="ib">${icon(x.p.i)}</span><div><b>${x.p.bn}</b><div class="meta">${esc(x.m.full)}</div></div></div><div><span class="tag ${x.user?'user':'used'}">${x.user?'ব্যক্তিগত বিক্রেতা':'ইউজড'} · গ্রেড ${x.grade}</span></div><div class="pr">${tk(x.price)}</div><div class="meta">📍 ${esc(x.where)} · ${esc(x.who)}</div></a>`}

function viewHome(){
  const tags=['HP 15s display','Dell 3520 keyboard','ThinkPad T480 battery','MacBook Air M1 display','VivoBook X515 hinge','Nitro 5 fan'];
  app.innerHTML=`
  <div class="hero"><div class="wrap">
    <h1>যেকোনো ল্যাপটপের যেকোনো পার্টস: <em>নতুন</em> আর <em>ইউজড</em>, এক জায়গায়</h1>
    <p>ডিসপ্লে, কিবোর্ড, ব্যাটারি, হিঞ্জ, ফ্যান থেকে মাদারবোর্ড পর্যন্ত। RAM ও SSD-ও আছে। ঢাকা, চট্টগ্রামসহ সারা দেশের দোকান থেকে দাম মিলিয়ে কিনুন।</p>
    <form class="sbox" data-search><input name="q" placeholder="মডেল + পার্টস লিখুন, যেমন: Dell 3520 keyboard" autocomplete="off"><button>খুঁজুন</button></form>
    <div class="qtags">${tags.map(t=>`<button data-q="${t}">${t}</button>`).join('')}</div>
    <div class="stats"><div><b>${bn(BRANDS.length)}+</b>ব্র্যান্ড</div><div><b>${bn(MODELS.length)}+</b>মডেল</div><div><b>${bn(PARTS.length)}</b>পার্টস ক্যাটাগরি</div><div><b>৬৪</b>জেলায় ডেলিভারি</div></div>
  </div></div>
  <div class="trust"><div class="wrap">
    <div><i>✓</i><span><b>চেক করে নিন</b>ডেলিভারির সময় টেস্ট</span></div>
    <div><i>৳</i><span><b>ক্যাশ অন ডেলিভারি</b>বিকাশ / নগদ / রকেটও চলবে</span></div>
    <div><i>⟲</i><span><b>ওয়ারেন্টি</b>নতুনে ৬ মাস পর্যন্ত</span></div>
    <div><i>🛠</i><span><b>ফিটিং সার্ভিস</b>টেকনিশিয়ান দিয়ে লাগানো</span></div>
  </div></div>
  <section><div class="wrap">
    <div class="sh"><div><h2>ব্র্যান্ড বেছে নিন</h2><p>আপনার ল্যাপটপের ব্র্যান্ডে ক্লিক করে মডেল খুঁজুন</p></div><a href="#brands">সব দেখুন →</a></div>
    <div class="grid g-brand">${BRANDS.map(brandCard).join('')}</div>
  </div></section>
  <section style="padding-top:0"><div class="wrap">
    <div class="sh"><div><h2>পার্টস ক্যাটাগরি</h2><p>কোন পার্টস লাগবে?</p></div><a href="#cats">সব দেখুন →</a></div>
    <div class="grid g-cat">${PARTS.slice(0,12).map(catCard).join('')}</div>
    <a href="#univ" class="cta" style="margin-top:16px;background:linear-gradient(135deg,#0b1f5c,#1d4ed8)"><div><h2 style="font-size:22px">💾 RAM, SSD, অ্যাডাপ্টার: স্পেক দেখে কিনুন</h2><p>8GB DDR4 থেকে 1TB NVMe, HP/Dell/Lenovo চার্জার, ওয়াইফাই কার্ড। সব ল্যাপটপের জন্য।</p></div><span class="btn red">দেখুন →</span></a>
    <div style="margin-top:16px">${labelCard()}</div>
  </div></section>
  <section style="padding-top:0"><div class="wrap">
    <div class="sh"><div><h2>সবচেয়ে বেশি খোঁজা মডেল</h2><p><a href="#finder" style="color:var(--g);font-weight:600">🔎 ব্র্যান্ড → সিরিজ → মডেল দিয়ে খুঁজুন</a></p><p>বাংলাদেশে যে মডেলগুলোর পার্টস বেশি বিক্রি হয়</p></div><a href="#az">সব মডেল A–Z →</a></div>
    <div class="grid g-model">${POPULAR.map(s=>BY[s]).filter(Boolean).map(m=>modelCard(m)).join('')}</div>
  </div></section>
  <section style="padding-top:0"><div class="wrap">
    <div class="sh"><div><h2>সর্বশেষ ইউজড পার্টস</h2><p>টেস্ট করা অরিজিনাল পুল-আউট পার্টস, কম দামে</p></div><a href="#sell">আপনিও বিক্রি করুন →</a></div>
    <div class="grid g-list">${usedFeed().map(lcard).join('')}</div>
  </div></section>
  <section id="help" style="padding-top:0"><div class="wrap">
    <div class="sh"><div><h2>কোনটা কিনবেন? নতুন, কপি না ইউজড</h2><p>তিন ধরনের পার্টসের পার্থক্য</p></div></div>
    <div class="explain">
      <div><span class="tag new">নতুন · অরিজিনাল</span><h3>সেরা মান, পূর্ণ ওয়ারেন্টি</h3><p>কোম্পানির অরিজিনাল বা সার্ভিস-প্যাক পার্টস। দাম বেশি, কিন্তু ল্যাপটপের আসল পারফরম্যান্স ফিরে আসে।</p><ul><li>৬ মাস পর্যন্ত ওয়ারেন্টি</li><li>সিল প্যাকেট</li></ul></div>
      <div><span class="tag copy">নতুন · কপি / OEM</span><h3>বাজেটে নতুন পার্টস</h3><p>থার্ড-পার্টি তৈরি AAA/OEM মানের পার্টস। দাম প্রায় অর্ধেক, তবে ডিসপ্লের রং বা ব্যাটারি ব্যাকআপে পার্থক্য থাকতে পারে।</p><ul><li>৭ দিন রিপ্লেসমেন্ট</li><li>দ্রুত স্টকে পাওয়া যায়</li></ul></div>
      <div><span class="tag used">ইউজড · অরিজিনাল</span><h3>অরিজিনাল, কম দামে</h3><p>অন্য ল্যাপটপ থেকে খোলা (পুল-আউট) অরিজিনাল পার্টস। টেস্ট করে গ্রেড দেওয়া হয়: A = প্রায় নতুনের মতো, B = হালকা দাগ।</p><ul><li>৩ দিন চেকিং ওয়ারেন্টি</li><li>মাদারবোর্ডের জন্য সবচেয়ে জনপ্রিয়</li></ul></div>
    </div>
  </div></section>
  <section style="padding-top:0"><div class="wrap">
    <div class="cta"><div><h2>পুরনো ল্যাপটপের পার্টস বিক্রি করতে চান?</h2><p>ভাঙা বা নষ্ট ল্যাপটপের ভালো পার্টস বিক্রি করুন, অথবা আপনার দোকানকে বিক্রেতা হিসেবে যুক্ত করুন।</p></div><a class="btn red" href="#sell">বিজ্ঞাপন দিন, ফ্রি →</a></div>
  </div></section>`;
}

function viewBrands(){
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › সব ব্র্যান্ড</div><h1>সব ব্র্যান্ড</h1><p>${bn(BRANDS.length)}টি ব্র্যান্ডের ${bn(MODELS.length)}টি মডেল</p></div></div>
  <section><div class="wrap"><div class="grid g-brand">${BRANDS.map(brandCard).join('')}</div></div></section>`;
}
function viewCats(){
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › ক্যাটাগরি</div><h1>পার্টস ক্যাটাগরি</h1><p>পার্টস বেছে নিন, তারপর মডেল</p></div></div>
  <section><div class="wrap"><div class="grid g-cat">${PARTS.map(catCard).join('')}</div></div></section>`;
}
function viewBrand(s){
  const b=BRANDS.find(x=>x.slug===s);if(!b)return viewHome();
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › <a href="#brands">ব্র্যান্ড</a> › ${esc(b.name)}</div>
  <div class="mhead">${brandMark(b,'width:64px;height:64px;font-size:20px;margin:0;display:grid')}<div><h1>${esc(b.name)} ল্যাপটপ পার্টস</h1><p>${bn(b.models.length)}টি মডেল · নতুন ও ইউজড পার্টস</p></div></div></div></div>
  <div class="wrap"><div class="toolbar"><input class="fin" id="mf" placeholder="${esc(b.name)} মডেল খুঁজুন…" style="flex:1;max-width:360px">
  <div class="chips" id="tf"><button class="chip on" data-t="0">সব</button>${[5,4,3,2,1].filter(t=>b.models.some(m=>m.tier===t)).map(t=>`<button class="chip" data-t="${t}">${TIER[t]}</button>`).join('')}</div></div>
  <div class="grid g-model" id="mg" style="margin:14px 0 30px"></div></div>`;
  let t=0;const draw=()=>{const q=$('#mf').value.toLowerCase().trim();const list=b.models.filter(m=>(!t||m.tier===t)&&m.full.toLowerCase().includes(q));$('#mg').innerHTML=list.length?list.map(m=>modelCard(m)).join(''):`<div class="empty">কোনো মডেল পাওয়া যায়নি</div>`};
  $('#mf').oninput=draw;$('#tf').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;t=+c.dataset.t;$('#tf').querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===c));draw()};draw();
}
function offerRow(o,m,p){
  const st=o.stock===0?'<span class="stock no">স্টক আউট</span>':o.stock<4?`<span class="stock low">মাত্র ${bn(o.stock)}টি বাকি</span>`:'<span class="stock ok">স্টকে আছে</span>';
  return `<div class="orow"><div class="l"><span><span class="tag ${o.c.cls}">${o.c.bn}${o.grade?' · গ্রেড '+o.grade:''}</span></span><span class="meta">🛡 ${o.c.w}</span><span class="meta">🏪 ${o.seller.n}, ${o.seller.a}</span></div>
  <div class="r"><span class="pr"><s>${tk(o.mrp)}</s>${tk(o.price)}</span>${st}${o.stock===0?`<button class="btn ghost sm" data-req="${m.slug}|${p.k}">রিকোয়েস্ট</button>`:`<button class="btn sm" data-add="${o.id}">কার্টে যোগ</button>`}</div></div>`;
}
function userRow(l){
  return `<div class="orow"><div class="l"><span><span class="tag user">ব্যক্তিগত বিক্রেতা · গ্রেড ${esc(l.grade)}</span></span><span class="meta">👤 ${esc(l.name)} · 📍 ${esc(l.area)}</span>${l.note?`<span class="meta">“${esc(l.note)}”</span>`:''}</div>
  <div class="r"><span class="pr">${tk(l.price)}</span><span class="meta">☎ ${esc(l.phone)}</span><button class="btn sm" data-addu="${l.id}">কার্টে যোগ</button></div></div>`;
}
function viewModel(s){
  const m=BY[s];if(!m)return viewHome();
  const b=BRANDS.find(x=>x.name===m.brand);
  let cond='all',pk=partFocus;partFocus=null;
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › <a href="#brand-${b.slug}">${esc(b.name)}</a> › ${esc(m.name)}</div>
  <div class="mhead">${mimg(m)}<div><h1>${esc(m.full)} পার্টস</h1><p><span class="tier t${m.tier}">${TIER[m.tier]}</span> · ${bn(PARTS.length)}টি ক্যাটাগরি · নতুন, কপি ও ইউজড</p></div></div></div></div>
  <div class="wrap">
    <div class="toolbar"><div class="chips" id="cf"><button class="chip on" data-c="all">সব কন্ডিশন</button>${COND.map(c=>`<button class="chip" data-c="${c.k}">${c.bn}</button>`).join('')}</div>
    <select class="fin" id="sort"><option value="d">ডিফল্ট ক্রম</option><option value="l">কম দাম আগে</option><option value="h">বেশি দাম আগে</option></select></div>
    <div class="partnav" id="pf"><button class="chip ${pk?'':'on'}" data-p="">সব পার্টস</button>${PARTS.map(p=>`<button class="chip ${pk===p.k?'on':''}" data-p="${p.k}">${p.bn}</button>`).join('')}</div>
    <div class="pgrid" id="pg"></div>
    <div class="panel" style="margin:26px 0 10px"><h3 style="margin:0 0 4px">যে পার্টস খুঁজছেন তা নেই?</h3><p style="margin:0 0 4px;color:var(--mut)">সরাসরি কল বা WhatsApp করুন, অথবা নিচের ফর্মে রিকোয়েস্ট দিন।</p>
    <div class="contactbox" style="margin-bottom:16px"><a class="btn wa" target="_blank" rel="noopener" href="${waLink('আসসালামু আলাইকুম, '+m.full+' এর পার্টস লাগবে। পার্টস: ')}">💬 WhatsApp: 01974585757</a><a class="btn ghost" href="tel:+8801974585757">☎ কল: 01974585757</a></div>${reqForm(m.slug,pk||'display')}</div>
  </div>`;
  const draw=()=>{
    const sort=$('#sort').value;
    let ps=PARTS.filter(p=>!pk||p.k===pk);
    if(sort!=='d'){const mn=p=>Math.min(...offers(m,p).map(o=>o.price));ps=ps.slice().sort((a,b)=>sort==='l'?mn(a)-mn(b):mn(b)-mn(a))}
    const html=ps.map(p=>{let os=offers(m,p);if(cond!=='all')os=os.filter(o=>o.c.k===cond);
      const ul=(cond==='all'||cond==='us')?listings.filter(l=>l.model===m.slug&&l.part===p.k):[];
      if(!os.length&&!ul.length)return'';
      const from=Math.min(...os.map(o=>o.price),...ul.map(l=>+l.price));
      return `<div class="pcard"><div class="hd"><span class="ib">${icon(p.i)}</span><div style="flex:1"><a href="#item-${m.slug}--${p.k}"><b>${p.bn}</b></a><small>${p.en} · <a class="more" href="#item-${m.slug}--${p.k}">বিস্তারিত দেখুন →</a></small></div><small style="text-align:right">শুরু<br><b style="font-family:Inter;color:var(--g)">${tk(from)}</b></small></div>${ul.map(userRow).join('')}${os.map(o=>offerRow(o,m,p)).join('')}</div>`}).join('');
    $('#pg').innerHTML=html||`<div class="empty">এই ফিল্টারে কিছু পাওয়া যায়নি</div>`;
  };
  $('#cf').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;cond=c.dataset.c;$('#cf').querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===c));draw()};
  $('#pf').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;pk=c.dataset.p||null;$('#pf').querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===c));draw()};
  $('#sort').onchange=draw;draw();
}
let _spec=null;const loadSpec=slug=>(_spec||(_spec=fetch('/assets/specs.json').then(r=>r.ok?r.json():{}).catch(()=>({}))) ).then(d=>d[slug]);
function viewItem(ms,pk){
  const m=BY[ms],p=PBY[pk];if(!m||!p)return viewHome();
  const b=BRANDS.find(x=>x.name===m.brand);
  const os=offers(m,p);
  let sel=os.find(o=>o.c.k==='no'&&o.stock>0)||os.find(o=>o.stock>0)||os[0],qty=1;fitPref=false;
  const ul=listings.filter(l=>l.model===m.slug&&l.part===p.k);
  const minP=Math.min(...os.map(o=>o.price));
  const title=`${m.full} ${p.bn}`;
  const cRow=(lab,f)=>`<tr><td>${lab}</td>${os.map(o=>`<td class="${o.c.k==='no'?'hl':''}">${f(o)}</td>`).join('')}</tr>`;
  const related=PARTS.filter(x=>x.k!==p.k).slice(0,8);
  const siblings=b.models.filter(x=>x.slug!==m.slug).sort((a,c)=>Math.abs(a.tier-m.tier)-Math.abs(c.tier-m.tier)).slice(0,8);
  app.innerHTML=`
  <div class="ihero"><div class="wrap">
   <div class="crumb"><a href="#">হোম</a> › <a href="#brand-${b.slug}">${esc(b.name)}</a> › <a href="#model-${m.slug}">${esc(m.name)}</a> › ${p.bn}</div>
   <div class="igrid">
    <div class="ivis" id="ivis">${phoneSVG(p)}<span style="position:absolute;right:18px;bottom:62px;background:#fff;border-radius:14px;padding:8px;box-shadow:0 6px 18px rgba(0,0,0,.1)">${mimg(m)}</span><span class="badge" id="vbadge"></span><span class="badge r">✓ ১০০% ফিটিং গ্যারান্টি</span>
      <div class="chipsb"><span>📦 সারাদেশে ডেলিভারি</span><span>💵 চেক করে পেমেন্ট</span><span>🛠 ফিটিং সার্ভিস</span></div></div>
    <div>
     <span class="tag new">${esc(b.name)} · ${TIER[m.tier]}</span>
     <h1 class="ititle">${esc(m.full)}<br><span style="color:var(--g)">${p.bn}</span></h1>
     <p class="isub">${p.en} · শুধু ${esc(m.full)} এর জন্য তৈরি। টেস্ট করে প্যাক করা হয়, হাতে পেয়ে চেক করে টাকা দিন।</p>
     <div id="ispec" class="isub" style="display:none;background:#f3f7f5;border-radius:12px;padding:10px 12px;margin-top:8px"></div>
     <div class="pricebox" id="buy">
      <div class="bigpr"><b id="ipr"></b><s id="imrp"></s><span class="save" id="isave"></span></div>
      <div class="copts" id="copts">${os.map(o=>`<button class="copt ${o.stock===0?'out':''}" data-ck="${o.c.k}"><span class="dot"></span><span><b>${o.c.bn}${o.grade?' · গ্রেড '+o.grade:''}</b><small>🛡 ${o.c.w}${o.stock===0?' · স্টক আউট':''}</small></span><span class="p">${tk(o.price)}<small style="color:var(--r)"><s style="color:var(--mut);font-weight:400">${tk(o.mrp)}</s></small></span></button>`).join('')}</div>
      <p class="urg" id="iurg"></p>
      <div class="irow"><div class="stepper"><button id="qm">−</button><b id="qv">১</b><button id="qp">+</button></div>
       <label class="fitt"><input type="checkbox" id="fit"><span><b>টেকনিশিয়ান দিয়ে লাগিয়ে দিন</b><br><small style="color:var(--mut)">ঢাকায় আমাদের সার্ভিস পয়েন্টে, +${tk(SET.fit)}</small></span></label></div>
      <button class="btn red cta-main" id="ibuy">এখনই অর্ডার করুন →</button>
      <div class="cta2"><button class="btn ghost" id="icart">🛒 কার্টে যোগ করুন</button><a class="btn wa" id="iwa" target="_blank" rel="noopener">💬 WhatsApp-এ অর্ডার</a></div>
      <p style="text-align:center;margin:10px 0 0;font-size:14px">অথবা সরাসরি কল করুন: <a href="tel:+8801974585757" style="color:var(--g);font-weight:700">01974585757</a></p>
      <div class="minitrust"><span>✓ ক্যাশ অন ডেলিভারি</span><span>✓ বিকাশ / নগদ / রকেট</span><span>✓ ঢাকায় ২৪–৪৮ ঘণ্টা</span><span>✓ ঢাকার বাইরে Steadfast/Sundarban/SA Paribahan</span></div>
     </div>
     <p style="font-size:13.5px;color:var(--mut);margin:12px 4px 0" id="iseller"></p>
    </div>
   </div>
  </div></div>

  <section class="isec"><div class="wrap">
   <h2>কেন LaptopParts BD থেকে কিনবেন?</h2><p class="lead">দোকানে দোকানে ঘোরার দরকার নেই। সঠিক পার্টস, সঠিক দামে, আপনার দরজায়।</p>
   <div class="benefits"><div><i>🔍</i><b>টেস্ট করে পাঠানো</b><small>প্যাক করার আগে প্রতিটি পার্টস চেক করা হয়</small></div><div><i>💵</i><b>আগে দেখুন, পরে টাকা</b><small>ডেলিভারিম্যানের সামনে চেক করে পেমেন্ট</small></div><div><i>🛡</i><b>ওয়ারেন্টি</b><small>অরিজিনালে ৬ মাস, কপিতে ৭ দিন রিপ্লেসমেন্ট</small></div><div><i>🚚</i><b>৬৪ জেলায় ডেলিভারি</b><small>ঢাকায় ${tk(SET.din)}, ঢাকার বাইরে ${tk(SET.dout)}</small></div></div>
  </div></section>

  <section class="isec" style="padding-top:0"><div class="wrap"><div class="symp">
   <div><h2>আপনার ${esc(m.name)} এ কি এই সমস্যাগুলো হচ্ছে?</h2><p style="opacity:.75;margin:0 0 16px">তাহলে সম্ভবত ${p.bn} বদলানোর সময় হয়েছে।</p><ul>${symFor(p).map(s=>`<li>${s}</li>`).join('')}</ul></div>
   <div class="fix"><h3>সমাধান: নতুন ${p.bn}</h3><p style="margin:0 0 14px;opacity:.9">মাত্র <b style="font-family:Inter;font-size:22px">${tk(minP)}</b> থেকে শুরু। চাইলে আমাদের টেকনিশিয়ান লাগিয়ে দেবে, ল্যাপটপ আবার নতুনের মতো চলবে।</p><a class="btn red" href="#buy" style="width:100%">এখনই অর্ডার করুন</a></div>
  </div></div></section>

  <section class="isec" style="padding-top:0"><div class="wrap">
   <h2>কোনটা আপনার জন্য ঠিক?</h2><p class="lead">তিন ধরনের ${p.bn}। বাজেট আর প্রয়োজন অনুযায়ী বেছে নিন।</p>
   <div class="tblwrap"><table class="ctable"><thead><tr><th></th>${os.map(o=>`<th class="${o.c.k==='no'?'hl':''}">${o.c.bn}${o.c.k==='no'?'<span class="pick">সবচেয়ে জনপ্রিয়</span>':''}</th>`).join('')}</tr></thead><tbody>
    ${cRow('দাম',o=>`<b style="font-family:Inter;font-size:17px">${tk(o.price)}</b>`)}
    ${cRow('মান',o=>o.c.k==='no'?'⭐⭐⭐⭐⭐ কোম্পানির আসল':o.c.k==='nc'?'⭐⭐⭐ ভালো (AAA)':'⭐⭐⭐⭐ আসল, ব্যবহৃত')}
    ${cRow('ওয়ারেন্টি',o=>o.c.w)}
    ${cRow('কার জন্য',o=>o.c.k==='no'?'যারা সেরাটা চান':o.c.k==='nc'?'কম বাজেটে দ্রুত সমাধান':'কম দামে অরিজিনাল চান')}
    ${cRow('',o=>o.stock?`<button class="btn sm ${o.c.k==='no'?'red':''}" data-pick="${o.c.k}">এটা নেব</button>`:'<span class="stock no">স্টক আউট</span>')}
   </tbody></table></div>
  </div></section>

  <section class="isec" style="padding-top:0"><div class="wrap">
   <h2>পার্টসের বিস্তারিত</h2><p class="lead">অর্ডারের আগে মিলিয়ে নিন</p>
   <div class="specs"><table><tr><td>পার্টস</td><td><b>${p.bn}</b> (${p.en})</td></tr><tr><td>যে মডেলে লাগবে</td><td><b>${esc(m.full)}</b></td></tr><tr><td>ব্র্যান্ড</td><td>${esc(b.name)}</td></tr><tr><td>কন্ডিশন</td><td id="sp-c"></td></tr><tr><td>ওয়ারেন্টি</td><td id="sp-w"></td></tr></table>
   <table>${pnFor(m,p).length?`<tr><td>কম্প্যাটিবল পার্ট নম্বর</td><td><b style="font-family:Inter">${esc(pnFor(m,p).join(", "))}</b></td></tr>`:''}<tr><td>প্রোডাক্ট কোড</td><td style="font-family:Inter">LP-${(h(m.slug+p.k)%90000+10000)}</td></tr><tr><td>বিক্রেতা</td><td id="sp-s"></td></tr><tr><td>ডেলিভারি</td><td>ঢাকা ২৪–৪৮ ঘণ্টা · বাইরে ২–৪ দিন</td></tr><tr><td>রিটার্ন</td><td>ভুল বা ত্রুটিপূর্ণ হলে ফ্রি রিপ্লেসমেন্ট</td></tr><tr><td>ফিটিং</td><td>নিজে লাগালে স্ক্রিনগার্ড ও আঠা সাথে পাবেন</td></tr></table></div>
   ${ul.length?`<div class="panel" style="margin-top:16px"><h3 style="margin:0 0 6px">ব্যক্তিগত বিক্রেতাদের অফার</h3>${ul.map(userRow).join('')}</div>`:''}
  </div></section>

  <section class="isec" style="padding-top:0"><div class="wrap">
   <h2>অর্ডার করা খুব সহজ</h2><p class="lead">মাত্র ৩ ধাপে পার্টস আপনার হাতে</p>
   <div class="steps"><div><em>১</em><b>কন্ডিশন বেছে নিন</b><p>অরিজিনাল, কপি নাকি ইউজড, বাজেট অনুযায়ী সিলেক্ট করুন।</p></div><div><em>২</em><b>অর্ডার করুন</b><p>ওয়েবসাইটে, WhatsApp-এ অথবা 01974585757 নম্বরে কল করে।</p></div><div><em>৩</em><b>চেক করে টাকা দিন</b><p>পার্টস হাতে পেয়ে দেখে নিন, তারপর পেমেন্ট করুন।</p></div></div>
  </div></section>

  <section class="isec" style="padding-top:0"><div class="wrap">
   <h2>সাধারণ প্রশ্ন</h2><p class="lead">আরও কিছু জানার থাকলে WhatsApp করুন</p>
   <div class="faq">
    <details open><summary>এই ${p.bn} কি আমার ${esc(m.full)} এ ঠিকমতো লাগবে?</summary><p>হ্যাঁ। এটি শুধু ${esc(m.full)} এর জন্য। মডেল নিয়ে সন্দেহ থাকলে ল্যাপটপের নিচের স্টিকার (মডেল নম্বর) বা পুরনো পার্টসের গায়ে লেখা পার্ট নম্বরের ছবি WhatsApp-এ পাঠান, আমরা মিলিয়ে দেব।</p></details>
    <details><summary>পার্ট নম্বর মিলিয়ে নেব কীভাবে?</summary><p>একই মডেলের ভিন্ন ভার্সনে আলাদা পার্টস লাগতে পারে (যেমন ডিসপ্লের পিন সংখ্যা ৩০/৪০, টাচ বা নন-টাচ)। পুরনো পার্টসের গায়ে লেখা পার্ট নম্বর বা ল্যাপটপের নিচের স্টিকারের ছবি WhatsApp করুন (01974585757), অর্ডারের আগে আমরা মিলিয়ে দেব।</p></details>
    <details><summary>অরিজিনাল আর কপির মধ্যে পার্থক্য কী?</summary><p>অরিজিনাল কোম্পানির তৈরি, মান ও স্থায়িত্ব সেরা। কপি (OEM/AAA) থার্ড-পার্টি তৈরি, দাম প্রায় অর্ধেক, তবে রং, উজ্জ্বলতা বা ব্যাকআপে কিছুটা পার্থক্য থাকতে পারে।</p></details>
    <details><summary>ইউজড পার্টস কি নিরাপদ?</summary><p>ইউজড পার্টস অন্য ল্যাপটপ থেকে খোলা অরিজিনাল পার্টস। প্রতিটি টেস্ট করে গ্রেড দেওয়া হয়: A মানে প্রায় নতুনের মতো, B মানে হালকা দাগ আছে কিন্তু পুরোপুরি কাজ করে। সাথে ৩ দিনের চেকিং ওয়ারেন্টি।</p></details>
    <details><summary>নিজে লাগাতে পারব?</summary><p>অভিজ্ঞতা থাকলে পারবেন, তবে ভুল লাগালে ল্যাপটপের অন্য ক্ষতি হতে পারে। ঢাকায় আমাদের টেকনিশিয়ান ${tk(SET.fit)} এ লাগিয়ে দেয়। নিজে লাগিয়ে ক্ষতি করলে ওয়ারেন্টি থাকবে না।</p></details>
    <details><summary>পেমেন্ট কীভাবে করব?</summary><p>ক্যাশ অন ডেলিভারি (হাতে পেয়ে টাকা), অথবা বিকাশ, নগদ ও রকেটে। ${tk(SET.free)} এর বেশি অর্ডারে ডেলিভারি ফ্রি।</p></details>
    <details><summary>সমস্যা হলে রিটার্ন করা যাবে?</summary><p>ভুল বা ত্রুটিপূর্ণ পার্টস হলে ওয়ারেন্টির মধ্যে ফ্রি রিপ্লেসমেন্ট। ফিজিক্যাল ড্যামেজ বা ভাঙা হলে ওয়ারেন্টি প্রযোজ্য নয়।</p></details>
   </div>
  </div></section>

  <section class="isec" style="padding-top:0"><div class="wrap">
   <div class="sh"><div><h2 style="text-align:left">${esc(m.name)} এর অন্যান্য পার্টস</h2></div><a href="#model-${m.slug}">সব পার্টস →</a></div>
   <div class="grid g-cat">${related.map(x=>`<a class="ccard" href="${itemHref(m,x)}"><span class="ib">${icon(x.i)}</span><b>${x.bn}</b><small>শুরু ${tk(Math.min(...offers(m,x).map(o=>o.price)))}</small></a>`).join('')}</div>
   <div class="sh" style="margin-top:28px"><div><h2 style="text-align:left">অন্য ${esc(b.name)} মডেলের ${p.bn}</h2></div></div>
   <div class="grid g-model">${siblings.map(x=>`<a class="mcard" href="${itemHref(x,p)}">${mimg(x)}<span><b>${esc(x.full)}</b><small>শুরু <b style="display:inline;color:var(--g);font-family:Inter">${tk(Math.min(...offers(x,p).map(o=>o.price)))}</b></small></span></a>`).join('')}</div>
  </div></section>

  <section class="isec" style="padding-top:0"><div class="wrap"><div class="fcta">
   <h2>এখনো সিদ্ধান্ত নিতে পারছেন না?</h2><p style="margin:0;opacity:.85">আমাদের টেকনিশিয়ানের সাথে ফ্রি পরামর্শ নিন। কোন পার্টস লাগবে আমরা বলে দেব।</p>
   <span class="num">01974585757</span>
   <div class="contactbox" style="justify-content:center"><a class="btn red" href="#buy">অর্ডার করুন</a><a class="btn wa" target="_blank" rel="noopener" href="${waLink('আসসালামু আলাইকুম, '+title+' নিয়ে জানতে চাই।')}">💬 WhatsApp</a><a class="btn" style="background:#fff;color:var(--g)" href="tel:+8801974585757">☎ কল করুন</a></div>
   <p style="margin:14px 0 0;opacity:.8;font-size:14px">ইমেইল: ${MAIL}</p>
  </div></div></section>

  <div class="sbar" id="sbar"><div class="t"><b id="sbp"></b><small>${esc(title)}</small></div><a class="btn wa sm" id="sbwa" target="_blank" rel="noopener">💬</a><button class="btn red" id="sbbuy">অর্ডার করুন</button></div>`;
  loadSpec(m.slug).then(sp=>{const el=document.getElementById('ispec');if(!el||!sp)return;const rows=[];
    if((p.k==='charger'||p.k==='dc-jack'||p.k==='motherboard')&&sp.w)rows.push(`🔌 <b>চার্জার:</b> ${esc(sp.w)} · ${esc(sp.c)}`);
    if((p.k==='motherboard'||p.k==='charger')&&sp.r)rows.push(`🧠 <b>RAM:</b> ${esc(sp.r)}`);
    if(rows.length){el.innerHTML=rows.join('<br>')+'<br><small style="color:var(--mut)">অর্ডারের আগে পুরনো পার্টসের লেবেলের ছবি WhatsApp করলে আমরা মিলিয়ে দেব।</small>';el.style.display='block'}});
  document.body.classList.add('has-bar');

  const upd=()=>{
    const fit=$('#fit').checked;fitPref=fit;
    const total=sel.price*qty+(fit?SET.fit:0);
    $('#ipr').textContent=tk(total);$('#imrp').textContent=tk(sel.mrp*qty+(fit?SET.fit:0));
    $('#isave').textContent=bn(Math.round((1-sel.price/sel.mrp)*100))+'% ছাড়';
    $('#vbadge').textContent='-'+bn(Math.round((1-sel.price/sel.mrp)*100))+'%';
    $('#qv').textContent=bn(qty);$('#sbp').textContent=tk(total);
    document.querySelectorAll('#copts .copt').forEach(x=>x.classList.toggle('on',x.dataset.ck===sel.c.k));
    $('#iurg').className='urg'+(sel.stock>3?' ok2':'');
    $('#iurg').innerHTML=sel.stock===0?'⛔ এই কন্ডিশন এখন স্টকে নেই। অন্যটি বেছে নিন বা WhatsApp-এ জিজ্ঞেস করুন':sel.stock<4?`🔥 তাড়াতাড়ি করুন! মাত্র ${bn(sel.stock)}টি বাকি আছে`:'✓ স্টকে আছে, আজ অর্ডার করলে দ্রুত ডেলিভারি';
    const dis=sel.stock===0;['#ibuy','#icart','#sbbuy'].forEach(s=>$(s).disabled=dis);
    $('#iseller').textContent=`🏪 বিক্রেতা: ${sel.seller.n}, ${sel.seller.a}`;
    $('#sp-c').textContent=sel.c.bn+(sel.grade?' · গ্রেড '+sel.grade:'');$('#sp-w').textContent=sel.c.w;$('#sp-s').textContent=sel.seller.n+', '+sel.seller.a;
    const wt=waLink(`আসসালামু আলাইকুম, আমি অর্ডার করতে চাই:\n${title}\nকন্ডিশন: ${sel.c.bn}${sel.grade?' (গ্রেড '+sel.grade+')':''}\nপরিমাণ: ${qty}\nফিটিং সার্ভিস: ${fit?'হ্যাঁ':'না'}\nমোট: ${tk(total)}\nপ্রোডাক্ট কোড: LP-${h(m.slug+p.k)%90000+10000}`);
    $('#iwa').href=wt;$('#sbwa').href=wt;
  };
  const item=()=>({id:sel.id,title:p.bn,part:p.k,model:m.full,cond:sel.c.bn+(sel.grade?' · গ্রেড '+sel.grade:''),cls:sel.c.cls,price:sel.price});
  const addN=()=>{for(let i=0;i<qty;i++)addCart(item())};
  const pick=k=>{const o=os.find(x=>x.c.k===k);if(o){sel=o;upd()}};
  $('#copts').onclick=e=>{const c=e.target.closest('.copt');if(c)pick(c.dataset.ck)};
  document.querySelectorAll('[data-pick]').forEach(bt=>bt.onclick=()=>{pick(bt.dataset.pick);$('#buy').scrollIntoView({behavior:'smooth',block:'center'})});
  $('#qm').onclick=()=>{if(qty>1){qty--;upd()}};$('#qp').onclick=()=>{if(qty<Math.max(1,sel.stock)){qty++;upd()}else toast('স্টকে এর বেশি নেই')};
  $('#fit').onchange=upd;
  $('#icart').onclick=()=>{addN()};
  const buyNow=()=>{const f=fitPref;addN();fitPref=f;checkout()};
  $('#ibuy').onclick=buyNow;$('#sbbuy').onclick=buyNow;
  try{new IntersectionObserver(([en])=>$('#sbar')&&$('#sbar').classList.toggle('on',!en.isIntersecting)).observe($('#buy'))}catch(e){$('#sbar').classList.add('on')}
  upd();
}
function viewAZ(){
  const L=['সব',...'ABCDEFGHIJKLMNOPQRSTUVWXYZ','0-9'];
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › সব মডেল A–Z</div><h1>সব ল্যাপটপ মডেল A–Z</h1><p>${bn(BRANDS.length)}টি ব্র্যান্ডের ${bn(MODELS.length)}টি মডেল। অক্ষর, অঞ্চল বা ব্র্যান্ড দিয়ে খুঁজুন।</p></div></div>
  <div class="wrap"><div class="toolbar"><input class="fin" id="azq" placeholder="মডেলের নাম লিখুন… (যেমন: 3520, T480, X515)" style="flex:1;min-width:220px;max-width:420px">
   <select class="fin" id="azr"><option value="">সব অঞ্চল</option>${Object.entries(REG).map(([k,v])=>`<option value="${k}">${v} ব্র্যান্ড</option>`).join('')}</select>
   <select class="fin" id="azb"><option value="">সব ব্র্যান্ড</option>${BRANDS.map(b=>`<option>${esc(b.name)}</option>`).join('')}</select></div>
   <div class="chips azl" id="azl">${L.map((x,i)=>`<button class="chip ${i?'':'on'}" data-l="${x}">${x}</button>`).join('')}</div>
   <p id="azc" style="color:var(--mut);font-size:14px;margin:12px 0 4px"></p>
   <div id="azout"></div>
   <div class="panel" style="margin:26px 0 10px"><h3 style="margin:0 0 4px">আপনার মডেল তালিকায় নেই?</h3><p style="margin:0 0 4px;color:var(--mut)">কোনো মডেল বাদ পড়বে না। মডেলের নাম লিখে রিকোয়েস্ট দিন বা WhatsApp করুন, আমরা পার্টস খুঁজে দেব।</p>
   <div class="contactbox" style="margin-bottom:14px"><a class="btn wa" target="_blank" rel="noopener" href="${waLink('আসসালামু আলাইকুম, আমার ল্যাপটপের মডেল তালিকায় নেই। মডেল: ')}">💬 WhatsApp: 01974585757</a><a class="btn ghost" href="tel:+8801974585757">☎ 01974585757</a></div>${reqForm('','display')}</div></div>`;
  let l='সব';
  const keyOf=m=>m.name.replace(/^(iPhone|Galaxy|Pixel|Xperia)\s*/,'').trim();
  const draw=()=>{const q=$('#azq').value.toLowerCase().trim(),r=$('#azr').value,b=$('#azb').value;
    const list=MODELS.filter(m=>(!r||regionOf(m.brand)===r)&&(!b||m.brand===b)&&(!q||m.full.toLowerCase().includes(q))&&(l==='সব'||(l==='0-9'?/^[0-9]/.test(keyOf(m)):keyOf(m).toUpperCase().startsWith(l)))).sort((a,c)=>a.full.localeCompare(c.full,'en',{numeric:true}));
    $('#azc').textContent=bn(list.length)+'টি মডেল';
    const groups={};list.forEach(m=>(groups[m.brand]=groups[m.brand]||[]).push(m));
    $('#azout').innerHTML=Object.keys(groups).sort().map(g=>`<div class="azg"><h3>${esc(g)} <small>${REG[regionOf(g)]}</small></h3><div class="azlist">${groups[g].map(m=>`<a href="#model-${m.slug}">${esc(m.full)}</a>`).join('')}</div></div>`).join('')||'<div class="empty">কোনো মডেল পাওয়া যায়নি। নিচে রিকোয়েস্ট দিন।</div>';
    fixLinks($('#azout'));};
  $('#azq').oninput=draw;$('#azr').onchange=draw;$('#azb').onchange=draw;
  $('#azl').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;l=c.dataset.l;$('#azl').querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===c));draw()};draw();
}
/* ===================== ACCOUNT VIEWS ===================== */
function authShell(title,sub,inner){return `<section><div class="wrap" style="max-width:480px"><div class="panel" style="padding:26px"><div style="text-align:center;margin-bottom:16px">${LOGO_MARK}<h1 style="margin:10px 0 4px;font-size:26px">${title}</h1><p style="margin:0;color:var(--mut)">${sub}</p></div>${inner}</div></div></section>`}
function viewLogin(){
  if(ME)return go(ME.role==='admin'?'admin':'account');
  app.innerHTML=authShell('লগইন করুন','অর্ডার ট্র্যাক করুন, দ্রুত চেকআউট করুন',`<form class="form" id="lf" style="grid-template-columns:1fr">
    <label>মোবাইল নম্বর বা ইমেইল<input name="id" required autocomplete="username" placeholder="01XXXXXXXXX / email"></label>
    <label>পাসওয়ার্ড<input name="password" type="password" required autocomplete="current-password"></label>${tsSlot()}
    <div class="err"></div><button class="btn red" style="width:100%">লগইন</button>
    <p style="text-align:center;margin:4px 0 0">অ্যাকাউন্ট নেই? <a href="#register" style="color:var(--g);font-weight:700">রেজিস্ট্রেশন করুন</a></p>
    <p style="text-align:center;margin:0;font-size:13px;color:var(--mut)">পাসওয়ার্ড ভুলে গেছেন? WhatsApp করুন: <a href="${waLink('পাসওয়ার্ড রিসেট করতে চাই। আমার নম্বর: ')}" target="_blank" rel="noopener" style="color:var(--g)">01974585757</a></p>
    ${ST?'':'<div class="ok" style="font-size:13.5px">প্রিভিউ ডেমো: <b>info@laptoppartsbd.com</b> ইমেইল দিয়ে রেজিস্টার করলে সেই অ্যাকাউন্ট অ্যাডমিন হবে। <button type="button" class="btn sm" id="demoAdmin" style="margin-top:6px">এক ক্লিকে ডেমো অ্যাডমিন</button></div>'}
  </form>`);
  const f=$('#lf');tsRender(f);
  f.onsubmit=async e=>{e.preventDefault();const er=f.querySelector('.err');er.textContent='';
    try{let id=en(FE(f,'id').value.trim());if(/^[০-৯0-9+\s-]+$/.test(id))id=id.replace(/\D/g,'').replace(/^880/,'0');
      const r=await api('POST','/api/auth/login',{id,password:FE(f,'password').value,ts:tsToken(f)});ME=r.user;afterAuth()}catch(x){er.textContent=x.message}};
  const da=$('#demoAdmin');if(da)da.onclick=async()=>{try{const r=await api('POST','/api/auth/login',{id:'info@laptoppartsbd.com',password:'admin123'});ME=r.user}catch(x){const r=await api('POST','/api/auth/register',{name:'Admin',phone:'01974585757',email:'info@laptoppartsbd.com',password:'admin123'});ME=r.user}afterAuth()};
}
function viewRegister(){
  if(ME)return go('account');
  app.innerHTML=authShell('নতুন অ্যাকাউন্ট','১ মিনিটেই রেজিস্ট্রেশন, সম্পূর্ণ ফ্রি',`<form class="form" id="rf" style="grid-template-columns:1fr">
    <label>আপনার নাম<input name="name" required autocomplete="name"></label>
    <label>মোবাইল নম্বর<input name="phone" required placeholder="01XXXXXXXXX" inputmode="tel" autocomplete="tel"></label>
    <label>ইমেইল (ঐচ্ছিক)<input name="email" type="email" autocomplete="email"></label>
    <label>পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)<input name="password" type="password" required minlength="6" autocomplete="new-password"></label>${tsSlot()}
    <div class="err"></div><button class="btn red" style="width:100%">রেজিস্ট্রেশন করুন</button>
    <p style="text-align:center;margin:4px 0 0">আগে থেকেই অ্যাকাউন্ট আছে? <a href="#login" style="color:var(--g);font-weight:700">লগইন</a></p></form>`);
  const f=$('#rf');tsRender(f);
  f.onsubmit=async e=>{e.preventDefault();const er=f.querySelector('.err');const ph=en(FE(f,'phone').value).replace(/\D/g,'').replace(/^880/,'0');
    if(!/^01[3-9]\d{8}$/.test(ph))return er.textContent='সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)';
    try{const r=await api('POST','/api/auth/register',{name:FE(f,'name').value.trim(),phone:ph,email:FE(f,'email').value.trim(),password:FE(f,'password').value,ts:tsToken(f)});ME=r.user;afterAuth()}catch(x){er.textContent=x.message}};
}
function afterAuth(){updateAcct();toast('✓ স্বাগতম, '+ME.name);go(ME.role==='admin'?'admin':'account')}
function updateAcct(){const a=document.getElementById('acctLink');if(a){a.textContent=ME?'👤 '+ME.name.split(' ')[0]:'👤 লগইন';a.setAttribute('href',ST?(ME?'/account/':'/login/'):(ME?'#account':'#login'))}
  const b=document.querySelector('#bnav [data-nav=account]');if(b)b.setAttribute('href',ST?(ME?'/account/':'/login/'):(ME?'#account':'#login'));
  const ad=document.getElementById('admLink');if(ad)ad.style.display=ME&&ME.role==='admin'?'':'none';const sa=document.getElementById('smAdm');if(sa)sa.style.display=ME&&ME.role==='admin'?'':'none'}
async function viewAccount(){
  if(!ME)return go('login');
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › আমার অ্যাকাউন্ট</div><h1>আসসালামু আলাইকুম, ${esc(ME.name)}</h1><p>${esc(ME.phone)}${ME.email?' · '+esc(ME.email):''}</p>
   <div class="contactbox">${ME.role==='admin'?'<a class="btn red" href="#admin">⚙ অ্যাডমিন প্যানেল</a>':''}<a class="btn ghost" href="#sell">➕ পার্টস বিক্রি করুন</a><button class="btn ghost" id="lo">লগআউট</button></div></div></div>
   <section><div class="wrap"><h2 style="margin:0 0 12px">আমার অর্ডার</h2><div id="myo"><div class="empty">লোড হচ্ছে…</div></div>
   <h2 style="margin:28px 0 12px">আমার বিজ্ঞাপন</h2><div id="myl"><div class="empty">লোড হচ্ছে…</div></div></div></section>`;
  fixLinks(app);
  $('#lo').onclick=async()=>{await api('POST','/api/auth/logout').catch(()=>{});ME=null;updateAcct();go('')};
  try{const {orders}=await api('GET','/api/orders/mine');$('#myo').innerHTML=orders.length?orders.map(o=>`<div class="panel" style="margin-bottom:10px;padding:16px"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><b>অর্ডার ${esc(o.code)}</b><span class="tag ${STCLS[o.status]}">${STATUS[o.status]||o.status}</span></div><div style="color:var(--mut);font-size:13.5px;margin:4px 0 8px">${new Date(o.created).toLocaleString('en-GB')} · ${tk(o.total)} · ${esc(o.pay)}${o.paid?' · <b style="color:var(--g)">✓ পরিশোধিত</b>':''}</div>${o.tracking?`<div class="ok" style="padding:8px 12px;margin-bottom:8px;font-size:14px">🚚 ${esc(o.courier||'কুরিয়ার')} · ট্র্যাকিং নম্বর: <b>${esc(o.tracking)}</b></div>`:''}${(o.items||[]).map(i=>`<div style="font-size:14px">• ${esc(i.model)}: ${esc(i.title)} (${esc(i.cond)}) ×${i.q}</div>`).join('')}</div>`).join(''):'<div class="empty">এখনো কোনো অর্ডার নেই। <a href="#" style="color:var(--g)">কেনাকাটা শুরু করুন</a></div>'}catch(x){$('#myo').innerHTML=`<div class="empty">${esc(x.message)}</div>`}
  try{const {listings:ls}=await api('GET','/api/listings/mine');$('#myl').innerHTML=ls.length?ls.map(l=>`<div class="panel" style="margin-bottom:8px;padding:14px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><span>${esc(BY[l.model]?.full||l.model)}: ${esc(PBY[l.part]?.bn||l.part)} · ${tk(l.price)}</span><span class="tag ${l.status==='approved'?'new':l.status==='rejected'?'user':'used'}">${{pending:'অনুমোদনের অপেক্ষায়',approved:'প্রকাশিত',rejected:'বাতিল'}[l.status]}</span></div>`).join(''):'<div class="empty">কোনো বিজ্ঞাপন নেই</div>'}catch(x){$('#myl').innerHTML=''}
  fixLinks(app);
}

/* ===================== ADMIN PANEL ===================== */
let ATAB='dash';
const ATABS=[['dash','📊 ড্যাশবোর্ড'],['orders','🧾 অর্ডার'],['visits','👥 ভিজিটর'],['products','💰 দাম ও স্টক'],['models','📱 মডেল যোগ'],['listings','🏷 ইউজড বিজ্ঞাপন'],['requests','📨 রিকোয়েস্ট'],['users','👤 ইউজার'],['notify','🔔 SMS ও ইমেইল'],['facebook','📣 Facebook পোস্ট'],['integrations','🔌 কুরিয়ার ও পেমেন্ট'],['images','🖼 লোগো ও ছবি'],['errors','⚠ এরর লগ'],['settings','⚙ সেটিংস']];
function viewAdmin(){
  if(!ME){return go('login')}
  if(ME.role!=='admin'){app.innerHTML=authShell('অনুমতি নেই','এই পেজ শুধু অ্যাডমিনের জন্য','<a class="btn" href="#" style="width:100%">হোমে ফিরে যান</a>');fixLinks(app);return}
  app.innerHTML=`<div class="adm"><aside class="admside"><div class="admhd">${LOGO_MARK}<div><b>অ্যাডমিন প্যানেল</b><small>${esc(ME.name)}</small></div></div>
    <nav id="atabs">${ATABS.map(([k,t])=>`<button data-at="${k}" class="${k===ATAB?'on':''}">${t}<i id="ab-${k}"></i></button>`).join('')}</nav>
    <a class="btn ghost sm" href="#" style="margin:12px">← সাইটে ফিরুন</a></aside><div class="admmain" id="amain"></div></div>`;
  fixLinks(app);
  $('#atabs').onclick=e=>{const b=e.target.closest('[data-at]');if(!b)return;ATAB=b.dataset.at;$('#atabs').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));adminTab()};
  adminTab();startOrderWatch();
  api('GET','/api/admin/stats').then(s=>{const set=(k,v)=>{const el=document.getElementById('ab-'+k);if(el&&v)el.textContent=bn(v)};set('orders',s.pending);set('listings',s.listingsPending);set('requests',s.requestsOpen);set('errors',s.errors)}).catch(()=>{});
}
const A=()=>$('#amain');
const aerr=x=>A().innerHTML=`<div class="empty">⚠ ${esc(x.message)}</div>`;
const fmtD=s=>s?new Date(s).toLocaleString('en-GB',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}):'';
const bars=(rows,max)=>rows.length?rows.map(([k,v])=>`<div class="abar"><span title="${esc(k)}">${esc(k)}</span><i style="width:${Math.max(4,v/max*100)}%"></i><b>${bn(v)}</b></div>`).join(''):'<div class="empty" style="padding:14px">এখনো ডেটা নেই</div>';
async function adminTab(){
  const el=A();el.innerHTML='<div class="empty">লোড হচ্ছে…</div>';
  try{
  if(ATAB==='dash'){const s=await api('GET','/api/admin/stats');const v=await api('GET','/api/admin/visits?days=7');const o=await api('GET','/api/admin/orders');
    el.innerHTML=`<h2>ড্যাশবোর্ড</h2><div class="kpis">
     <div><small>আজকের ভিজিটর</small><b>${bn(s.visitsToday)}</b></div><div><small>নতুন অর্ডার (অপেক্ষায়)</small><b style="color:var(--r)">${bn(s.pending)}</b></div><div><small>আজকের অর্ডার</small><b>${bn(s.today)}</b></div><div><small>ডেলিভারড বিক্রি</small><b>${tk(s.revenue)}</b></div>
     <div><small>চলমান অর্ডারের মূল্য</small><b>${tk(s.pipeline)}</b></div><div><small>অনুমোদন বাকি বিজ্ঞাপন</small><b>${bn(s.listingsPending)}</b></div><div><small>খোলা রিকোয়েস্ট</small><b>${bn(s.requestsOpen)}</b></div><div><small>মোট ইউজার</small><b>${bn(s.users)}</b></div></div>
     <div class="agrid"><div class="apanel"><h3>সর্বশেষ অর্ডার</h3>${o.items.slice(0,6).map(x=>`<div class="arow"><span><b>${esc(x.code)}</b> · ${esc(x.name)}</span><span class="tag ${STCLS[x.status]}">${STATUS[x.status]}</span><b>${tk(x.total)}</b></div>`).join('')||'<div class="empty" style="padding:14px">এখনো অর্ডার নেই</div>'}</div>
     <div class="apanel"><h3>ভিজিটর কোথা থেকে আসছে (৭ দিন)</h3>${bars(v.sources,Math.max(1,...v.sources.map(x=>x[1])))}</div>
     <div class="apanel"><h3>সবচেয়ে বেশি দেখা পেজ</h3>${bars(v.pages.slice(0,6),Math.max(1,...v.pages.map(x=>x[1])))}</div>
     <div class="apanel"><h3>মানুষ যা সার্চ করছে</h3>${bars(v.searches.slice(0,6),Math.max(1,...v.searches.map(x=>x[1])))}</div></div>`}
  if(ATAB==='visits'){let days=+(el.dataset.days||7);const v=await api('GET','/api/admin/visits?days='+days);const mx=a=>Math.max(1,...a.map(x=>x[1]));const dmax=Math.max(1,...v.days.map(x=>x[1]));
    el.innerHTML=`<div class="ahead"><h2>ভিজিটর অ্যানালিটিক্স</h2><div class="chips">${[1,7,30,90].map(d=>`<button class="chip ${d===days?'on':''}" data-days="${d}">${d===1?'আজ':bn(d)+' দিন'}</button>`).join('')}</div></div>
     <div class="kpis"><div><small>ভিজিটর</small><b>${bn(v.visitors)}</b></div><div><small>পেজ ভিউ</small><b>${bn(v.pageviews)}</b></div><div><small>সার্চ</small><b>${bn(v.searches.reduce((a,x)=>a+x[1],0))}</b></div><div><small>প্রতি ভিজিটরে পেজ</small><b>${v.visitors?bn((v.pageviews/v.visitors).toFixed(1)):'০'}</b></div></div>
     <div class="apanel"><h3>দিন অনুযায়ী পেজ ভিউ</h3><div class="vchart">${v.days.map(([d,pv,u])=>`<div title="${d}: ${pv} ভিউ, ${u} ভিজিটর"><i style="height:${pv/dmax*100}%"></i><small>${d.slice(5)}</small></div>`).join('')||'<div class="empty">ডেটা নেই</div>'}</div></div>
     <div class="agrid"><div class="apanel"><h3>🔗 কোথা থেকে এসেছে (সোর্স)</h3>${bars(v.sources,mx(v.sources))}</div><div class="apanel"><h3>🌍 দেশ</h3>${bars(v.countries,mx(v.countries))}</div>
     <div class="apanel"><h3>🏙 শহর</h3>${bars(v.cities,mx(v.cities))}</div><div class="apanel"><h3>📱 ডিভাইস</h3>${bars(v.devices,mx(v.devices))}</div>
     <div class="apanel"><h3>📄 কোন পেজ দেখছে</h3>${bars(v.pages,mx(v.pages))}</div><div class="apanel"><h3>🔍 কী সার্চ করছে</h3>${bars(v.searches,mx(v.searches))}</div></div>
     <div class="apanel"><h3>লাইভ: সর্বশেষ ভিজিট</h3><div class="tblwrap"><table class="atable"><tr><th>সময়</th><th>পেজ</th><th>সোর্স</th><th>লোকেশন</th><th>ডিভাইস</th></tr>${v.recent.map(x=>`<tr><td>${fmtD(x.created)}</td><td>${x.type==='search'?'🔍 '+esc(x.q):esc(x.title||x.path)}</td><td>${esc(x.source||'')}</td><td>${esc([x.city,x.country].filter(Boolean).join(', '))}</td><td>${esc(x.device||'')}</td></tr>`).join('')}</table></div></div>`;
    el.querySelectorAll('[data-days]').forEach(b=>b.onclick=()=>{el.dataset.days=b.dataset.days;adminTab()})}
  if(ATAB==='orders'){const st=el.dataset.st||'';const {items}=await api('GET','/api/admin/orders'+(st?'?status='+st:''));
    el.innerHTML=`<div class="ahead"><h2>অর্ডার</h2><div class="chips"><button class="chip ${st?'':'on'}" data-st="">সব</button>${Object.entries(STATUS).map(([k,v])=>`<button class="chip ${st===k?'on':''}" data-st="${k}">${v}</button>`).join('')}</div></div>
     <div class="tblwrap"><table class="atable"><tr><th>অর্ডার</th><th>সময়</th><th>কাস্টমার</th><th>আইটেম</th><th>মোট</th><th>পেমেন্ট</th><th>স্ট্যাটাস</th><th></th></tr>
     ${items.map(o=>`<tr><td><b>${esc(o.code)}</b></td><td>${fmtD(o.created)}</td><td>${esc(o.name)}<br><small>${esc(o.phone)}</small></td><td>${(o.items||[]).length}টি</td><td><b>${tk(o.total)}</b></td><td>${esc(o.pay)}</td><td><span class="tag ${STCLS[o.status]}">${STATUS[o.status]}</span></td><td><button class="btn sm" data-oid="${o.id}">দেখুন</button></td></tr>`).join('')}</table></div>${items.length?'':'<div class="empty">কোনো অর্ডার নেই</div>'}<div id="odet"></div>`;
    el.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{el.dataset.st=b.dataset.st;adminTab()});
    el.querySelectorAll('[data-oid]').forEach(b=>b.onclick=()=>{const o=items.find(x=>x.id==b.dataset.oid);
      $('#odet').innerHTML=`<div class="apanel" style="margin-top:16px"><h3>অর্ডার ${esc(o.code)}</h3><div class="agrid"><div><p><b>${esc(o.name)}</b><br>📞 ${esc(o.phone)}<br>📍 ${esc(o.address)}<br>এলাকা: ${o.zone==SET.dout?'ঢাকার বাইরে':'ঢাকার ভেতরে'} · ফিটিং: ${o.fit?'হ্যাঁ':'না'} · পেমেন্ট: ${esc(o.pay)}</p>
       <div class="contactbox"><a class="btn wa sm" target="_blank" rel="noopener" href="https://wa.me/88${esc(o.phone)}?text=${encodeURIComponent('আসসালামু আলাইকুম, LaptopParts BD থেকে বলছি। আপনার অর্ডার '+o.code+' কনফার্ম করতে চাই।')}">💬 কাস্টমারকে WhatsApp</a><a class="btn ghost sm" href="tel:${esc(o.phone)}">☎ কল</a></div></div>
       <div>${(o.items||[]).map(i=>`<div class="arow"><span>${esc(i.model)}: ${esc(i.title)}<br><small>${esc(i.cond)} ×${i.q}</small></span><b>${tk(i.price*i.q)}</b></div>`).join('')}<div class="arow"><span>ডেলিভারি + ফিটিং</span><b>${tk((+o.delivery||0)+(+o.fit_fee||0))}</b></div><div class="arow"><b>মোট</b><b>${tk(o.total)}</b></div></div></div>
       <div class="apanel" style="margin:12px 0 0;background:var(--bg)"><h3>🚚 কুরিয়ার ও পেমেন্ট</h3><div class="arow"><span>পেমেন্ট</span><b>${o.paid?'<span class="tag new">✓ অনলাইনে পরিশোধিত</span>':o.pay==='COD'?'ক্যাশ অন ডেলিভারি':esc(o.pay)+' (অপেক্ষায়)'}</b></div>${o.tracking?`<div class="arow"><span>${esc(o.courier||'')}</span><b>ট্র্যাকিং: ${esc(o.tracking)}${o.courier_status?' · '+esc(o.courier_status):''}</b></div>`:''}<div class="contactbox"><button class="btn sm" id="osf">🚚 Steadfast এ পার্সেল বুক করুন</button>${o.tracking?'<button class="btn ghost sm" id="osfs">🔄 কুরিয়ার স্ট্যাটাস চেক</button>':''}</div><div class="form" style="margin-top:10px"><label>অন্য কুরিয়ার (নাম)<input id="ocr" value="${esc(o.courier||'')}" placeholder="Pathao / RedX / Sundarban"></label><label>ট্র্যাকিং নম্বর<input id="otr" value="${esc(o.tracking||'')}"></label></div></div>
       <div class="form" style="margin-top:12px"><label>স্ট্যাটাস<select id="ost">${Object.entries(STATUS).map(([k,v])=>`<option value="${k}" ${k===o.status?'selected':''}>${v}</option>`).join('')}</select></label><label>নোট (শুধু অ্যাডমিন দেখবে)<input id="ono" value="${esc(o.note||'')}"></label><div class="full"><button class="btn" id="osv">সেভ করুন</button> <small class="amut">স্ট্যাটাস বদলালে কাস্টমার অটো SMS ও ইমেইল পাবে</small></div></div><div class="form" style="margin-top:12px"><label class="full">কাস্টমারকে নিজের মেসেজ পাঠান (SMS + ইমেইল)<textarea id="omsg" rows="2" placeholder="যেমন: আপনার পার্টস আজ বিকেলে পৌঁছাবে"></textarea></label><div class="full"><button class="btn ghost" id="osend">📨 পাঠান</button></div></div></div>`;
      $('#osf').onclick=async()=>{try{const r=await api('POST','/api/admin/courier/'+o.id,{});toast('✓ পার্সেল বুক হয়েছে: '+r.tracking);adminTab()}catch(x){toast('⚠ '+x.message)}};
      const sfs=$('#osfs');if(sfs)sfs.onclick=async()=>{try{const r=await api('GET','/api/admin/courier/'+o.id);toast('কুরিয়ার স্ট্যাটাস: '+r.status);adminTab()}catch(x){toast('⚠ '+x.message)}};
      $('#osend').onclick=async()=>{const m=$('#omsg').value.trim();if(!m)return;await api('POST','/api/admin/notify',{phone:o.phone,email:o.email,subject:'অর্ডার '+o.code+' সম্পর্কে',message:m});toast('✓ মেসেজ পাঠানো হয়েছে');$('#omsg').value=''};
      $('#osv').onclick=async()=>{await api('PATCH','/api/admin/orders/'+o.id,{status:$('#ost').value,note:$('#ono').value,courier:$('#ocr').value.trim(),tracking:$('#otr').value.trim()});toast('✓ আপডেট হয়েছে');adminTab()};$('#odet').scrollIntoView({behavior:'smooth'})})}
  if(ATAB==='products'){
    el.innerHTML=`<h2>দাম ও স্টক</h2><p class="amut">যেকোনো মডেলের যেকোনো পার্টসের দাম, স্টক ও কম্প্যাটিবল পার্ট নম্বর (কমা দিয়ে একাধিক) দিন। পার্ট নম্বর দিলে কাস্টমার সেটা দিয়েও সার্চ করে পাবে। খালি রাখলে অটো দাম থাকবে। ব্র্যান্ডের তালিকার শেষে “ইউনিভার্সাল পার্টস” থেকে RAM/SSD/অ্যাডাপ্টারের দাম বদলান।</p>
     <div class="form"><label>ব্র্যান্ড<select id="pb">${BRANDS.map(b=>`<option>${esc(b.name)}</option>`).join('')}<option value="__univ">💾 ইউনিভার্সাল পার্টস (RAM/SSD/অ্যাডাপ্টার)</option></select></label><label>মডেল<select id="pm"></select></label></div>
     <div id="ptbl" style="margin-top:14px"></div>
     <div class="apanel" style="margin-top:18px"><h3>📥 CSV থেকে দাম ইমপোর্ট (পুরনো সাইট/এক্সেল থেকে)</h3><p class="amut" style="margin:0 0 8px">প্রতি লাইনে: <code>model,part,condition,price,stock,part_number</code>। condition = new / copy / used। model পুরনো সাইটের slug হলেও চলবে (যেমন lenovo-thinkpad-t-t480), part = battery, charger, display, keyboard ইত্যাদি। এক্সেল থেকে কপি করে পেস্ট করুন।</p><textarea id="csvin" rows="6" style="width:100%;border:1.5px solid var(--line);border-radius:10px;padding:10px;font-family:Inter,monospace;font-size:13px" placeholder="dell-latitude-7490,battery,used,2900,5,
lenovo-thinkpad-t-t480,charger,new,1150,10,
apple-macbook-air-a2337-m1,battery,used,7650,2,A2389"></textarea><div class="contactbox"><button class="btn" id="csvgo">ইমপোর্ট করুন</button><span id="csvres" class="amut" style="margin:0"></span></div></div>
     <div class="apanel" style="margin-top:18px"><h3>একসাথে দাম বাড়ান/কমান</h3><div class="form"><label>ব্র্যান্ড<select id="bb">${BRANDS.map(b=>`<option>${esc(b.name)}</option>`).join('')}</select></label><label>পার্টস<select id="bp"><option value="">সব পার্টস</option>${partOptions('')}</select></label><label>কন্ডিশন<select id="bc"><option value="">সব</option>${COND.map(c=>`<option value="${c.k}">${c.bn}</option>`).join('')}</select></label><label>পরিবর্তন (%)<input id="bpct" type="number" placeholder="যেমন: 10 বা -5"></label><div class="full"><button class="btn" id="bgo">প্রয়োগ করুন</button> <button class="btn ghost" id="breset">এই ব্র্যান্ডের সব কাস্টম দাম রিসেট</button></div></div></div>`;
    const fillM=()=>{if($('#pb').value==='__univ'){$('#pm').innerHTML='<option value="__univ">সব ইউনিভার্সাল আইটেম</option>';drawU();return}const b=BRANDS.find(x=>x.name===$('#pb').value);$('#pm').innerHTML=b.models.map(m=>`<option value="${m.slug}">${esc(m.full)}</option>`).join('');drawP()};
    const drawU=()=>{$('#ptbl').innerHTML=`<div class="tblwrap"><table class="atable"><tr><th>আইটেম</th><th>কন্ডিশন</th><th>অটো দাম</th><th>নতুন দাম (৳)</th><th>স্টক</th></tr>${UNIV_ITEMS.map(u=>univOffers({...u}).map(o=>{const v=OV[o.id]||{};return `<tr><td>${esc(u.name)}</td><td><span class="tag ${o.c.cls}">${o.c.bn}</span></td><td>${tk(o.c.k==='no'?u.new:u.used)}</td><td><input class="ain" data-id="${o.id}" data-f="price" value="${v.price||''}" inputmode="numeric"></td><td><input class="ain" style="width:70px" data-id="${o.id}" data-f="stock" value="${v.stock??''}" inputmode="numeric"></td></tr>`}).join('')).join('')}</table></div><div class="contactbox"><button class="btn red" id="usv">সেভ করুন</button></div>`;
      $('#usv').onclick=async()=>{const map={};$('#ptbl').querySelectorAll('.ain').forEach(i=>{map[i.dataset.id]=map[i.dataset.id]||{id:i.dataset.id};map[i.dataset.id][i.dataset.f]=i.value.trim()});const items=Object.values(map).map(x=>x.price===''&&x.stock===''?{id:x.id,reset:1}:{id:x.id,price:x.price===''?0:+x.price,stock:x.stock===''?null:+x.stock});await api('POST','/api/admin/overrides',{items});items.forEach(it=>{if(it.reset)delete OV[it.id];else OV[it.id]={price:it.price,stock:it.stock}});toast('✓ সেভ হয়েছে')}};
    const drawP=()=>{if($('#pb').value==='__univ')return drawU();const m=BY[$('#pm').value];if(!m)return;$('#ptbl').innerHTML=`<div class="tblwrap"><table class="atable"><tr><th>পার্টস</th><th>কন্ডিশন</th><th>অটো দাম</th><th>নতুন দাম (৳)</th><th>স্টক</th><th>পার্ট নম্বর</th></tr>${PARTS.map(p=>{const raw=offersRaw(m,p);return raw.map(o=>{const v=OV[o.id]||{};return `<tr><td>${p.bn}</td><td><span class="tag ${o.c.cls}">${o.c.bn}</span></td><td>${tk(o.price)}</td><td><input class="ain" data-id="${o.id}" data-f="price" value="${v.price||''}" placeholder="${o.price}" inputmode="numeric"></td><td><input class="ain" style="width:70px" data-id="${o.id}" data-f="stock" value="${v.stock??''}" placeholder="${o.stock}" inputmode="numeric"></td><td><input class="ain" style="width:150px" data-id="${o.id}" data-f="pn" value="${esc(v.pn||'')}" placeholder="যেমন: HT03XL"></td></tr>`}).join('')}).join('')}</table></div><div class="contactbox"><button class="btn red" id="psv">সব পরিবর্তন সেভ করুন</button></div>`;
      $('#psv').onclick=async()=>{const map={};$('#ptbl').querySelectorAll('.ain').forEach(i=>{map[i.dataset.id]=map[i.dataset.id]||{id:i.dataset.id};map[i.dataset.id][i.dataset.f]=i.value.trim()});
        const items=Object.values(map).map(x=>x.price===''&&x.stock===''&&!x.pn?{id:x.id,reset:1}:{id:x.id,price:x.price===''?0:+x.price,stock:x.stock===''?null:+x.stock,pn:x.pn||''});
        await api('POST','/api/admin/overrides',{items});items.forEach(it=>{if(it.reset)delete OV[it.id];else OV[it.id]={price:it.price,stock:it.stock,pn:it.pn}});toast('✓ দাম, স্টক ও পার্ট নম্বর সেভ হয়েছে')}};
    $('#pb').onchange=fillM;$('#pm').onchange=drawP;fillM();
    $('#csvgo').onclick=async()=>{const CK={new:'no',original:'no',no:'no',copy:'nc',oem:'nc',nc:'nc',used:'us',us:'us'};const items=[],bad=[];
      $('#csvin').value.split(/\r?\n/).map(l=>l.trim()).filter(l=>l&&!/^model\b/i.test(l)).forEach((l,i)=>{const c=l.split(/[,\t]/).map(x=>x.trim());const ms=resolveSlug(slug(c[0]||''));const pk=(c[1]||'').toLowerCase();const ck=CK[(c[2]||'new').toLowerCase()];
        if(!ms||!PBY[pk]||!ck||!(+c[3]>0)){bad.push(i+1);return}items.push({id:ms+'|'+pk+'|'+ck,price:+c[3],stock:c[4]===''||c[4]==null?null:+c[4],pn:c[5]||''})});
      if(items.length){await api('POST','/api/admin/overrides',{items});items.forEach(it=>OV[it.id]={price:it.price,stock:it.stock,pn:it.pn})}
      $('#csvres').textContent='✓ '+bn(items.length)+'টি দাম ইমপোর্ট হয়েছে'+(bad.length?' · ভুল লাইন: '+bad.slice(0,15).join(', '):'');drawP()};
    $('#bgo').onclick=async()=>{const pct=+$('#bpct').value;if(!pct)return toast('% লিখুন');const b=BRANDS.find(x=>x.name===$('#bb').value),pk=$('#bp').value,ck=$('#bc').value;const items=[];
      b.models.forEach(m=>PARTS.filter(p=>!pk||p.k===pk).forEach(p=>offersRaw(m,p).filter(o=>!ck||o.c.k===ck).forEach(o=>{const base=(OV[o.id]&&OV[o.id].price)||o.price;items.push({id:o.id,price:Math.round(base*(1+pct/100)/10)*10,stock:OV[o.id]?OV[o.id].stock:null})})));
      if(!confirmBox(`${bn(items.length)}টি দাম ${pct>0?'বাড়বে':'কমবে'} ${bn(Math.abs(pct))}%`))return;
      await api('POST','/api/admin/overrides',{items});items.forEach(it=>OV[it.id]={price:it.price,stock:it.stock});toast('✓ '+bn(items.length)+'টি দাম আপডেট হয়েছে');drawP()};
    $('#breset').onclick=async()=>{const b=BRANDS.find(x=>x.name===$('#bb').value);const items=Object.keys(OV).filter(id=>b.models.some(m=>id.startsWith(m.slug+'|'))).map(id=>({id,reset:1}));if(!items.length)return toast('কোনো কাস্টম দাম নেই');await api('POST','/api/admin/overrides',{items});items.forEach(it=>delete OV[it.id]);toast('✓ রিসেট হয়েছে');drawP()}}
  if(ATAB==='models'){const {models}=await api('GET','/api/catalog');
    el.innerHTML=`<h2>নতুন মডেল যোগ করুন</h2><p class="amut">তালিকায় না থাকা যেকোনো মডেল এখানে যোগ করুন। সাথে সাথে সাইটে সব পার্টসসহ চলে আসবে।</p>
     <form class="form apanel" id="mf2"><label>ব্র্যান্ড (নতুন ব্র্যান্ডও লেখা যাবে)<input name="brand" list="bl" required placeholder="যেমন: Lenovo"><datalist id="bl">${BRANDS.map(b=>`<option value="${esc(b.name)}">`).join('')}</datalist></label>
     <label>মডেলের নাম<input name="name" required placeholder="যেমন: IdeaPad Slim 5 16"></label><label>দামের স্তর<select name="tier">${[1,2,3,4,5].map(t=>`<option value="${t}" ${t===2?'selected':''}>${TIER[t]}</option>`).join('')}</select></label><div class="full"><div class="err"></div><button class="btn red">মডেল যোগ করুন</button></div></form>
     <h3 style="margin:22px 0 10px">আপনার যোগ করা মডেল (${bn(models.length)})</h3><div class="tblwrap"><table class="atable"><tr><th>ব্র্যান্ড</th><th>মডেল</th><th>স্তর</th><th>যোগের সময়</th><th></th></tr>${models.slice().reverse().map(m=>`<tr><td>${esc(m.brand)}</td><td><b>${esc(m.name)}</b></td><td>${TIER[m.tier]}</td><td>${fmtD(m.created)}</td><td><button class="btn ghost sm" data-del="${m.id}">মুছুন</button></td></tr>`).join('')}</table></div>`;
    $('#mf2').onsubmit=async e=>{e.preventDefault();const f=e.target,b=FE(f,'brand').value.trim(),n=FE(f,'name').value.trim();if(BY[slug(b+' '+n)]){f.querySelector('.err').textContent='এই মডেলটি আগে থেকেই আছে';return}
      const {model}=await api('POST','/api/admin/models',{brand:b,name:n,tier:+FE(f,'tier').value});addCustomModel(model);toast('✓ '+b+' '+n+' যোগ হয়েছে');adminTab()};
    el.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{if(!confirmBox('মডেলটি মুছে ফেলবেন?'))return;await api('DELETE','/api/admin/models/'+b.dataset.del);toast('মুছে ফেলা হয়েছে (রিলোডের পর সাইট থেকে সরবে)');adminTab()})}
  if(ATAB==='listings'){const {items}=await api('GET','/api/admin/listings');
    el.innerHTML=`<h2>ইউজড পার্টস বিজ্ঞাপন</h2><p class="amut">কাস্টমারের দেওয়া বিজ্ঞাপন অনুমোদন দিলে সাইটে দেখাবে।</p><div class="tblwrap"><table class="atable"><tr><th>সময়</th><th>পার্টস</th><th>দাম</th><th>বিক্রেতা</th><th>স্ট্যাটাস</th><th>অ্যাকশন</th></tr>
     ${items.map(l=>`<tr><td>${fmtD(l.created)}</td><td>${esc(BY[l.model]?.full||l.model)}<br><small>${esc(PBY[l.part]?.bn||l.part)} · গ্রেড ${esc(l.grade)}</small>${l.note?`<br><small>“${esc(l.note)}”</small>`:''}</td><td><b>${tk(l.price)}</b></td><td>${esc(l.name)}<br><small>${esc(l.phone)} · ${esc(l.area)}</small></td><td><span class="tag ${l.status==='approved'?'new':l.status==='rejected'?'user':'used'}">${{pending:'অপেক্ষায়',approved:'প্রকাশিত',rejected:'বাতিল'}[l.status]}</span></td>
     <td style="white-space:nowrap">${l.status!=='approved'?`<button class="btn sm" data-ls="${l.id}|approved">অনুমোদন</button> `:''}${l.status!=='rejected'?`<button class="btn ghost sm" data-ls="${l.id}|rejected">বাতিল</button> `:''}<button class="btn ghost sm" data-ld="${l.id}">🗑</button></td></tr>`).join('')}</table></div>${items.length?'':'<div class="empty">কোনো বিজ্ঞাপন নেই</div>'}`;
    el.querySelectorAll('[data-ls]').forEach(b=>b.onclick=async()=>{const [i,s]=b.dataset.ls.split('|');await api('PATCH','/api/admin/listings/'+i,{status:s});toast('✓ আপডেট হয়েছে');await reloadCatalog();adminTab()});
    el.querySelectorAll('[data-ld]').forEach(b=>b.onclick=async()=>{if(!confirmBox('বিজ্ঞাপনটি মুছবেন?'))return;await api('DELETE','/api/admin/listings/'+b.dataset.ld);await reloadCatalog();adminTab()})}
  if(ATAB==='requests'){const {items}=await api('GET','/api/admin/requests');
    el.innerHTML=`<h2>পার্টস রিকোয়েস্ট</h2><p class="amut">যে পার্টস কাস্টমার খুঁজে পায়নি। স্টক জোগাড় করে কল দিন।</p><div class="tblwrap"><table class="atable"><tr><th>সময়</th><th>মডেল / পার্টস</th><th>কাস্টমার</th><th>বিস্তারিত</th><th>স্ট্যাটাস</th></tr>
     ${items.map(r=>`<tr><td>${fmtD(r.created)}</td><td>${esc(BY[r.model]?.full||r.model||'—')}<br><small>${esc(PBY[r.part]?.bn||r.part)}</small></td><td>${esc(r.name||'')}<br><a href="https://wa.me/88${esc(r.phone)}" target="_blank" rel="noopener" style="color:var(--g)">${esc(r.phone)}</a></td><td>${esc(r.note||'')}</td><td>${r.status==='open'?`<button class="btn sm" data-rq="${r.id}">✓ সম্পন্ন</button>`:'<span class="tag new">সম্পন্ন</span>'}</td></tr>`).join('')}</table></div>${items.length?'':'<div class="empty">কোনো রিকোয়েস্ট নেই</div>'}`;
    el.querySelectorAll('[data-rq]').forEach(b=>b.onclick=async()=>{await api('PATCH','/api/admin/requests/'+b.dataset.rq,{status:'done'});adminTab()})}
  if(ATAB==='users'){const {items}=await api('GET','/api/admin/users');
    el.innerHTML=`<h2>ইউজার (${bn(items.length)})</h2><div class="tblwrap"><table class="atable"><tr><th>নাম</th><th>মোবাইল</th><th>ইমেইল</th><th>যোগদান</th><th>রোল</th><th>অ্যাকশন</th></tr>
     ${items.map(u=>`<tr><td><b>${esc(u.name)}</b>${u.blocked?' <span class="tag user">ব্লকড</span>':''}</td><td>${esc(u.phone)}</td><td>${esc(u.email||'')}</td><td>${fmtD(u.created)}</td><td>${u.role==='admin'?'<span class="tag new">অ্যাডমিন</span>':'কাস্টমার'}</td>
     <td style="white-space:nowrap">${u.id!==ME.id?`<button class="btn ghost sm" data-ur="${u.id}|${u.role==='admin'?'customer':'admin'}">${u.role==='admin'?'অ্যাডমিন সরান':'অ্যাডমিন করুন'}</button> <button class="btn ghost sm" data-ub="${u.id}|${u.blocked?0:1}">${u.blocked?'আনব্লক':'ব্লক'}</button>`:'(আপনি)'}</td></tr>`).join('')}</table></div>`;
    el.querySelectorAll('[data-ur]').forEach(b=>b.onclick=async()=>{const [i,r]=b.dataset.ur.split('|');if(!confirmBox(r==='admin'?'এই ইউজারকে অ্যাডমিন বানাবেন? সে সব কিছু পরিবর্তন করতে পারবে।':'অ্যাডমিন অনুমতি সরাবেন?'))return;await api('PATCH','/api/admin/users/'+i,{role:r});adminTab()});
    el.querySelectorAll('[data-ub]').forEach(b=>b.onclick=async()=>{const [i,v]=b.dataset.ub.split('|');await api('PATCH','/api/admin/users/'+i,{blocked:+v});adminTab()})}
  if(ATAB==='errors'){const {items}=await api('GET','/api/admin/errors');
    el.innerHTML=`<div class="ahead"><h2>এরর লগ</h2>${items.length?'<button class="btn ghost sm" id="eclr">সব মুছুন</button>':''}</div><p class="amut">ভিজিটরদের ব্রাউজারে কোনো সমস্যা (JavaScript error) হলে এখানে অটো রিপোর্ট আসে: কোন পেজে, কোন ডিভাইসে।</p>
     ${items.length?`<div class="tblwrap"><table class="atable"><tr><th>সময়</th><th>এরর</th><th>পেজ</th><th>ডিভাইস</th></tr>${items.map(x=>`<tr><td>${fmtD(x.created)}</td><td style="color:var(--r)">${esc(x.msg)}<br><small>${esc(x.src)}${x.line?':'+x.line:''}</small></td><td>${esc(x.path)}</td><td><small>${esc(x.ua)}</small></td></tr>`).join('')}</table></div>`:'<div class="ok">✓ কোনো এরর নেই। সাইট ঠিকঠাক চলছে।</div>'}`;
    const c=$('#eclr');if(c)c.onclick=async()=>{await api('DELETE','/api/admin/errors');adminTab()}}
  if(ATAB==='notify'){const st=await api('GET','/api/admin/notify-status');const {items}=await api('GET','/api/admin/notify');
    const badge=ok=>ok?'<span class="tag new">✓ চালু</span>':'<span class="tag user">সেটআপ বাকি</span>';
    el.innerHTML=`<h2>SMS ও ইমেইল নোটিফিকেশন</h2>
     <div class="kpis"><div><small>SMS সার্ভিস</small><b style="font-size:18px">${badge(st.sms)}</b></div><div><small>ইমেইল সার্ভিস</small><b style="font-size:18px">${badge(st.email)}</b></div><div><small>পাঠানো মেসেজ (লগ)</small><b>${bn(items.length)}</b></div></div>
     ${st.demo?'<div class="ok" style="margin-bottom:14px">প্রিভিউ মোড: এখানে মেসেজ আসলে যায় না, শুধু লগে দেখায় কী যেত। লাইভ সাইটে SMS ও ইমেইল API key বসালে সত্যি যাবে (README দেখুন)।</div>':(!st.sms||!st.email)?'<div class="ok" style="margin-bottom:14px;background:var(--yl);border-color:#f3d48a;color:#7a5200">SMS/ইমেইল চালু করতে Cloudflare এ API key বসান। README এর “SMS ও ইমেইল” অংশ দেখুন।</div>':''}
     <div class="apanel"><h3>অটো যা যায়</h3><div class="arow"><span>রেজিস্ট্রেশন হলে</span><span>কাস্টমার: স্বাগতম SMS + ইমেইল</span></div><div class="arow"><span>নতুন অর্ডার</span><span>কাস্টমার: কনফার্মেশন · আপনি: নতুন অর্ডার অ্যালার্ট</span></div><div class="arow"><span>অর্ডার স্ট্যাটাস বদলালে</span><span>কাস্টমার: আপডেট SMS + ইমেইল</span></div><div class="arow"><span>বিজ্ঞাপন অনুমোদন</span><span>বিক্রেতা: প্রকাশিত হয়েছে</span></div><div class="arow"><span>রিকোয়েস্ট সম্পন্ন</span><span>কাস্টমার: পার্টস পাওয়া গেছে</span></div></div>
     <form class="form apanel" id="nf" style="margin-top:14px"><h3 class="full" style="margin:0">মেসেজ পাঠান</h3>
      <label class="full" style="flex-direction:row;gap:8px;align-items:center;font-weight:500"><input type="checkbox" name="all" style="width:auto"> সব রেজিস্টার্ড কাস্টমারকে পাঠান (অফার/নোটিশ)</label>
      <label>মোবাইল নম্বর<input name="phone" placeholder="01XXXXXXXXX"></label><label>ইমেইল<input name="email" type="email"></label>
      <label class="full">বিষয় (ইমেইলের জন্য)<input name="subject" placeholder="যেমন: ঈদ অফার"></label><label class="full">মেসেজ<textarea name="message" rows="3" required></textarea></label>
      <div class="full"><button class="btn red">📨 পাঠান</button></div></form>
     <h3 style="margin:20px 0 10px">পাঠানো মেসেজের লগ</h3><div class="tblwrap"><table class="atable"><tr><th>সময়</th><th>মাধ্যম</th><th>কাকে</th><th>ধরন</th><th>মেসেজ</th><th>অবস্থা</th></tr>${items.slice(0,200).map(n=>`<tr><td>${fmtD(n.created)}</td><td>${n.channel==='sms'?'📱 SMS':'✉ ইমেইল'}</td><td>${esc(n.to)}</td><td>${esc(n.kind)}</td><td>${esc(n.body)}</td><td><small>${esc(n.status)}</small></td></tr>`).join('')}</table></div>`;
    $('#nf').onsubmit=async e=>{e.preventDefault();const f=e.target,all=FE(f,'all').checked;if(all&&!confirmBox('সব কাস্টমারকে মেসেজ যাবে। নিশ্চিত?'))return;
      const r=await api('POST','/api/admin/notify',{all,phone:FE(f,'phone').value.trim(),email:FE(f,'email').value.trim(),subject:FE(f,'subject').value.trim(),message:FE(f,'message').value.trim()});toast('✓ '+bn(r.sent)+' জনকে পাঠানো হয়েছে');adminTab()}}
  if(ATAB==='images'){
    el.innerHTML=`<h2>ব্র্যান্ড লোগো ও মডেলের ছবি</h2><p class="amut">ছবি আপলোড করলে সাথে সাথে সাইটে দেখাবে। ছবি অটো ছোট করে (৩০০px) সেভ হয়। নিজের তোলা ছবি বা যেসব ছবি ব্যবহারের অনুমতি আছে শুধু সেগুলো দিন।</p>
     <div class="agrid"><div class="apanel"><h3>ব্র্যান্ড লোগো</h3><div class="form" style="grid-template-columns:1fr"><label>ব্র্যান্ড<select id="ib">${BRANDS.map(b=>`<option value="${b.slug}">${esc(b.name)}</option>`).join('')}</select></label><label>লোগো ফাইল (PNG/JPG/SVG/WebP)<input type="file" id="ibf" accept="image/*"></label></div><div id="ibp" class="imgprev"></div></div>
     <div class="apanel"><h3>মডেলের ছবি</h3><div class="form" style="grid-template-columns:1fr"><label>ব্র্যান্ড<select id="imb">${BRANDS.map(b=>`<option>${esc(b.name)}</option>`).join('')}</select></label><label>মডেল<select id="imm"></select></label><label>ছবি ফাইল<input type="file" id="imf" accept="image/*"></label></div><div id="imp" class="imgprev"></div></div></div>
     <div class="apanel"><h3>আপলোড করা ব্র্যান্ড লোগো</h3><div class="grid g-brand">${BRANDS.map(b=>`<div class="bcard">${brandMark(b,'display:grid;margin:0 auto 8px')}<b>${esc(b.name)}</b><small>${IMGS['brand-'+b.slug]?'✓ লোগো আছে':'লোগো নেই'}</small></div>`).join('')}</div></div>`;
    const prev=(box,key,label)=>{const src=imgSrc(key);box.innerHTML=src?`<img src="${src}" alt=""><button class="btn ghost sm" data-rm="${key}">মুছুন</button>`:`<small class="amut">${label}: কোনো ছবি নেই</small>`;const b=box.querySelector('[data-rm]');if(b)b.onclick=async()=>{await api('DELETE','/api/admin/images/'+key);delete IMGS[key];toast('মুছে ফেলা হয়েছে');adminTab()}};
    const fillM=()=>{const b=BRANDS.find(x=>x.name===$('#imb').value);$('#imm').innerHTML=b.models.map(m=>`<option value="${m.slug}">${esc(m.full)}</option>`).join('');prev($('#imp'),'model-'+$('#imm').value,'এই মডেল')};
    $('#imb').onchange=fillM;$('#imm').onchange=()=>prev($('#imp'),'model-'+$('#imm').value,'এই মডেল');fillM();
    $('#ib').onchange=()=>prev($('#ibp'),'brand-'+$('#ib').value,'এই ব্র্যান্ড');prev($('#ibp'),'brand-'+$('#ib').value,'এই ব্র্যান্ড');
    const up=async(file,key)=>{if(!file)return;try{const data=await shrinkImage(file,300);await api('POST','/api/admin/images',{key,data});IMGS[key]=ST?Date.now():data;toast('✓ ছবি আপলোড হয়েছে');adminTab()}catch(x){toast('⚠ '+x.message)}};
    $('#ibf').onchange=e=>up(e.target.files[0],'brand-'+$('#ib').value);$('#imf').onchange=e=>up(e.target.files[0],'model-'+$('#imm').value)}
  if(ATAB==='facebook')await adminFacebook(el);
  if(ATAB==='integrations')await adminIntegrations(el);
  if(ATAB==='settings'){
    el.innerHTML=`<h2>সাইট সেটিংস</h2><form class="form apanel" id="sf">
     <label>ঢাকার ভেতরে ডেলিভারি (৳)<input name="din" type="number" value="${SET.din}"></label><label>ঢাকার বাইরে ডেলিভারি (৳)<input name="dout" type="number" value="${SET.dout}"></label>
     <label>যত টাকার বেশি অর্ডারে ফ্রি ডেলিভারি (৳)<input name="free" type="number" value="${SET.free}"></label><label>ফিটিং সার্ভিস চার্জ (৳)<input name="fit" type="number" value="${SET.fit}"></label>
     <label class="full">সাইটের উপরে নোটিশ (খালি রাখলে দেখাবে না)<input name="notice" value="${esc(SET.notice||'')}" placeholder="যেমন: ঈদ অফার! সব কিবোর্ডে ১০% ছাড়"></label>
     <label>Google AdSense Publisher ID<input name="ads_pub" value="${esc(SET.ads_pub||'')}" placeholder="ca-pub-1234567890123456"></label><label>AdSense ডিসপ্লে Ad unit slot (ঐচ্ছিক)<input name="ads_slot" value="${esc(SET.ads_slot||'')}" placeholder="যেমন: 1234567890"></label>
     <label class="full" style="flex-direction:row;gap:8px;align-items:center"><input type="checkbox" name="wa_gate" style="width:auto" ${SET.wa_gate!==false?'checked':''}> WhatsApp বাটনে চাপলে আগে "যোগাযোগ ও সাহায্য" পাতা দেখাবে (প্রশ্নের উত্তর + বিজ্ঞাপন, তারপর WhatsApp)</label>
     <div class="full"><button class="btn red">সেভ করুন</button></div></form>
     <div class="apanel" style="margin-top:16px"><h3>যোগাযোগ তথ্য</h3><p class="amut" style="margin:0">WhatsApp/কল: <b>01974585757</b> · ইমেইল: <b>info@laptoppartsbd.com</b>। এগুলো বদলাতে README ফাইলের নির্দেশনা দেখুন।</p></div>`;
    $('#sf').onsubmit=async e=>{e.preventDefault();const f=e.target,v={din:+FE(f,'din').value||0,dout:+FE(f,'dout').value||0,free:+FE(f,'free').value||0,fit:+FE(f,'fit').value||0,notice:FE(f,'notice').value.trim(),ads_pub:FE(f,'ads_pub').value.trim(),ads_slot:FE(f,'ads_slot').value.trim(),wa_gate:FE(f,'wa_gate').checked};await api('PUT','/api/admin/settings',v);SET={...SET,...v};showNotice();toast('✓ সেটিংস সেভ হয়েছে')}}
  }catch(x){aerr(x)}
}
function confirmBox(msg){try{return window.confirm(msg)}catch(e){return true}}
function showNotice(){let n=document.getElementById('notice');if(!SET.notice){if(n)n.remove();return}if(!n){n=document.createElement('div');n.id='notice';n.className='notice';document.querySelector('header').before(n)}n.textContent='📢 '+SET.notice}
/* ===================== ADS (Google AdSense) =====================
   Publisher ID + optional display slot come from Admin → সাইট সেটিংস (D1 settings: ads_pub, ads_slot).
   Auto ads choose the best spots on every page; manual units fill .adslot boxes inside content.
   No ads on cart/checkout/account/admin pages (Google policy + it would cost sales). */
const NO_AD=/^(cart|login|register|account|admin)/;
let _adsOn=false;
function adPub(){const p=String(SET.ads_pub||'').trim();return /^ca-pub-\d{10,20}$/.test(p)?p:''}
function adsAllowed(){const hs=decodeURIComponent(location.hash.slice(1))||(ST?routeFromPath():'');return !NO_AD.test(hs)&&!document.getElementById('drawer')?.classList.contains('on')}
function initAds(){const pub=adPub();if(!pub||_adsOn||!adsAllowed())return;_adsOn=true;if(document.querySelector('script[src*="adsbygoogle.js"]')){fillAds();return}
  const sc=document.createElement('script');sc.async=true;sc.crossOrigin='anonymous';sc.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+pub;document.head.appendChild(sc);fillAds()}
function adslot(k){return `<div class="adslot" data-k="${k}"></div>`}
function fillAds(){const pub=adPub(),slot=String(SET.ads_slot||'').replace(/\D/g,'');if(!pub||!slot||!adsAllowed())return;
  document.querySelectorAll('.adslot:not([data-done])').forEach(el=>{el.dataset.done=1;el.innerHTML=`<small class="adlab">বিজ্ঞাপন</small><ins class="adsbygoogle" style="display:block" data-ad-client="${pub}" data-ad-slot="${slot}" data-ad-format="auto" data-full-width-responsive="true"></ins>`;try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}})}
new MutationObserver(()=>{if(_adsOn)fillAds()}).observe(document.documentElement,{childList:true,subtree:true});

/* ===================== WhatsApp → help page first =====================
   Most WhatsApp questions (price, delivery, warranty, how to order) are answered on /contact/,
   so the owner gets fewer messages; the WhatsApp button is still one tap away on that page. */
function viewContact(){
  const txt=sessionStorage.getItem('wa_pending')||'আসসালামু আলাইকুম, ল্যাপটপ পার্টস সম্পর্কে জানতে চাই।';
  const qa=[['দাম কত?','প্রতিটা মডেলের পাতায় নতুন, কপি ও ইউজড পার্টসের দাম দেওয়া আছে। উপরের সার্চে মডেল লিখুন।'],['কত দিনে ডেলিভারি?','ঢাকায় ২৪–৪৮ ঘণ্টা, ঢাকার বাইরে ২–৩ দিন। সারা দেশে ক্যাশ অন ডেলিভারি।'],['ওয়ারেন্টি আছে?','নতুন পার্টসে ওয়ারেন্টি, ইউজড পার্টস টেস্ট করে দেওয়া হয়। হাতে পেয়ে চেক করে টাকা দিন।'],['আমার মডেলের পার্টস মিলবে কিনা?','পুরনো পার্টসের লেবেলের ছবি "পার্টস রিকোয়েস্ট" পাতায় জমা দিন, আমরা মিলিয়ে কল করব।'],['কীভাবে অর্ডার করব?','পার্টসের পাতায় "অর্ডার করুন" চাপুন, নাম-ঠিকানা দিন। অর্ডার পেলেই আমরা কল করে কনফার্ম করি।']];
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › যোগাযোগ</div><h1>যোগাযোগ ও সাহায্য</h1><p>বেশিরভাগ প্রশ্নের উত্তর নিচেই আছে — সময় বাঁচাতে আগে একবার দেখে নিন।</p></div></div>
  <section><div class="wrap">
   <div class="panel"><h3 style="margin:0 0 10px">⚡ সবচেয়ে দ্রুত অর্ডার</h3><p class="amut" style="margin:0 0 10px">ওয়েবসাইটে অর্ডার করলে লাইনে অপেক্ষা ছাড়াই সাথে সাথে অর্ডার জমা হয়, আমরা কল করে কনফার্ম করি।</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn" href="#search">🔎 পার্টস খুঁজে অর্ডার করুন</a><a class="btn" href="#request">📝 পার্টস রিকোয়েস্ট / লেবেল মিলান</a><a class="btn" href="#finder">💻 মডেল ফাইন্ডার</a></div></div>
   ${adslot('contact-top')}
   <div class="panel" style="margin-top:16px"><h3 style="margin:0 0 10px">❓ সাধারণ প্রশ্ন</h3>${qa.map(([q,a])=>`<details style="margin:6px 0"><summary style="font-weight:600;cursor:pointer">${q}</summary><p class="amut" style="margin:6px 0 0">${a}</p></details>`).join('')}</div>
   ${adslot('contact-mid')}
   <div class="panel" style="margin-top:16px;text-align:center"><h3 style="margin:0 0 6px">এখনো প্রশ্ন আছে?</h3><p class="amut" style="margin:0 0 12px">WhatsApp-এ মেসেজ দিন (সকাল ১০টা – রাত ৯টা উত্তর দেওয়া হয়) অথবা কল করুন।</p>
    <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px"><a class="btn wa" data-direct="1" target="_blank" rel="noopener" href="${'https://wa.me/'+WA+'?text='+encodeURIComponent(txt)}">💬 WhatsApp-এ মেসেজ পাঠান</a><a class="btn" href="tel:+8801974585757">☎ কল করুন</a></div></div>
  </div></section>`;
}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href*="wa.me/'+WA+'"]');if(!a||a.dataset.direct||SET.wa_gate===false)return;
  if(/^(admin|account)/.test(decodeURIComponent(location.hash.slice(1))))return;
  e.preventDefault();try{const t=new URL(a.href).searchParams.get('text');if(t)sessionStorage.setItem('wa_pending',t);else sessionStorage.removeItem('wa_pending')}catch(x){}
  if(ST)location.href='/contact/';else go('contact')},true);

async function reloadCatalog(){
  try{const c=await api('GET','/api/catalog');IMGS=c.images||{};if(c.tsKey)window.PB_TS_KEY=c.tsKey;SET.online=!!c.online;OV=c.overrides||{};(c.models||[]).forEach(addCustomModel);listings=c.listings||[];SET={...SET,...(c.settings||{})};showNotice();initAds()}catch(e){}
}

function shrinkImage(file,max){return new Promise((res,rej)=>{if(file.size>8e6)return rej(new Error('ফাইল ৮MB এর বেশি'));const fr=new FileReader();fr.onerror=()=>rej(new Error('ফাইল পড়া যায়নি'));fr.onload=()=>{const im=new Image();im.onerror=()=>rej(new Error('ছবি খোলা যায়নি'));im.onload=()=>{const sc=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);const x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);let d=c.toDataURL('image/webp',.85);if(!d.startsWith('data:image/webp'))d=c.toDataURL('image/png');res(d)};im.src=fr.result};fr.readAsDataURL(file)})}

let watchT=null,lastPending=null;
function beep(){try{const a=new (window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);o.frequency.value=880;g.gain.value=.15;o.start();setTimeout(()=>{o.frequency.value=1320},180);setTimeout(()=>{o.stop();a.close()},420)}catch(e){}}
function startOrderWatch(){
  try{if(window.Notification&&Notification.permission==='default')Notification.requestPermission().catch(()=>{})}catch(e){}
  clearInterval(watchT);lastPending=null;
  const tick=async()=>{if(!document.body.classList.contains('is-admin')){clearInterval(watchT);return}
    try{const s=await api('GET','/api/admin/stats');if(lastPending!=null&&s.pending>lastPending){const n=s.pending-lastPending;beep();toast('🔔 '+bn(n)+'টি নতুন অর্ডার এসেছে!');
      try{if(window.Notification&&Notification.permission==='granted')new Notification('LaptopParts BD: নতুন অর্ডার',{body:bn(n)+'টি নতুন অর্ডার এসেছে',icon:'/assets/icon-192.png'})}catch(e){}
      document.title='('+s.pending+') নতুন অর্ডার | LaptopParts BD';if(ATAB==='dash'||ATAB==='orders')adminTab()}
      lastPending=s.pending;const el=document.getElementById('ab-orders');if(el)el.textContent=s.pending?bn(s.pending):''}catch(e){}};
  tick();watchT=setInterval(tick,30000);
}

/* ===================== FACEBOOK POSTS + INTEGRATIONS (admin) ===================== */
const siteURL=()=>ST?location.origin:'https://laptoppartsbd.com';
const tagOf=s=>'#'+String(s).replace(/[^A-Za-z0-9]/g,'');
function fbCaption(m,p,style){
  const os=offers(m,p),by=k=>os.find(o=>o.c.k===k),mn=Math.min(...os.map(o=>o.price)),url=siteURL()+pathFor('item-'+m.slug+'--'+p.k);
  const lines=[by('no')&&`✅ অরিজিনাল: ${tk(by('no').price)}`,by('nc')&&`✅ কপি / OEM: ${tk(by('nc').price)}`,by('us')&&`✅ ইউজড অরিজিনাল (গ্রেড ${by('us').grade}): ${tk(by('us').price)}`].filter(Boolean).join('\n');
  const tags=`#LaptopPartsBD #LaptopParts #LaptopRepairBD ${tagOf(m.brand)} ${tagOf(m.name)} ${tagOf(p.en.split(' /')[0])}`;
  const sym=symFor(p)[(h(m.slug)%symFor(p).length)];
  if(style==='problem')return `😟 আপনার ${m.full} এ কি এই সমস্যা হচ্ছে?\n👉 ${sym}\n\nচিন্তা নেই! নতুন ${p.bn} লাগালেই ল্যাপটপ আবার নতুনের মতো চলবে। 💪\n\n💰 দাম মাত্র ${tk(mn)} থেকে শুরু\n${lines}\n\n🛡 ওয়ারেন্টি সহ · 🚚 সারাদেশে ক্যাশ অন ডেলিভারি\n🛠 ঢাকায় টেকনিশিয়ান দিয়ে ফিটিং সার্ভিস\n\n📲 অর্ডার করতে এখনই WhatsApp/কল করুন: 01974585757\n🌐 ${url}\n\n${tags}`;
  if(style==='flash')return `⚡ আজকের হট ডিল ⚡\n\n📱 ${m.full}\n🔧 ${p.bn} (${p.en.split(' /')[0]})\n\n🔥 মাত্র ${tk(mn)} থেকে!\n⏳ স্টক সীমিত, আগে আসলে আগে পাবেন\n\n✔ হাতে পেয়ে চেক করে টাকা দিন\n✔ ঢাকায় ২৪–৪৮ ঘণ্টায় ডেলিভারি\n\n📲 WhatsApp/কল: 01974585757\n🌐 ${url}\n\n${tags}`;
  return `🔥 ${m.full} এর ${p.bn} এখন স্টকে! 🔥\n\n${lines}\n\n🚚 সারাদেশে হোম ডেলিভারি, ক্যাশ অন ডেলিভারি\n🛡 অরিজিনালে ৬ মাস ওয়ারেন্টি\n🛠 ঢাকায় ফিটিং সার্ভিস (${tk(SET.fit)})\n💳 বিকাশ · নগদ · রকেট\n\n📲 অর্ডার করতে WhatsApp/কল: 01974585757\n🌐 ${url}\n\n${tags}`;
}
const fbImage=m=>m.custom?siteURL()+'/assets/og-image.png':'https://media.storemart.com.bd/laptoppartsbd/og/'+m.slug+'.jpg';
const POPULAR_PARTS=['battery','charger','display','keyboard','battery','charger','cooling-fan','hinges','display','dc-jack'];
function pickProducts(n){const pool=MODELS.filter(m=>m.tier>=2).sort((a,b)=>h('fb'+a.slug)-h('fb'+b.slug));const out=[];const used=new Set();
  for(let i=0;out.length<n&&i<pool.length*3;i++){const m=pool[i%pool.length],p=PBY[POPULAR_PARTS[(h(m.slug)+i)%POPULAR_PARTS.length]];const k=m.slug+p.k;if(used.has(k))continue;used.add(k);out.push([m,p])}return out}
async function adminFacebook(el){
  const st=await api('GET','/api/admin/fb'),q=st.items.filter(x=>x.status==='queued'),hist=st.items.filter(x=>x.status!=='queued');
  el.innerHTML=`<h2>Facebook অটো পোস্ট</h2><p class="amut">প্রোডাক্টের নাম, ছবি আর দাম দিয়ে সেলস-ফোকাসড পোস্ট অটো তৈরি হয়। কিউতে রাখলে প্রতিদিন নির্দিষ্ট সময়ে আপনার Facebook Page এ নিজে থেকে পোস্ট হবে।</p>
   <div class="kpis"><div><small>Facebook Page</small><b style="font-size:16px">${st.connected?'<span class="tag new">✓ যুক্ত</span>':'<span class="tag user">যুক্ত নয়</span>'}</b></div><div><small>অটো পোস্ট</small><b style="font-size:16px">${st.auto?`<span class="tag new">চালু · প্রতিদিন ${bn(st.hour)}টায়</span>`:'<span class="tag user">বন্ধ</span>'}</b></div><div><small>কিউতে বাকি</small><b>${bn(q.length)} দিন</b></div><div><small>পোস্ট হয়েছে</small><b>${bn(hist.filter(x=>x.status==='posted').length)}</b></div></div>
   ${st.connected?'':'<div class="ok" style="margin-bottom:14px;background:var(--yl);border-color:#f3d48a;color:#7a5200">Facebook Page যুক্ত করতে “🔌 ইন্টিগ্রেশন” ট্যাবে Page ID ও Page Access Token দিন (README তে ধাপে ধাপে দেওয়া আছে)। ততক্ষণ পোস্ট তৈরি ও কিউ করা যাবে।</div>'}
   <div class="agrid"><div class="apanel"><h3>নতুন পোস্ট তৈরি</h3><div class="form" style="grid-template-columns:1fr 1fr">
     <label>ব্র্যান্ড<select id="fbb">${BRANDS.map(b=>`<option>${esc(b.name)}</option>`).join('')}</select></label><label>মডেল<select id="fbm"></select></label>
     <label>পার্টস<select id="fbp">${partOptions('display')}</select></label><label>টেমপ্লেট<select id="fbs"><option value="offer">🔥 অফার / দামের তালিকা</option><option value="problem">😟 সমস্যা → সমাধান</option><option value="flash">⚡ ফ্ল্যাশ ডিল</option></select></label>
     <label class="full">ক্যাপশন (চাইলে এডিট করুন)<textarea id="fbc" rows="12"></textarea></label></div>
     <div class="contactbox"><button class="btn red" id="fbnow">📣 এখনই পোস্ট করুন</button><button class="btn" id="fbq">🗓 কিউতে রাখুন</button><button class="btn ghost" id="fbcopy">📋 কপি</button></div></div>
    <div class="apanel"><h3>প্রিভিউ</h3><div class="fbprev"><div class="fbh">${LOGO_MARK}<div><b>LaptopParts BD</b><small>Sponsored · 🌐</small></div></div><div class="fbt" id="fbt"></div><div class="fbimg" id="fbi"></div><div class="fbf">👍 Like · 💬 Comment · ↗ Share</div></div></div></div>
   <div class="apanel"><h3>একসাথে অনেক দিনের পোস্ট অটো তৈরি</h3><p class="amut" style="margin:0 0 10px">জনপ্রিয় মডেল ও পার্টস থেকে আলাদা আলাদা পোস্ট বানিয়ে কিউতে রাখবে। প্রতিদিন একটা করে পোস্ট হবে।</p>
    <div class="contactbox"><button class="btn" data-bulk="7">৭ দিনের পোস্ট</button><button class="btn" data-bulk="30">৩০ দিনের পোস্ট</button><button class="btn" data-bulk="90">৯০ দিনের পোস্ট</button>${q.length?'<button class="btn ghost" id="fbclr">কিউ খালি করুন</button>':''}</div></div>
   <div class="apanel"><h3>কিউ ও হিস্ট্রি</h3><div class="tblwrap"><table class="atable"><tr><th>প্রোডাক্ট</th><th>ক্যাপশন</th><th>অবস্থা</th><th>সময়</th><th></th></tr>${st.items.slice(0,150).map(x=>`<tr><td>${esc(BY[x.model]?.full||x.model)}<br><small>${esc(PBY[x.part]?.bn||x.part)}</small></td><td><small>${esc(String(x.caption).slice(0,90))}…</small></td><td>${x.status==='posted'?'<span class="tag new">পোস্ট হয়েছে</span>':x.status==='failed'?`<span class="tag user" title="${esc(x.error||'')}">ব্যর্থ</span><br><small>${esc(String(x.error||'').slice(0,60))}</small>`:'<span class="tag used">কিউতে</span>'}</td><td><small>${fmtD(x.posted||x.created)}</small></td><td>${x.status!=='posted'?`<button class="btn ghost sm" data-fbdel="${x.id}">🗑</button>`:''}</td></tr>`).join('')}</table></div>${st.items.length?'':'<div class="empty">এখনো কোনো পোস্ট নেই</div>'}</div>`;
  const fillM=()=>{const b=BRANDS.find(x=>x.name===$('#fbb').value);$('#fbm').innerHTML=b.models.map(m=>`<option value="${m.slug}">${esc(m.full)}</option>`).join('');gen()};
  const cur=()=>[BY[$('#fbm').value],PBY[$('#fbp').value]];
  const gen=()=>{const [m,p]=cur();if(!m)return;$('#fbc').value=fbCaption(m,p,$('#fbs').value);prev()};
  const prev=()=>{const [m]=cur();$('#fbt').textContent=$('#fbc').value;$('#fbi').innerHTML=ST&&!m.custom?`<img src="${fbImage(m)}" alt="">`:`<div class="fbart">${modelArt(m)}<div><b>${esc(m.full)}</b><span>${esc(PBY[$('#fbp').value].bn)} · LaptopParts BD</span></div></div>`};
  $('#fbb').onchange=fillM;$('#fbm').onchange=gen;$('#fbp').onchange=gen;$('#fbs').onchange=gen;$('#fbc').oninput=prev;fillM();
  const payload=()=>{const [m,p]=cur();return {model:m.slug,part:p.k,caption:$('#fbc').value,image:fbImage(m)}};
  $('#fbnow').onclick=async()=>{const b=$('#fbnow');b.disabled=true;try{const r=await api('POST','/api/admin/fb/post',payload());toast(r.demo?'ডেমো: লাইভ সাইটে এটি Facebook এ পোস্ট হবে':'✓ Facebook এ পোস্ট হয়েছে')}catch(x){toast('⚠ '+x.message)}b.disabled=false;adminTab()};
  $('#fbq').onclick=async()=>{await api('POST','/api/admin/fb/queue',{items:[payload()]});toast('✓ কিউতে যোগ হয়েছে');adminTab()};
  $('#fbcopy').onclick=()=>{try{navigator.clipboard.writeText($('#fbc').value);toast('✓ কপি হয়েছে')}catch(e){toast('কপি করা যায়নি')}};
  el.querySelectorAll('[data-bulk]').forEach(b=>b.onclick=async()=>{const n=+b.dataset.bulk,styles=['offer','problem','flash'];const items=pickProducts(n).map(([m,p],i)=>({model:m.slug,part:p.k,caption:fbCaption(m,p,styles[i%3]),image:fbImage(m)}));await api('POST','/api/admin/fb/queue',{items});toast('✓ '+bn(items.length)+'টি পোস্ট কিউতে যোগ হয়েছে');adminTab()});
  el.querySelectorAll('[data-fbdel]').forEach(b=>b.onclick=async()=>{await api('DELETE','/api/admin/fb/'+b.dataset.fbdel);adminTab()});
  const c=$('#fbclr');if(c)c.onclick=async()=>{if(!confirmBox('কিউর সব পোস্ট মুছবেন?'))return;await api('DELETE','/api/admin/fb/queued');adminTab()};
}
async function adminIntegrations(el){
  const c=await api('GET','/api/admin/integrations');
  const sec=(k,label,ph='')=>`<label>${label}<input name="${k}" type="password" autocomplete="off" placeholder="${c[k]?'•••••• সেভ করা আছে (বদলাতে নতুন লিখুন)':ph}"></label>`;
  const txt=(k,label,ph='')=>`<label>${label}<input name="${k}" value="${esc(c[k]??'')}" placeholder="${ph}"></label>`;
  const chk=(k,label)=>`<label class="full" style="flex-direction:row;gap:8px;align-items:center"><input type="checkbox" name="${k}" style="width:auto" ${c[k]?'checked':''}> ${label}</label>`;
  const badge=ok=>ok?'<span class="tag new">✓ চালু</span>':'<span class="tag user">বন্ধ</span>';
  el.innerHTML=`<h2>ইন্টিগ্রেশন: কুরিয়ার, পেমেন্ট, Facebook, SMS, ইমেইল</h2><p class="amut">সব API key এখানে নিরাপদে সেভ হয়। key কখনো সাইটের ভিজিটররা দেখতে পায় না। কোথা থেকে key পাবেন, README তে ধাপে ধাপে আছে।</p>
  ${ST?'':'<div class="ok" style="margin-bottom:14px">প্রিভিউ মোড: সেটিংস সেভ হবে, কিন্তু আসল কুরিয়ার/পেমেন্ট/Facebook এ সংযোগ শুধু লাইভ সাইটে হবে।</div>'}
  <form id="intf">
   <div class="apanel"><h3>🔔 নতুন অর্ডারের অ্যালার্ট (অ্যাডমিন)</h3><div class="form">${chk('alert_sms','নতুন অর্ডারে আমাকে SMS দিন')}${chk('alert_email','নতুন অর্ডারে আমাকে ইমেইল দিন')}${txt('admin_phone','অ্যালার্টের মোবাইল নম্বর','01974585757')}${txt('admin_email','অ্যালার্টের ইমেইল','info@laptoppartsbd.com')}</div><p class="amut" style="margin:8px 0 0">অ্যাডমিন প্যানেল খোলা থাকলে নতুন অর্ডার এলে সাউন্ড, পপআপ ও ব্রাউজার নোটিফিকেশন আসবে (প্রতি ৩০ সেকেন্ডে চেক)।</p></div>
   <div class="apanel"><h3>🚚 Steadfast Courier ${badge(c.steadfast_enabled)}</h3><div class="form">${chk('steadfast_enabled','Steadfast চালু করুন (অর্ডার পেজ থেকে এক ক্লিকে পার্সেল বুকিং)')}${sec('steadfast_key','API Key')}${sec('steadfast_secret','Secret Key')}</div>
    <p class="amut" style="margin:8px 0 0">Pathao, RedX, Sundarban বা অন্য কুরিয়ার: অর্ডার পেজে কুরিয়ারের নাম ও ট্র্যাকিং নম্বর হাতে লিখে দিন, কাস্টমার SMS ও অ্যাকাউন্টে দেখতে পাবে।</p></div>
   <div class="apanel"><h3>💳 SSLCommerz পেমেন্ট গেটওয়ে ${badge(c.ssl_enabled)}</h3><p class="amut" style="margin:0 0 8px">একটি গেটওয়েতেই বিকাশ, নগদ, রকেট, ভিসা/মাস্টারকার্ড ও ব্যাংক পেমেন্ট নেওয়া যায়।</p><div class="form">${chk('ssl_enabled','অনলাইন পেমেন্ট চালু করুন (চেকআউটে “অনলাইন পেমেন্ট” অপশন দেখাবে)')}${chk('ssl_sandbox','টেস্ট মোড (Sandbox): আসল টাকা কাটবে না')}${txt('ssl_store_id','Store ID')}${sec('ssl_store_pass','Store Password')}</div></div>
   <div class="apanel"><h3>📣 Facebook Page ${badge(c.fb_page_id&&c.fb_token)}</h3><div class="form">${txt('fb_page_id','Page ID','যেমন: 123456789012345')}${sec('fb_token','Page Access Token (long-lived)')}${chk('fb_auto','প্রতিদিন কিউ থেকে অটো পোস্ট করুন')}<label>প্রতিদিন কয়টায় পোস্ট (বাংলাদেশ সময়)<select name="fb_hour">${Array.from({length:24},(_,i)=>`<option value="${i}" ${+c.fb_hour===i?'selected':''}>${String(i).padStart(2,'0')}:00</option>`).join('')}</select></label>${txt('graph_version','Graph API ভার্সন','v23.0')}</div></div>
   <div class="apanel"><h3>✈ Telegram অর্ডার অ্যালার্ট ${badge(c.tg_token&&c.tg_chat)}</h3><div class="form">${chk('alert_tg','নতুন অর্ডার ও রিকোয়েস্ট এলে টেলিগ্রামে জানান')}${sec('tg_token','Bot Token (@BotFather থেকে)')}${txt('tg_chat','Chat ID','যেমন: 2088649836')}</div></div>
   <div class="apanel"><h3>📱 SMS গেটওয়ে ${badge(c.sms_url)}</h3><div class="form">${sec('sms_url','SMS API URL ({number} ও {message} সহ)','https://...api_key=XXX&number={number}&message={message}')}</div><p class="amut" style="margin:8px 0 0">BulkSMSBD, SSL Wireless, Alpha SMS ইত্যাদি যেকোনো প্রোভাইডারের URL দিন। নম্বর 8801XXXXXXXXX ফরম্যাটে যাবে।</p></div>
   <div class="apanel"><h3>✉ ইমেইল (Resend) ${badge(c.resend_key&&c.mail_from)}</h3><div class="form">${sec('resend_key','Resend API Key')}${txt('mail_from','From ঠিকানা','LaptopParts BD <noreply@আপনার-ডোমেইন>')}</div></div>
   <div class="apanel"><h3>⏰ অটোমেশন (Cron)</h3><div class="form">${sec('cron_key','Cron Secret Key (যেকোনো লম্বা গোপন শব্দ)')}<label>Cron URL<input readonly value="${esc(siteURL())}/api/cron?key=আপনার-key"></label></div><p class="amut" style="margin:8px 0 0">README এর “অটোমেশন” অংশে দেওয়া ছোট Cloudflare Worker প্রতি ঘণ্টায় এই URL চালাবে, তাতে Facebook অটো পোস্ট ও কুরিয়ার স্ট্যাটাস আপডেট হবে।</p></div>
   <div class="contactbox"><button class="btn red">সব সেভ করুন</button><button type="button" class="btn ghost" id="testsms">📱 টেস্ট SMS পাঠান</button><button type="button" class="btn ghost" id="testmail">✉ টেস্ট ইমেইল পাঠান</button></div>
  </form>`;
  const f=$('#intf');
  f.onsubmit=async e=>{e.preventDefault();const v={};f.querySelectorAll('input[name],select[name]').forEach(i=>{if(i.type==='checkbox')v[i.name]=i.checked;else if(i.type==='password'){if(i.value.trim())v[i.name]=i.value.trim()}else v[i.name]=i.value.trim()});await api('PUT','/api/admin/integrations',v);toast('✓ সেভ হয়েছে');reloadCatalog();adminTab()};
  $('#testsms').onclick=async()=>{await api('POST','/api/admin/notify',{phone:'01974585757',message:'LaptopParts BD টেস্ট SMS ✓'});toast('টেস্ট SMS পাঠানো হয়েছে, লগ দেখুন')};
  $('#testmail').onclick=async()=>{await api('POST','/api/admin/notify',{email:'info@laptoppartsbd.com',subject:'LaptopParts BD টেস্ট ইমেইল',message:'ইমেইল সেটআপ ঠিকঠাক কাজ করছে ✓'});toast('টেস্ট ইমেইল পাঠানো হয়েছে, লগ দেখুন')};
}

function viewCat(k){
  const p=PBY[k];if(!p)return viewCats();
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › <a href="#cats">ক্যাটাগরি</a> › ${p.bn}</div>
  <div class="mhead"><span class="ib" style="width:64px;height:64px;border-radius:16px;background:var(--gl);color:var(--g);display:grid;place-items:center">${icon(p.i)}</span><div><h1>${p.bn}</h1><p>${p.en} · সব মডেলের জন্য</p></div></div></div></div>
  <div class="wrap"><div class="toolbar"><input class="fin" id="mf" placeholder="মডেলের নাম লিখুন…" style="flex:1;max-width:360px">
  <div class="chips" id="bf"><button class="chip on" data-b="">সব ব্র্যান্ড</button>${BRANDS.map(b=>`<button class="chip" data-b="${b.name}">${esc(b.name)}</button>`).join('')}</div></div>
  <div class="grid g-model" id="mg" style="margin:14px 0 30px"></div></div>`;
  let bf='';const draw=()=>{const q=$('#mf').value.toLowerCase().trim();const list=MODELS.filter(m=>(!bf||m.brand===bf)&&m.full.toLowerCase().includes(q)).slice(0,120);
    $('#mg').innerHTML=list.map(m=>{const mn=Math.min(...offers(m,p).map(o=>o.price));return `<a class="mcard" href="#item-${m.slug}--${p.k}">${mimg(m)}<span><b>${esc(m.full)}</b><small>শুরু <b style="display:inline;color:var(--g);font-family:Inter">${tk(mn)}</b></small></span></a>`}).join('')||`<div class="empty">কোনো মডেল পাওয়া যায়নি</div>`};
  $('#mf').oninput=draw;$('#bf').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;bf=c.dataset.b;$('#bf').querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===c));draw()};draw();
}
function parseQuery(q){
  let s=' '+en(q).toLowerCase().trim()+' ';let part=null;
  for(const p of PARTS){for(const w of p.kw){const re=new RegExp('(^|\\s)'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(\\s|$)');if(re.test(s)){part=part||p;s=s.replace(re,' ')}}}
  const toks=s.replace(/[^a-z0-9+ ]/g,' ').split(/\s+/).filter(Boolean);
  const models=toks.length?MODELS.filter(m=>toks.every(t=>m.key.split(' ').some(w=>w.startsWith(t))||m.key.includes(t))):[];
  return {part,models,toks};
}
function viewSearch(){
  const q=lastQ;if(!q)return viewHome();
  const {part,models,toks}=parseQuery(q);
  let body='';
  const pnh=searchPN(q);
  if(pnh.length===1){go('item-'+pnh[0][0].slug+'--'+pnh[0][1].k);return}
  if(pnh.length>1){app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › সার্চ</div><h1>পার্ট নম্বর “${esc(q)}”</h1></div></div><section><div class="wrap"><div class="grid g-model">${pnh.map(([m,p])=>`<a class="mcard" href="#item-${m.slug}--${p.k}">${mimg(m)}<span><b>${esc(m.full)}</b><small>${p.bn}</small></span></a>`).join('')}</div></div></section>`;fixLinks(app);return}
  if(models.length===1&&part){go('item-'+models[0].slug+'--'+part.k);return}
  if(models.length){body=`<div class="sh"><div><h2>${bn(models.length)}টি মডেল পাওয়া গেছে</h2>${part?`<p>পার্টস: <b>${part.bn}</b>। মডেলে ক্লিক করলে সরাসরি এই পার্টস দেখাবে</p>`:''}</div></div><div class="grid g-model">${models.slice(0,60).map(m=>modelCard(m,part?part.k:'')).join('')}</div>`}
  else if(part&&!toks.length){go('cat-'+part.k);return}
  else body=`<div class="panel"><div class="empty" style="padding:10px 0 20px">“${esc(q)}” এর সাথে কোনো মডেল মেলেনি। নাম একটু ছোট করে লিখে দেখুন (যেমন “A52”, “Note 12”), অথবা রিকোয়েস্ট দিন।</div>${reqForm('', part?part.k:'display', q)}</div>`;
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › সার্চ</div><h1>“${esc(q)}” এর ফলাফল</h1></div></div><section><div class="wrap">${body}</div></section>`;
}
function modelOptions(sel){return BRANDS.map(b=>`<optgroup label="${esc(b.name)}">${b.models.map(m=>`<option value="${m.slug}" ${m.slug===sel?'selected':''}>${esc(m.full)}</option>`).join('')}</optgroup>`).join('')}
function partOptions(sel){return PARTS.map(p=>`<option value="${p.k}" ${p.k===sel?'selected':''}>${p.bn}</option>`).join('')}
function reqForm(ms,pk,free=''){
  return `<form class="form" data-reqform>
  <label>মডেল<select name="model"><option value="">— মডেল বাছুন —</option>${modelOptions(ms)}</select></label>
  <label>পার্টস<select name="part">${partOptions(pk)}</select></label>
  <label>আপনার নাম<input name="name" required placeholder="নাম"></label>
  <label>মোবাইল নম্বর<input name="phone" required placeholder="01XXXXXXXXX" inputmode="tel"></label>
  <label class="full">বিস্তারিত (ঐচ্ছিক)<input name="note" value="${esc(free)}" placeholder="যেমন: অরিজিনাল লাগবে, বাজেট ৳৩০০০"></label>
  <div class="full err"></div><div class="full"><button class="btn">রিকোয়েস্ট পাঠান</button></div></form>`;
}
function viewSell(){
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › ইউজড পার্টস বিক্রি</div><h1>আপনার ইউজড পার্টস বিক্রি করুন</h1><p>বিজ্ঞাপন দেওয়া ফ্রি। ক্রেতা সরাসরি আপনাকে ফোন করবে।</p></div></div>
  <section><div class="wrap" style="display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:18px">
   <div class="panel" id="sellp"><form class="form" id="sellf">
    <label>ব্র্যান্ড<select name="brand" id="sb">${BRANDS.map(b=>`<option>${esc(b.name)}</option>`).join('')}</select></label>
    <label>মডেল<select name="model" id="sm"></select></label>
    <label>পার্টস<select name="part">${partOptions('display')}</select></label>
    <label>কন্ডিশন / গ্রেড<select name="grade"><option value="A">গ্রেড A: প্রায় নতুন, দাগ নেই</option><option value="B">গ্রেড B: হালকা দাগ, পুরো কাজ করে</option><option value="C">গ্রেড C: দাগ আছে / আংশিক সমস্যা</option></select></label>
    <label>দাম (টাকা)<input name="price" required inputmode="numeric" placeholder="যেমন: 2500"></label>
    <label>এলাকা<input name="area" required placeholder="যেমন: মিরপুর, ঢাকা"></label>
    <label>আপনার নাম / দোকানের নাম<input name="name" required></label>
    <label>মোবাইল নম্বর<input name="phone" required placeholder="01XXXXXXXXX" inputmode="tel"></label>
    <label class="full">বিস্তারিত<textarea name="note" rows="3" placeholder="যেমন: ল্যাপটপে পানি পড়েছিল, ডিসপ্লে ১০০% ঠিক আছে, কোনো দাগ নেই"></textarea></label>
    <div class="full err"></div><div class="full"><button class="btn red">বিজ্ঞাপন পোস্ট করুন</button></div></form></div>
   <div class="panel" style="align-self:start"><h3 style="margin-top:0">বিক্রির টিপস</h3><ul style="padding-left:18px;margin:0;color:var(--mut);font-size:14.5px"><li>পার্টস টেস্ট করে সঠিক গ্রেড দিন</li><li>বাজারদরের চেয়ে ১০–২০% কম দাম দিলে দ্রুত বিক্রি হয়</li><li>ডিসপ্লের ক্ষেত্রে টাচ, রং আর ডেড পিক্সেলের কথা লিখুন</li><li>দেখা করে লেনদেন করলে পাবলিক জায়গা বেছে নিন</li><li>অগ্রিম টাকা পাঠানোর আগে যাচাই করুন</li></ul>
   <hr style="border:0;border-top:1px solid var(--line);margin:16px 0"><h3 style="margin:0 0 6px">দোকানদার?</h3><p style="margin:0;color:var(--mut);font-size:14.5px">বাল্ক লিস্টিং, হোলসেল রেট আর “ভেরিফায়েড সেলার” ব্যাজের জন্য যোগাযোগ করুন।</p><div class="contactbox"><a class="btn wa sm" target="_blank" rel="noopener" href="${waLink('আসসালামু আলাইকুম, আমি LaptopParts BD তে সেলার হিসেবে যোগ দিতে চাই।')}">💬 WhatsApp</a><a class="btn ghost sm" href="tel:+8801974585757">☎ 01974585757</a></div></div>
  </div></section>`;
  if(innerWidth<800)$('#sellp').parentElement.style.gridTemplateColumns='1fr';
  const fill=()=>{const b=BRANDS.find(x=>x.name===$('#sb').value);$('#sm').innerHTML=b.models.map(m=>`<option value="${m.slug}">${esc(m.full)}</option>`).join('')};
  $('#sb').onchange=fill;fill();
  $('#sellf').onsubmit=async e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));const er=e.target.querySelector('.err');
    const ph=en(f.phone).replace(/\D/g,''),pr=+en(f.price).replace(/[^\d]/g,'');
    if(!/^01[3-9]\d{8}$/.test(ph))return er.textContent='সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)';
    if(!pr||pr<50)return er.textContent='সঠিক দাম দিন';
    const l={model:f.model,part:f.part,grade:f.grade,price:pr,area:f.area.trim(),name:f.name.trim(),phone:ph,note:f.note.trim()};
    try{await api('POST','/api/listings',l)}catch(x){er.textContent=x.message;return}
    $('#sellp').innerHTML=`<div class="ok"><b>✓ বিজ্ঞাপন জমা হয়েছে!</b> অ্যাডমিন যাচাই করে অনুমোদন দিলেই সাইটে দেখাবে, আর আপনি SMS পাবেন।<br>${esc(BY[l.model].full)}, ${PBY[l.part].bn}, ${tk(l.price)}</div><div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap">${ME?'<a class="btn" href="#account">আমার বিজ্ঞাপন দেখুন</a>':'<a class="btn" href="#register">অ্যাকাউন্ট খুলুন (ট্র্যাক করতে)</a>'}<button class="btn ghost" onclick="viewSell()">আরেকটি পোস্ট করুন</button></div>`;fixLinks($('#sellp'));
  };
}

/* ===================== CART & CHECKOUT ===================== */
function addCart(item){const ex=cart.find(c=>c.id===item.id);if(ex)ex.q++;else cart.push({...item,q:1});saveCart();toast('✓ কার্টে যোগ হয়েছে');}
function openCart(){renderCart();$('#drawer').classList.add('on');$('#ov').classList.add('on')}
function closeAll(){$('#smenu').classList.remove('on');$('#drawer').classList.remove('on');$('#modal').classList.remove('on');$('#ov').classList.remove('on')}
function subtotal(){return cart.reduce((a,c)=>a+c.price*c.q,0)}
function cartText(){return cart.map((c,i)=>`${i+1}. ${c.model}: ${c.title} (${c.cond}) x${c.q} = ${tk(c.price*c.q)}`).join('\n')}
function renderCart(){
  const d=$('#drawer');
  d.innerHTML=`<div class="dh"><h3>🛒 আপনার কার্ট</h3><button class="x" data-close>×</button></div>
  <div class="db">${cart.length?cart.map((c,i)=>`<div class="ci"><span class="ib">${icon(PBY[c.part]?.i)}</span><div style="flex:1"><b>${esc(c.title)}</b><div class="meta">${esc(c.model)}</div><span class="tag ${c.cls}">${esc(c.cond)}</span><div class="qty"><button data-q="${i}|-1">−</button><b>${bn(c.q)}</b><button data-q="${i}|1">+</button><button data-q="${i}|x" style="width:auto;padding:0 8px;color:var(--r);border-color:var(--rl)">মুছুন</button></div></div><b style="font-family:Inter">${tk(c.price*c.q)}</b></div>`).join(''):'<div class="empty">কার্ট খালি।<br><br><a class="btn sm" href="#" data-close>কেনাকাটা শুরু করুন</a></div>'}</div>
  ${cart.length?`<div class="df"><div class="sum t"><span>সাবটোটাল</span><span>${tk(subtotal())}</span></div><p style="font-size:12.5px;color:var(--mut);margin:4px 0 10px">ডেলিভারি চার্জ চেকআউটে যোগ হবে</p><button class="btn red" style="width:100%" data-checkout>চেকআউট করুন →</button><a class="btn wa" style="width:100%;margin-top:8px" target="_blank" rel="noopener" href="${waLink('আসসালামু আলাইকুম, আমি এই পার্টসগুলো অর্ডার করতে চাই:\n'+cartText()+'\nসাবটোটাল: '+tk(subtotal()))}">💬 WhatsApp-এ সরাসরি অর্ডার</a></div>`:''}`;
}
function checkout(){
  $('#drawer').classList.remove('on');
  const m=$('#modal');
  m.innerHTML=`<div class="dh" style="padding:0 0 12px;border:0"><h3>চেকআউট</h3><button class="x" data-close>×</button></div>
  <form class="form" id="cof">
   <label>নাম<input name="name" required value="${ME?esc(ME.name):''}"></label>
   <label>মোবাইল নম্বর<input name="phone" required placeholder="01XXXXXXXXX" inputmode="tel" value="${ME?esc(ME.phone):''}"></label>
   ${ME?'':'<p class="full" style="margin:0;font-size:13px;color:var(--mut)">অর্ডার ট্র্যাক করতে <a href="#login" data-close style="color:var(--g);font-weight:600">লগইন</a> করুন (ঐচ্ছিক)</p>'}
   <label class="full">পূর্ণ ঠিকানা<textarea name="addr" rows="2" required placeholder="বাসা/রোড, এলাকা, থানা, জেলা"></textarea></label>
   <div class="full"><b style="font-size:14px">ডেলিভারি এলাকা</b><div class="radios" style="margin-top:6px"><label><input type="radio" name="zone" value="${SET.din}" checked> ঢাকা সিটির ভেতরে (${tk(SET.din)})</label><label><input type="radio" name="zone" value="${SET.dout}"> ঢাকার বাইরে (${tk(SET.dout)})</label></div></div>
   <label class="full" style="flex-direction:row;align-items:center;gap:8px;font-weight:500"><input type="checkbox" name="fit" style="width:auto" ${fitPref?'checked':''}> টেকনিশিয়ান দিয়ে ফিটিং করিয়ে নিতে চাই (+${tk(SET.fit)})</label>
   <div class="full"><b style="font-size:14px">পেমেন্ট</b><div class="pay" style="margin-top:6px"><label><input type="radio" name="pay" value="COD" checked>ক্যাশ অন ডেলিভারি</label><label><input type="radio" name="pay" value="bKash">বিকাশ</label><label><input type="radio" name="pay" value="Nagad">নগদ</label><label><input type="radio" name="pay" value="Rocket">রকেট</label>${window.PB_STATIC?'<label style="grid-column:1/-1"><input type="radio" name="pay" value="Online">💳 অনলাইনে এখনই পেমেন্ট — bKash · Nagad · Rocket · Upay · ব্যাংক</label>':''}</div></div>
   <div class="full" id="cosum"></div><div class="full err"></div>
   <div class="full"><button class="btn red" style="width:100%">অর্ডার কনফার্ম করুন</button></div>
  </form>`;
  m.classList.add('on');$('#ov').classList.add('on');
  const f=$('#cof');
  const upd=()=>{const z=+FV(f,'zone'),fit=FE(f,'fit').checked?SET.fit:0,s=subtotal(),del=s>=SET.free?0:z;$('#cosum').innerHTML=`<div class="sum"><span>সাবটোটাল</span><span>${tk(s)}</span></div><div class="sum"><span>ডেলিভারি${s>=SET.free?' (${bn(SET.free)}+ এ ফ্রি)':''}</span><span>${tk(del)}</span></div>${fit?`<div class="sum"><span>ফিটিং সার্ভিস</span><span>${tk(fit)}</span></div>`:''}<div class="sum t"><span>মোট</span><span>${tk(s+del+fit)}</span></div>`;return s+del+fit};
  f.onchange=upd;upd();
  f.onsubmit=async e=>{e.preventDefault();const er=f.querySelector('.err');const ph=en(FE(f,'phone').value).replace(/\D/g,'').replace(/^880/,'0');
    if(!/^01[3-9]\d{8}$/.test(ph))return er.textContent='সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)';
    const total=upd(),pay=FV(f,'pay'),id='LP'+String(Date.now()).slice(-7);
    const msg0=`\n\n${cartText()}\n\nফিটিং সার্ভিস: ${FE(f,'fit').checked?'হ্যাঁ':'না'}\nমোট: ${tk(total)}\nপেমেন্ট: ${pay==='COD'?'ক্যাশ অন ডেলিভারি':pay}\n\nনাম: ${FE(f,'name').value}\nমোবাইল: ${ph}\nঠিকানা: ${FE(f,'addr').value}`;
    const ord={name:FE(f,'name').value.trim(),phone:ph,email:ME&&ME.email||'',address:FE(f,'addr').value.trim(),zone:+FV(f,'zone'),fit:FE(f,'fit').checked?1:0,pay,items:cart.map(c=>({id:c.id,title:c.title,model:c.model,cond:c.cond,price:c.price,q:c.q})),subtotal:subtotal(),delivery:(subtotal()>=SET.free?0:+FV(f,'zone')),fit_fee:FE(f,'fit').checked?SET.fit:0,total};
    let saved=null;void msg0;try{saved=(await api('POST','/api/orders',ord)).order}catch(x){}
    const oid=saved?saved.code:id;
    if(saved&&pay==='Online'){try{const pr=await api('POST','/api/pay/init',{code:saved.code});if(pr.url){cart=[];saveCart();location.href=pr.url;return}}catch(x){er.textContent='অনলাইন পেমেন্ট শুরু করা যায়নি: '+x.message+'। অর্ডার সেভ হয়েছে, আমরা কল করব।'}}
    const msg=`আসসালামু আলাইকুম, নতুন অর্ডার (${oid})`+msg0;
    cart=[];saveCart();track('order',{q:oid});
    m.innerHTML=`<div style="text-align:center;padding:10px"><div style="width:64px;height:64px;border-radius:50%;background:var(--gl);color:var(--g);display:grid;place-items:center;margin:0 auto 10px;font-size:30px">✓</div><h2 style="margin:0 0 6px">অর্ডার রিকোয়েস্ট তৈরি হয়েছে</h2><p style="color:var(--mut);margin:0 0 14px">অর্ডার নং <b>${oid}</b> · মোট <b>${tk(total)}</b> · ${pay==='COD'?'ক্যাশ অন ডেলিভারি':pay}</p><div class="ok" style="text-align:left;font-size:14px">${saved?'<b>✓ অর্ডার আমাদের কাছে পৌঁছেছে।</b> শিগগিরই 01974585757 থেকে কল করে কনফার্ম করব। চাইলে WhatsApp-এও পাঠাতে পারেন।':'<b>শেষ ধাপ:</b> অর্ডারটি কনফার্ম করতে নিচের বাটনে চাপ দিয়ে WhatsApp-এ পাঠিয়ে দিন। আমরা 01974585757 থেকে কল করে কনফার্ম করব।'}</div>
    <div class="contactbox" style="justify-content:center;margin-top:16px"><a class="btn wa" target="_blank" rel="noopener" href="${waLink(msg)}">💬 WhatsApp-এ অর্ডার পাঠান</a><a class="btn ghost" href="tel:+8801974585757">☎ কল করুন</a><a class="btn ghost" href="${mailLink('নতুন অর্ডার '+id,msg)}">✉ ইমেইলে পাঠান</a></div>
    <p style="font-size:12.5px;color:var(--mut);margin:12px 0 0">লিংক না খুললে সরাসরি কল বা WhatsApp করুন: 01974585757 · ইমেইল: info@laptoppartsbd.com</p><button class="btn" style="margin-top:12px;background:#eef1f3;color:var(--ink)" data-close>বন্ধ করুন</button></div>`;
  };
}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),1800)}

/* ===================== EVENTS & ROUTER ===================== */
document.addEventListener('submit',e=>{
  if(e.target.matches('[data-search]')){e.preventDefault();const q=e.target.q.value.trim();if(!q)return;lastQ=q;e.target.q.blur();closeAll();track('search',{q});go('search')}
  if(e.target.matches('[data-reqform]')){e.preventDefault();const f=e.target,er=f.querySelector('.err');const ph=en(FE(f,'phone').value).replace(/\D/g,'');
    if(!/^01[3-9]\d{8}$/.test(ph))return er.textContent='সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)';
    const m=BY[FE(f,'model').value];api('POST','/api/requests',{model:FE(f,'model').value,part:FE(f,'part').value,name:FE(f,'name').value.trim(),phone:ph,note:FE(f,'note').value.trim()}).catch(()=>{});
    f.outerHTML=`<div class="ok"><b>✓ রিকোয়েস্ট নেওয়া হয়েছে।</b> ${m?esc(m.full)+', ':''}${PBY[FE(f,'part').value].bn}। স্টক মিললে বিক্রেতা ${ph} নম্বরে যোগাযোগ করবে।</div>`}
});
document.addEventListener('click',e=>{
  if(e.target.closest('[data-menu]')){$('#smenu').classList.add('on');$('#ov').classList.add('on');return}
  if(e.target.closest('[data-searchfocus]')){const i=document.querySelector('.msearch input');window.scrollTo({top:0,behavior:'smooth'});setTimeout(()=>i&&i.focus(),250);return}
  if(e.target.closest('#smenu a[href]'))setTimeout(closeAll,10);
  const t=e.target.closest('[data-addun],[data-q],[data-add],[data-addu],[data-req],[data-opencart],[data-close],[data-checkout],[data-focus]');if(!t)return;
  if(t.matches('.qtags [data-q]')){lastQ=t.dataset.q;go('search');return}
  if(t.matches('.qty [data-q]')){const [i,a]=t.dataset.q.split('|');if(a==='x')cart.splice(i,1);else{cart[i].q+= +a;if(cart[i].q<1)cart.splice(i,1)}saveCart();renderCart();return}
  if(t.dataset.focus!==undefined&&t.dataset.focus)partFocus=t.dataset.focus;
  if(t.dataset.addun){const r=findUnivOffer(t.dataset.addun);if(r)addCart({id:r.o.id,title:r.u.name,part:'',model:'ইউনিভার্সাল · '+r.u.g,cond:r.o.c.bn,cls:r.o.c.cls,price:r.o.price});return}
  if(t.dataset.add){const r=findOffer(t.dataset.add);if(r)addCart({id:r.o.id,title:r.p.bn,part:r.p.k,model:r.m.full,cond:r.o.c.bn+(r.o.grade?' · গ্রেড '+r.o.grade:''),cls:r.o.c.cls,price:r.o.price})}
  if(t.dataset.addu){const l=listings.find(x=>String(x.id)===t.dataset.addu);if(l)addCart({id:l.id,title:PBY[l.part].bn,part:l.part,model:BY[l.model].full,cond:'ব্যক্তিগত বিক্রেতা · গ্রেড '+l.grade,cls:'user',price:+l.price})}
  if(t.dataset.req!==undefined){const fm=document.querySelector('[data-reqform]');if(fm){const [ms,pk]=t.dataset.req.split('|');FE(fm,'model').value=ms;FE(fm,'part').value=pk;fm.scrollIntoView({behavior:'smooth',block:'center'});FE(fm,'name').focus()}}
  if(t.matches('[data-opencart]')){$('#smenu').classList.remove('on');openCart()}
  if(t.matches('[data-checkout]'))checkout();
  if(t.matches('[data-close]')){if(t.tagName==='A')e.preventDefault();closeAll()}
});
$('#ov').onclick=closeAll;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});

const SITE_NAME='LaptopParts BD';
const LOGO_MARK='<svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><defs><linearGradient id="pbgA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b82f6"/><stop offset="1" stop-color="#0b1f5c"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#pbgA)"/><rect x="12" y="15" width="34" height="23" rx="3.5" fill="none" stroke="#fff" stroke-width="3.8"/><path d="M6.5 44 H40" stroke="#fff" stroke-width="4.2" stroke-linecap="round"/><path d="M55.19 42.02 L58.49 42.32 L58.49 45.68 L55.19 45.98 L53.90 49.10 L56.02 51.64 L53.64 54.02 L51.10 51.90 L47.98 53.19 L47.68 56.49 L44.32 56.49 L44.02 53.19 L40.90 51.90 L38.36 54.02 L35.98 51.64 L38.10 49.10 L36.81 45.98 L33.51 45.68 L33.51 42.32 L36.81 42.02 L38.10 38.90 L35.98 36.36 L38.36 33.98 L40.90 36.10 L44.02 34.81 L44.32 31.51 L47.68 31.51 L47.98 34.81 L51.10 36.10 L53.64 33.98 L56.02 36.36 L53.90 38.90 Z" fill="#0b2a7a" stroke="#0b2a7a" stroke-width="5" stroke-linejoin="round"/><path d="M55.19 42.02 L58.49 42.32 L58.49 45.68 L55.19 45.98 L53.90 49.10 L56.02 51.64 L53.64 54.02 L51.10 51.90 L47.98 53.19 L47.68 56.49 L44.32 56.49 L44.02 53.19 L40.90 51.90 L38.36 54.02 L35.98 51.64 L38.10 49.10 L36.81 45.98 L33.51 45.68 L33.51 42.32 L36.81 42.02 L38.10 38.90 L35.98 36.36 L38.36 33.98 L40.90 36.10 L44.02 34.81 L44.32 31.51 L47.68 31.51 L47.98 34.81 L51.10 36.10 L53.64 33.98 L56.02 36.36 L53.90 38.90 Z" fill="#f97316" stroke="#f97316" stroke-width="1" stroke-linejoin="round"/><circle cx="46" cy="44" r="3.5" fill="#fff"/></svg>';
function route(){
  let hs=decodeURIComponent(location.hash.slice(1));
  if(hs==='buy')return;
  if(!hs&&ST)hs=routeFromPath();
  closeAll();document.body.classList.remove('has-bar');
  const D='সারাদেশে ক্যাশ অন ডেলিভারি। কল/WhatsApp: 01974585757';
  let nav='';
  if(hs==='help'){viewHome();setTimeout(()=>document.getElementById('help')?.scrollIntoView(),30);nav='home'}
  else if(!hs){viewHome();nav='home';setMeta('LaptopParts BD — ল্যাপটপ ব্যাটারি, চার্জার ও সব পার্টস | ৬৪ জেলায় ডেলিভারি','বাংলাদেশে সব ল্যাপটপের অরিজিনাল, কপি ও ইউজড পার্টস। HP, Dell, Lenovo, Asus, Acer, Apple MacBook, MSI, Microsoft Surface। '+D,{"@context":"https://schema.org","@type":"WebSite","name":SITE_NAME,"potentialAction":{"@type":"SearchAction","target":"/?q={search_term_string}#search","query-input":"required name=search_term_string"}})}
  else if(hs==='brands'){viewBrands();setMeta('সব ল্যাপটপ ব্র্যান্ডের পার্টস | '+SITE_NAME,'HP, Dell, Lenovo, Asus, Acer, Apple MacBook সহ '+BRANDS.length+'টি ব্র্যান্ডের ল্যাপটপ পার্টস। '+D)}
  else if(hs==='cats'){viewCats();nav='cats';setMeta('ল্যাপটপ পার্টস ক্যাটাগরি: ডিসপ্লে, কিবোর্ড, ব্যাটারি | '+SITE_NAME,'ডিসপ্লে, কিবোর্ড, ব্যাটারি, হিঞ্জ, মাদারবোর্ডসহ '+PARTS.length+'টি ক্যাটাগরির ল্যাপটপ পার্টস। '+D)}
  else if(hs==='sell'){viewSell();nav='sell';setMeta('ইউজড ল্যাপটপ পার্টস বিক্রি করুন, ফ্রি বিজ্ঞাপন | '+SITE_NAME,'পুরনো বা নষ্ট ল্যাপটপের ভালো পার্টস বিক্রি করুন। ফ্রি বিজ্ঞাপন, ক্রেতা সরাসরি ফোন করবে।')}
  else if(hs==='login'){viewLogin();nav='account';setMeta('লগইন | '+SITE_NAME,'LaptopParts BD অ্যাকাউন্টে লগইন করুন')}
  else if(hs==='register'){viewRegister();nav='account';setMeta('রেজিস্ট্রেশন | '+SITE_NAME,'LaptopParts BD তে ফ্রি অ্যাকাউন্ট খুলুন')}
  else if(hs==='account'){viewAccount();nav='account';setMeta('আমার অ্যাকাউন্ট | '+SITE_NAME,'আমার অর্ডার ও বিজ্ঞাপন')}
  else if(hs==='admin'){viewAdmin();nav='account';setMeta('অ্যাডমিন প্যানেল | '+SITE_NAME,'অ্যাডমিন')}
  else if(hs==='finder'){viewFinder();nav='cats';setMeta('ল্যাপটপ মডেল ফাইন্ডার: ব্র্যান্ড, সিরিজ, মডেল | '+SITE_NAME,'ব্র্যান্ড ও সিরিজ দিয়ে আপনার ল্যাপটপ মডেল খুঁজে সঠিক পার্টস অর্ডার করুন। '+D)}
  else if(hs==='contact'){viewContact();setMeta('যোগাযোগ ও সাহায্য | '+SITE_NAME,'অর্ডার, ডেলিভারি, ওয়ারেন্টি ও দাম নিয়ে সাধারণ প্রশ্নের উত্তর। '+D)}
  else if(hs==='request'){viewRequest();setMeta('পার্টস রিকোয়েস্ট ও লেবেল মিলানো | '+SITE_NAME,'যে ল্যাপটপ পার্টস খুঁজছেন জানান, লেবেলের ছবি পাঠিয়ে মিলিয়ে নিন। '+D)}
  else if(hs==='cart'){viewHome();setTimeout(openCart,50);nav='home';setMeta('কার্ট | '+SITE_NAME,D)}
  else if(hs==='univ'){viewUniv();nav='cats';setMeta('ইউনিভার্সাল ল্যাপটপ পার্টস: RAM, SSD, অ্যাডাপ্টার দাম | '+SITE_NAME,'ল্যাপটপ RAM (DDR3L/DDR4/DDR5), SSD (SATA/NVMe), HDD, অ্যাডাপ্টার ও ওয়াইফাই কার্ডের দাম বাংলাদেশে। '+D)}
  else if(hs==='az'){viewAZ();setMeta('সব ল্যাপটপ মডেল A–Z, পার্টস দাম | '+SITE_NAME,BRANDS.length+'টি ব্র্যান্ডের '+MODELS.length+'টি ল্যাপটপ মডেলের পার্টস। HP, Dell, Lenovo, Asus, Acer, MacBook ও আরও। '+D)}
  else if(hs==='search'){viewSearch();setMeta('“'+lastQ+'” সার্চ ফলাফল | '+SITE_NAME,D)}
  else if(hs.startsWith('brand-')){const b=BRANDS.find(x=>x.slug===hs.slice(6));viewBrand(hs.slice(6));if(b)setMeta(b.name+' ল্যাপটপ পার্টস দাম বাংলাদেশে: ডিসপ্লে, ব্যাটারি | '+SITE_NAME,b.name+' এর '+b.models.length+'টি মডেলের অরিজিনাল, কপি ও ইউজড পার্টস। '+D)}
  else if(hs.startsWith('model-')){const m=BY[hs.slice(6)];viewModel(hs.slice(6));if(m)setMeta(m.full+' পার্টস দাম: ডিসপ্লে, কিবোর্ড, ব্যাটারি | '+SITE_NAME,m.full+' এর সব পার্টস: ডিসপ্লে, কিবোর্ড, ব্যাটারি, হিঞ্জ, ফ্যান, চার্জার। অরিজিনাল, কপি ও ইউজড। '+D)}
  else if(hs.startsWith('cat-')){const p=PBY[hs.slice(4)];viewCat(hs.slice(4));nav='cats';if(p)setMeta('ল্যাপটপ '+p.bn+' দাম বাংলাদেশে ('+p.en+') | '+SITE_NAME,'সব মডেলের ল্যাপটপ '+p.bn+' ('+p.en+'): অরিজিনাল, কপি ও ইউজড। '+D)}
  else if(hs.startsWith('item-')){const [a,c]=hs.slice(5).split('--');const m=BY[a],p=PBY[c];viewItem(a,c);if(m&&p){const mn=Math.min(...offers(m,p).map(o=>o.price));setMeta(m.full+' '+p.en+' Price in BD | '+p.bn+' দাম '+tk(mn)+' থেকে','অরিজিনাল '+m.full+' '+p.bn+' ('+p.en+') এর দাম বাংলাদেশে '+tk(mn)+' থেকে শুরু। নতুন, কপি ও ইউজড, ওয়ারেন্টিসহ। '+D,productLD(m,p))}}
  else if(hs.startsWith('info-')){if(!ST||!app.querySelector('.info-page'))location.href=pathFor(hs);nav=''}
  else{viewHome();nav='home'}
  document.querySelectorAll('#bnav [data-nav]').forEach(x=>x.classList.toggle('on',x.dataset.nav===nav));
  if(!NO_AD.test(hs)&&hs!=='contact'){const top=app.querySelector('.phead,.ihero,.hero');if(top&&!app.querySelector('.adslot[data-k=top]'))top.insertAdjacentHTML('afterend',adslot('top'));
    const secs=app.querySelectorAll('section');if(secs.length>2)secs[Math.floor(secs.length/2)].insertAdjacentHTML('afterend',adslot('mid'));app.insertAdjacentHTML('beforeend',adslot('bottom'));if(!_adsOn)initAds();else fillAds()}
  fixLinks(app);document.body.classList.toggle('is-admin',hs==='admin');
  if(hs!=='help')window.scrollTo(0,0);
  if(hs!=='search')setTimeout(()=>track('view'),60);
}
addEventListener('hashchange',()=>{if(booted)route()});
document.getElementById('smcats').innerHTML=PARTS.map(p=>`<a href="#cat-${p.k}">${p.bn}</a>`).join('');
document.getElementById('smbrands').innerHTML=BRANDS.map(b=>`<a href="#brand-${b.slug}">${esc(b.name)}</a>`).join('');
fixLinks(document);
if(ST){const q=new URLSearchParams(location.search).get('q');if(q&&location.hash==='#search')lastQ=q}
saveCart();
let booted=false;
(()=>{const q=new URLSearchParams(location.search);const pd=q.get('paid'),pf=q.get('payfail');if(pd||pf)setTimeout(()=>toast(pd?'✓ পেমেন্ট সফল হয়েছে! অর্ডার '+pd:'⚠ পেমেন্ট সম্পন্ন হয়নি। অর্ডার সেভ আছে, আমরা কল করব।'),900)})();
Promise.race([Promise.all([reloadCatalog(),api('GET','/api/me').then(r=>{ME=r.user}).catch(()=>{})]),new Promise(r=>setTimeout(r,2500))]).then(()=>{booted=true;updateAcct();route()});