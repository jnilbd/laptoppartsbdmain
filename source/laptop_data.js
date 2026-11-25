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
