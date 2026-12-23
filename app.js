/* K. M. Khadimul Hasan portfolio: content, layout motion and interaction. The 3D scene lives in scene.js. */
{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const G=window.gsap,ST=window.ScrollTrigger,anim=!!(G&&ST)&&!reduce;

/* ---------- data ---------- */
const services=[
 {c:'#e6261f',t:'Accounting, close and IFRS reporting',d:'Clean monthly books and financial statements your auditor and investors can rely on.',l:['GL, AP/AR and reconciliations','Month-end and year-end close','IFRS statements and consolidation']},
 {c:'#ffb400',t:'Virtual CFO and FP&A',d:'Finance leadership without a full-time hire: budgets, forecasts and reports you can act on.',l:['Budgeting and forecasting','Cash flow and working capital','MIS packs and KPI dashboards']},
 {c:'#2fd184',t:'Bangladesh tax, VAT and company setup',d:'For foreign investors and local firms: enter Bangladesh and stay compliant.',l:['Corporate tax, TDS and VAT returns','Company, branch and liaison office setup','RJSC, BIDA and NBR filings']},
 {c:'#c9d1de',t:'Audit support and internal controls',d:'Audit-ready schedules and control reviews based on Big Four and audit-firm practice.',l:['Statutory, tax and VAT audit support','Control and fraud-risk reviews','Accounting and procurement manuals']},
 {c:'#e6261f',t:'Trade finance and costing',d:'Export-import accounting and product costing for manufacturers and exporters.',l:['LCs, back-to-back LCs and guarantees','Landed cost and export proceeds','Inventory (IAS 2) and order costing']},
 {c:'#4d8bff',t:'Finance automation and software',d:'Replace spreadsheet chores with reliable systems, dashboards and AI workflows.',l:['Odoo, SAP, Tally, QuickBooks','Python, SQL and Power BI','Full-stack apps and AI automation']}
];
$('#track').innerHTML=services.map((s,i)=>`<article class="card glass tiltme" style="--c:${s.c}"><span class="num">0${i+1}</span><div class="orb"></div><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p><ul>${s.l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></article>`).join('');

const xp=[
 {w:'Part-time · Remote',r:'Accountant (tax, VAT and management reporting)',o:'Redbridge Accountants LTD, UK',l:['Tax and VAT work for UK clients','Management reporting, delivered remotely to UK standards and deadlines']},
 {w:'Jan 2024 – Oct 2026',r:'Senior Manager',o:'Bai Xue Lian Bangladesh Limited',big:1,l:['Ran GL, close and IFRS/IAS financial statements, with monthly MIS packs','Led budgeting, forecasting, liquidity planning and working capital','Managed LCs, bank guarantees, export proceeds and landed costs','Oversaw corporate tax, TDS and VAT returns and audit responses']},
 {w:'Aug 2021 – Dec 2023',r:'Assistant Manager, Accounts & Finance',o:'Brain Station 23 PLC',big:1,l:['IFRS statements, group reporting and consolidated accounts','IFRS 15 revenue review on software and IT service contracts','Project costing, margins and MIS dashboards','Finance support for the Netherlands expansion; Odoo ERP workflows']},
 {w:'Dec 2019 – Aug 2021',r:'Associate',o:'Rahman Rahman Huq (KPMG in Bangladesh)',big:1,l:['Reviewed Mushak 9.1 VAT returns and VDS for client engagements','Corporate and individual tax computations and assessments','Company incorporation, foreign investment and branch setup (RJSC, BIDA, NBR)','Outsourced accounting, payroll and compliance filings']},
 {w:'Dec 2016 – Dec 2019',r:'Audit Assistant',o:'ACNABIN Chartered Accountants',l:['Audit planning, risk-based procedures and working papers','Financial statements and disclosures against IAS/IFRS','Control reviews, manuals and client recommendations']},
 {w:'Jul 2013 – Oct 2016',r:'Accountant',o:'Finery Apparels',l:['Books, payroll, bank and supplier reconciliations','Order-wise costing, inventory valuation and gross profit','Import-export records, LCs and landed costs']},
 {w:'Feb 2012 – Oct 2012',r:'Senior Officer',o:'Agrani Bank Ltd',l:['Branch transactions, ledger reconciliation and remittances']}
];
$('#xpLine').insertAdjacentHTML('beforeend',xp.map(x=>`<div class="stop glass${x.big?' big':''}"><div class="when">${esc(x.w)}</div><h3>${esc(x.r)}</h3><div class="org">${esc(x.o)}</div><ul>${x.l.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></div>`).join(''));

const sect=['UK accounting practice, part-time remote','Manufacturing','Software and IT services','Big Four tax and advisory','Chartered accountancy and audit','Apparel manufacturing','Banking'];
$('#emps').innerHTML=xp.map((x,i)=>`<li class="glass tiltme"><em>${esc(x.w)}</em><b>${esc(x.o)}</b><small>${esc(x.r)} · ${esc(sect[i])}</small></li>`).join('');

const kpmg=['Grameenphone','Linde Bangladesh','Uber','L’Oréal Bangladesh','ALDI','Brandix','GSK'],acn=['Prime Bank Securities','Urmi Group','Walton','Maslin Capital','IDCOL','ITCL'];
const i23=['Vig Crafts Private Limited','MW3 Design Limited'];
const all=[...kpmg.map(n=>[n,'k','KPMG']),...acn.map(n=>[n,'a','ACNABIN']),...i23.map(n=>[n,'i','Inception 23'])];
$('#ring3d').innerHTML=all.map(([n,c,f])=>`<div class="${c}">${esc(n)}<small>${f}</small></div>`).join('');
$('#clist2').textContent=all.map(a=>a[0]).join(' · ')+'. Inception 23 clients: Vig Crafts Private Limited, a 100% export-oriented leather company, and MW3 Design Limited, an architecture and design company.';

const art={
 i23:`<svg viewBox="0 0 400 220" aria-hidden="true"><g stroke-width="10" stroke-linecap="round" fill="none"><path class="dr" d="M200 110 L80 40" stroke="#e6261f"/><path class="dr" d="M200 110 L80 180" stroke="#ffb400"/><path class="dr" d="M200 110 L320 40" stroke="#4d8bff"/><path class="dr" d="M200 110 L320 180" stroke="#2fd184"/><path class="dr" d="M200 110 H370" stroke="var(--artink)"/><path class="dr" d="M200 110 H30" stroke="#4d8bff"/></g><g fill="var(--art)" stroke="var(--artink)" stroke-width="4"><circle cx="80" cy="40" r="10"/><circle cx="80" cy="180" r="10"/><circle cx="320" cy="40" r="10"/><circle cx="320" cy="180" r="10"/><circle cx="370" cy="110" r="10"/><circle cx="30" cy="110" r="10"/><circle cx="200" cy="110" r="30" stroke-width="6"/></g><text x="200" y="118" text-anchor="middle" style="font:800 22px Syne,Figtree,sans-serif;fill:var(--artink)">23</text></svg>`,
 chokro:`<svg viewBox="0 0 400 220" aria-hidden="true"><g fill="none" stroke-width="12" stroke-linecap="round"><path class="dr" d="M200 40 A70 70 0 0 1 270 110" stroke="#2fd184"/><path class="dr" d="M270 110 A70 70 0 0 1 200 180" stroke="#e6261f"/><path class="dr" d="M200 180 A70 70 0 0 1 130 110" stroke="#4d8bff"/><path class="dr" d="M130 110 A70 70 0 0 1 200 40" stroke="#ffb400"/></g><g fill="var(--art)" stroke="var(--artink)" stroke-width="4"><circle cx="200" cy="40" r="10"/><circle cx="270" cy="110" r="10"/><circle cx="200" cy="180" r="10"/><circle cx="130" cy="110" r="10"/></g><text x="30" y="104" style="font:800 17px Figtree,sans-serif;fill:var(--artink)">Debit</text><text x="306" y="104" style="font:800 17px Figtree,sans-serif;fill:var(--artink)">Credit</text><text x="30" y="126" style="font:500 14px Figtree,sans-serif;fill:#a7b0bf">always</text><text x="306" y="126" style="font:500 14px Figtree,sans-serif;fill:#a7b0bf">balanced</text></svg>`,
 acs:`<svg viewBox="0 0 400 220" aria-hidden="true"><rect x="60" y="30" width="280" height="160" rx="16" fill="var(--art)" stroke="var(--artink)" stroke-width="4"/><path d="M60 62 H340" stroke="var(--artink)" stroke-width="3"/><circle cx="82" cy="46" r="6" fill="#e6261f"/><circle cx="100" cy="46" r="6" fill="#ffb400"/><circle cx="118" cy="46" r="6" fill="#2fd184"/><g stroke-linecap="round" stroke-width="12" fill="none"><path class="dr" d="M92 96 H220" stroke="#4d8bff"/><path class="dr" d="M92 126 H290" stroke="#3a4560"/><path class="dr" d="M92 156 H200" stroke="#3a4560"/></g><text x="236" y="102" style="font:800 18px Figtree,sans-serif;fill:var(--artink)">EN · বাংলা</text></svg>`
};
const projects=[
 {a:'i23',s:'My own firm',t:'Inception 23',d:'My Dhaka-based firm, which works as a business advisory and compliance practice, an IT and AI-native agency, a legal support service and a creative studio under one roof. It covers tax and VAT, accounting and IFRS reporting, custom software, dashboards and workflow automation, company formation and contract documentation, architectural and interior design, branding and event management. Clients include Vig Crafts Private Limited, a 100% export-oriented leather company, and MW3 Design Limited, an architecture and design company.',k:['Business advisory and compliance','IT and AI solutions','Legal support','Architectural and interior design','Branding and creative','Event management']},
 {a:'chokro',s:'In development',t:'Chokro',d:'A fintech wallet for a circular economy, built on a double-entry ledger engine with idempotent transactions so every movement of value stays balanced and traceable.',k:['Double-entry ledger','Idempotency','PostgreSQL','FastAPI']},
 {a:'acs',s:'In development',t:'AgenticCourse Studio',d:'A browser app that uses the Claude API to generate bilingual Bangla and English lessons, video scripts, code examples and quizzes for a Python, FastAPI and LangGraph course.',k:['LLM APIs','Content generation','Python','LangGraph']}
];
$('#pstack').innerHTML=projects.map(p=>`<article class="pcard glass"><div class="part">${art[p.a]}</div><div class="pbody"><span class="tag">${esc(p.s)}</span><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p><div class="stk">${p.k.map(x=>`<span>${esc(x)}</span>`).join('')}</div></div></article>`).join('');

const webs=[
 {c:'#e6261f',s:'E-commerce',t:'Tiger AirPack',d:'Storefront for the Tiger AirPack brand with a point-of-sale screen, an admin dashboard and Meta ad tracking.',k:['JavaScript','Vercel'],live:'https://tigerairpack.vercel.app',code:'https://github.com/tarifbd/tigerairpack'},
 {c:'#ffb400',s:'E-commerce',t:'VIG Crafts',d:'Online store for an export-oriented leather goods maker: backpacks, waist bags, handbags, purses and belts.',k:['TypeScript','Vercel'],live:'https://vig-commerce.vercel.app',code:'https://github.com/tarifbd/vig-commerce'},
 {c:'#4d8bff',s:'E-commerce',t:'Unkora',d:'An e-commerce website I designed and built.',k:['TypeScript','Vercel'],live:'https://unkora-1-web.vercel.app',code:'https://github.com/tarifbd/unkora-1'},
 {c:'#2fd184',s:'Professional services',t:'M. S. Salekin & Co.',d:'Website for a Dhaka chartered accountancy practice, with service areas, a tax calendar, guides, FAQs and an enquiry form.',k:['TypeScript','Vercel'],live:'https://mssco.vercel.app',code:'https://github.com/tarifbd/mssco'},
 {c:'#4d8bff',s:'Platform',t:'Boipokaru',d:'Bangladeshi online bookstore with a searchable catalogue, e-books and audiobooks, pre-orders, a 3D virtual store and a live academy.',k:['TypeScript','Vercel'],live:'https://books-premium.vercel.app',code:'https://github.com/tarifbd/books-premium'},
 {c:'#e6261f',s:'Company site',t:'Inception 23',d:'Website for my own firm, covering technology, business advisory and compliance, legal support, creative work and events, with consultation booking.',k:['TypeScript','Vercel'],live:'https://inception-23-wine.vercel.app',code:'https://github.com/tarifbd/inception-23'},
 {c:'#ffb400',s:'Consultancy site',t:'Chishty Pathways',d:'Homepage for a Bangladeshi study-abroad and immigration consultancy.',k:['Web design'],code:'https://github.com/tarifbd/Chisty-Pathways'}
];
$('#webs').innerHTML=webs.map(w=>`<article class="web glass tiltme" style="--c:${w.c}"><span class="tag">${esc(w.s)}</span><h3>${esc(w.t)}</h3><p>${esc(w.d)}</p><div class="stk">${w.k.map(x=>`<span>${esc(x)}</span>`).join('')}</div><div class="links">${w.live?`<a class="live" href="${w.live}" target="_blank" rel="noopener">Live site</a>`:''}<a href="${w.code}" target="_blank" rel="noopener">Code</a></div></article>`).join('');

const skills=[
 {c:'#e6261f',h:'Finance, accounting and reporting',l:['Financial accounting','Financial reporting','IFRS / IAS reporting','Financial close','Group consolidation','Cash flow statements (IAS 7)','Revenue recognition (IFRS 15)','Inventory valuation (IAS 2)','Fixed assets (IAS 16)','General ledger, AP and AR','Account reconciliations','Management accounting','Cost accounting','Project costing','Manufacturing costing','Budgeting and forecasting','Variance analysis','FP&A and MIS','KPI reporting','Treasury','Cash flow and liquidity','Working capital','LCs and trade finance','Export-import accounting','Payroll accounting','Financial modelling','Business modelling']},
 {c:'#ffb400',h:'Tax, audit and compliance',l:['Corporate tax','Individual tax','VAT (Mushak)','VDS and TDS','Customs','Tax assessments','External audit','Internal controls','RJSC','BIDA','NBR']},
 {c:'#c58bff',h:'Business intelligence and analytics',l:['Power BI','Power Query','Power Pivot','Advanced Excel','Financial modelling','KPI dashboards','MIS reporting','Data visualisation','SQL','Python for data']},
 {c:'#2fd184',h:'Systems and ERP',l:['Odoo ERP','SAP ERP','Tally Prime','QuickBooks Cloud']},
 {c:'#4d8bff',h:'AI/ML and software',l:['Python','Machine Learning','Deep Learning','FastAPI','NestJS','React','Next.js','PostgreSQL','Three.js','GSAP','Claude','Agentic AI','AI automation']}
];
$('#groups').innerHTML=skills.map(s=>`<div class="glass" style="--c:${s.c}"><h3><i></i>${esc(s.h)}</h3><div class="chips">${s.l.map(x=>`<span>${esc(x)}</span>`).join('')}</div></div>`).join('');
const words=skills.flatMap(s=>s.l.filter(w=>w.length<=22).slice(0,12).map(w=>[w,s.c]));
$('#sphere').innerHTML=words.map(([w,c])=>`<span style="--c:${c}">${esc(w)}</span>`).join('');

const creds=[
 ['AI/ML Engineering program, Batch 2','Phitron','In progress · certificate expected Feb or Mar 2027'],
 ['BSc in Computer Science','Degree','In progress'],
 ['Chartered Accountancy, Certificate Level passed','ICAB','CA (PQ)'],
 ['Chartered Accountancy Course Completed (CACC)','ACNABIN Chartered Accountants','2019'],
 ['Income Tax Practitioner (ITP)','National Board of Revenue, Bangladesh','2017'],
 ['MBA, Accounting & Information Systems','University of Dhaka','2010'],
 ['BBA, Accounting & Information Systems','University of Dhaka','2009']
];
$('#creds').innerHTML=creds.map(c=>`<li class="glass tiltme"><em>${esc(c[2])}</em><b>${esc(c[0])}</b><small>${esc(c[1])}</small></li>`).join('');

const mq=['Finance into tech','IFRS reporting','Tax and VAT','Compliance','Virtual CFO','Audit','FP&A','Power BI','Data analytics','Machine Learning','Deep Learning','Python','FastAPI','AI automation'];
const cols=['#e6261f','#ffb400','#4d8bff','#2fd184'];
const row=a=>a.map((t,i)=>`<span style="--c:${cols[i%4]}">${esc(t)}</span>`).join('');
$('#mq1').innerHTML=row(mq)+row(mq);
$('#mq2').innerHTML=row([...mq].reverse())+row([...mq].reverse());

const pillars=[
 {c:'#e6261f',t:'Accounting, Finance & Compliance',l:['Financial close, IFRS/IAS statements and group consolidation','Cash flow (IAS 7), revenue (IFRS 15), inventory (IAS 2), fixed assets (IAS 16)','Budgeting, forecasting, variance analysis, FP&A and MIS packs','Treasury, liquidity and working capital; LCs, back-to-back LCs and bank guarantees','Statutory, internal, tax and VAT audit support; internal controls and fraud-risk reviews','Corporate compliance: RJSC, BIDA, NBR; trade licence, e-TIN, BIN, import/export registrations'],p:'Big Four (KPMG in Bangladesh), CA articleship at ACNABIN, senior finance roles in manufacturing and tech.'},
 {c:'#ffb400',t:'Tax & VAT',l:['Corporate and individual income tax computations and returns','Advance tax and TDS reconciliation against withholding statements','Monthly VAT returns (Mushak 9.1), output VAT, input tax credit and VDS','Mushak 6.1, 6.2 and 6.3 records review','Customs duty and VAT treatment on imports; landed-cost workings','Tax assessments, VAT audit queries and regulatory correspondence'],p:"Income Tax Practitioner (ITP), NBR, 2017. Tax and VAT work at KPMG in Bangladesh on engagements for clients such as Grameenphone, Linde Bangladesh, Uber, L'Oréal Bangladesh, ALDI, Brandix and GSK."},
 {c:'#4d8bff',t:'Programming & Software',l:['Python, SQL, FastAPI, NestJS, React, Next.js, PostgreSQL, Tailwind','Three.js and GSAP for interactive web','7 live websites and platforms on GitHub (e-commerce, professional services, platforms)','Products in development: Chokro (fintech wallet on a double-entry ledger engine) and AgenticCourse Studio (bilingual AI course generator using the Claude API)','Odoo ERP (advanced), SAP ERP, Tally Prime, QuickBooks Cloud'],p:'Code at github.com/tarifbd.'},
 {c:'#2fd184',t:'Business Intelligence & Data Analytics',l:['Power BI dashboards and KPI reporting','Advanced Excel: Power Query, Power Pivot, dynamic arrays, XLOOKUP, financial modelling, dashboard reporting','Python and SQL for data extraction, validation and analysis','Monthly MIS packs: P&L, cost, project margin and product profitability analysis','Data visualisation for management decisions'],p:'Google Advanced Data Analytics professional certificate (Coursera).'}
];
$('#cube').innerHTML=pillars.map((x,i)=>`<article class="face" id="face${i}" role="tabpanel" aria-labelledby="tab${i}" style="--c:${x.c}"><h3><i></i>${esc(x.t)}</h3><ul>${x.l.map(y=>`<li>${esc(y)}</li>`).join('')}</ul><p class="proof">${esc(x.p)}</p></article>`).join('');
$('#extabs').innerHTML=pillars.map((x,i)=>`<button type="button" role="tab" id="tab${i}" aria-controls="face${i}" aria-selected="${i===0}" style="--c:${x.c}"><i></i>${esc(x.t)}</button>`).join('');

const steps=[
 {c:'#2fd184',t:'Machine Learning',s:'Done · Aug 2026',d:'Assignment 01 80/80, Assignment 02 80/80, Final exam 80/80'},
 {c:'#4d8bff',t:'Deep Learning',s:'Done · Oct 2026',d:'Assignment 01 80/80, Mid-term 80/80, Final exam 80/80'},
 {c:'#c58bff',t:'Advanced Deep Learning',s:'Done · Nov 2026',d:'Mid exam 80/80, Final exam 80/80'},
 {c:'#ffb400',t:'Project Track: Backend Foundation with FastAPI',s:'In progress',d:'Database mid exam 100/100, Database assignment 80/80 (Nov to Dec 2026); mentored project work under way',now:1},
 {c:'#e6261f',t:'Certificate',s:'Expected',d:'February or March 2027',soon:1}
];
$('#rail3').insertAdjacentHTML('beforeend',steps.map(x=>`<li class="st${x.now?' now':''}${x.soon?' soon':''}" style="--c:${x.c}"><div class="box glass"><em>${esc(x.s)}</em><b>${esc(x.t)}</b><small>${esc(x.d)}</small></div></li>`).join(''));
$('#aimlChips').innerHTML=['Machine Learning','Deep Learning','Advanced Deep Learning','FastAPI','Databases','Python','LLM APIs','Agentic AI'].map(x=>`<span>${esc(x)}</span>`).join('');

const certs=[
 {g:'featured',c:'#4d8bff',t:'Google Advanced Data Analytics Professional Certificate',o:'Google · Coursera',d:'Oct 2026',m:['Foundations of Data Science','Go Beyond the Numbers','Regression Analysis','The Power of Statistics','The Nuts and Bolts of Machine Learning','Capstone']},
 {g:'featured',c:'#2fd184',t:'QuickBooks Online Advanced Certified ProAdvisor',o:'Intuit QuickBooks',d:'2023'},
 {g:'course',c:'#ffb400',t:'Gen AI Dev: Analyze Requirements & Design GenAI Solutions',o:'Amazon Web Services · Coursera',d:'Nov 2026'},
 {g:'course',c:'#ffb400',t:'Gen AI Dev: Select and Configure Foundation Models',o:'Amazon Web Services · Coursera',d:'Nov 2026'},
 {g:'course',c:'#ffb400',t:'Gen AI Dev: Implement Data Validation & Processing Pipelines',o:'Amazon Web Services · Coursera',d:'Nov 2026'},
 {g:'course',c:'#4d8bff',t:'AI Fundamentals',o:'Google · Coursera',d:'Sep 2026'},
 {g:'course',c:'#4d8bff',t:'Foundations: Data, Data, Everywhere',o:'Google · Coursera',d:'Sep 2026'},
 {g:'course',c:'#2fd184',t:'Build a Certification Study Guide: ACE Exam Prep',o:'Coursera',d:'Sep 2026'}
];
$('#feat').innerHTML=certs.filter(x=>x.g==='featured').map(x=>`<article class="holo glass tiltme" style="--c:${x.c}"><span class="seal" aria-hidden="true"></span><em>${esc(x.d)}</em><b>${esc(x.t)}</b><small>${esc(x.o)}</small>${x.m?`<div class="mods">${x.m.map(y=>`<span>${esc(y)}</span>`).join('')}</div>`:''}</article>`).join('');
$('#courses').innerHTML=certs.filter(x=>x.g==='course').map(x=>`<li class="glass" style="--c:${x.c}"><em>${esc(x.d)}</em><b>${esc(x.t)}</b><small>${esc(x.o)}</small></li>`).join('');
if(fine){$$('.holo').forEach(h=>h.addEventListener('pointermove',e=>{const r=h.getBoundingClientRect();h.style.setProperty('--sx',(100-(e.clientX-r.left)/r.width*100).toFixed(1)+'%')}))}

/* ---------- rotating role line ---------- */
{const roles=['Finance, Tax & Compliance','AI/ML Engineer in training','Business Intelligence & Data Analytics','Software builder'];
 const el=$('#roleTxt');let k=0;
 if(!reduce)setInterval(()=>{k=(k+1)%roles.length;if(G){G.to(el,{rotateX:90,opacity:0,duration:.35,ease:'power2.in',onComplete:()=>{el.textContent=roles[k];G.fromTo(el,{rotateX:-90,opacity:0},{rotateX:0,opacity:1,duration:.5,ease:'back.out(1.8)'})}})}else el.textContent=roles[k]},2800);}

/* ---------- 3D swipe carousel for phones and short screens ---------- */
const CF='(max-width:900px),(max-height:599px)';
function coverflow(sc,onPick){
 const items=[...sc.children],mq=matchMedia(CF);
 const nav=document.createElement('div');nav.className='cfnav';
 nav.innerHTML=`<button type="button" aria-label="Previous"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><span class="dots">${items.map(()=>'<i></i>').join('')}</span><button type="button" aria-label="Next"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>`;
 sc.after(nav);
 const dots=[...nav.querySelectorAll('i')];let cur=0,raf=0;
 const go=i=>{i=Math.max(0,Math.min(items.length-1,i));const it=items[i];sc.scrollTo({left:it.offsetLeft-(sc.clientWidth-it.offsetWidth)/2,behavior:reduce?'auto':'smooth'})};
 const upd=()=>{raf=0;if(!mq.matches){items.forEach(it=>{it.style.transform='';it.style.opacity=''});return}
  const c=sc.scrollLeft+sc.clientWidth/2;let best=0,bd=1e9;
  items.forEach((it,i)=>{const m=it.offsetLeft+it.offsetWidth/2,d=(m-c)/it.offsetWidth,cl=Math.max(-1.6,Math.min(1.6,d));
   if(Math.abs(d)<bd){bd=Math.abs(d);best=i}
   it.style.transform=reduce?'':`perspective(1000px) translateZ(${(-Math.abs(cl)*90).toFixed(0)}px) rotateY(${(-cl*34).toFixed(1)}deg)`;
   it.style.opacity=(1-Math.min(1,Math.abs(cl))*.45).toFixed(2)});
  if(best!==cur){cur=best;onPick&&onPick(cur)}dots.forEach((d,i)=>d.classList.toggle('on',i===cur))};
 const req=()=>{if(!raf)raf=requestAnimationFrame(upd)};
 sc.addEventListener('scroll',req,{passive:true});addEventListener('resize',req);mq.addEventListener('change',req);
 const [pv,nx]=nav.querySelectorAll('button');pv.addEventListener('click',()=>go(cur-1));nx.addEventListener('click',()=>go(cur+1));
 sc.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();go(cur-1)}if(e.key==='ArrowRight'){e.preventDefault();go(cur+1)}});
 sc.tabIndex=0;upd();return{go,active:()=>mq.matches};
}

/* ---------- expertise cube ---------- */
const cubeState={i:0,set:null};
const svcCF=coverflow($('#track'));
{const tabs=$$('#extabs button');
 const sel=i=>{cubeState.i=i;tabs.forEach((t,j)=>t.setAttribute('aria-selected',i===j))};
 cubeState.sel=sel;
 const cf=coverflow($('#cube'),i=>sel(i));
 cubeState.go=i=>{if(cf.active())cf.go(i);else $('#face'+i).scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})};
 tabs.forEach((t,i)=>t.addEventListener('click',()=>{sel(i);if(cubeState.set)cubeState.set(i);else if(cubeState.go)cubeState.go(i);else $('#face'+i).scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})}));
}

/* ---------- section dots ---------- */
{const secs=$$('section[data-name]'),dots=$('#dots');
 dots.innerHTML=secs.map(s=>`<a href="#${s.id}" aria-label="${esc(s.dataset.name)}"><span>${esc(s.dataset.name)}</span></a>`).join('');
 const ds=[...dots.children];
 const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){const i=secs.indexOf(e.target);ds.forEach((d,j)=>d.classList.toggle('on',i===j))}})},{rootMargin:'-45% 0px -50% 0px'});
 secs.forEach(s=>io.observe(s));}

/* ---------- cursor spotlight on glass ---------- */
if(fine){addEventListener('pointermove',e=>{const el=e.target.closest&&e.target.closest('.glass');if(!el)return;const r=el.getBoundingClientRect();el.style.setProperty('--x',(e.clientX-r.left)+'px');el.style.setProperty('--y',(e.clientY-r.top)+'px')},{passive:true})}

/* ---------- skills sphere (pure JS 3D) ---------- */
{
 const el=$('#sphere'),items=[...el.children],n=items.length;
 const pts=items.map((_,i)=>{const y=1-(i/(n-1))*2,r=Math.sqrt(1-y*y),t=Math.PI*(3-Math.sqrt(5))*i;return[Math.cos(t)*r,y,Math.sin(t)*r]});
 let ax=.002,ay=.004,vis=false,R=200;
 const fit=()=>{R=el.clientWidth*.4};const sro=new ResizeObserver(fit);sro.observe(el);fit();
 const sio=new IntersectionObserver(e=>{vis=e[0].isIntersecting});sio.observe(el);
 el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();ay=((e.clientX-r.left)/r.width-.5)*.03;ax=-((e.clientY-r.top)/r.height-.5)*.03});
 el.addEventListener('pointerleave',()=>{ax=.002;ay=.004});
 const draw=()=>{
  if(!reduce){const cx=Math.cos(ax),sx=Math.sin(ax),cy=Math.cos(ay),sy=Math.sin(ay);
   for(const p of pts){const[x,y,z]=p;const y1=y*cx-z*sx,z1=y*sx+z*cx;const x2=x*cy+z1*sy,z2=-x*sy+z1*cy;p[0]=x2;p[1]=y1;p[2]=z2}}
  items.forEach((it,i)=>{const[x,y,z]=pts[i],s=(z+2)/3;it.style.transform=`translate(-50%,-50%) translate3d(${(x*R).toFixed(1)}px,${(y*R).toFixed(1)}px,0) scale(${s.toFixed(3)})`;it.style.opacity=(.25+.75*(z+1)/2).toFixed(2);it.style.zIndex=Math.round(z*100)+100;it.style.fontSize=(14+6*s)+'px'});
 };
 const loop=()=>{if(vis||reduce)draw();if(!reduce)requestAnimationFrame(loop)};
 draw();loop();
}

/* ---------- client ring placement ---------- */
{const cards=[...$('#ring3d').children],N=cards.length;
 const stage=$('#ring3d').parentElement;
 const place=()=>{const w=$('#ring3d').offsetWidth,r=Math.max(N*(w+18)/(2*Math.PI),240);stage.style.perspective=Math.round(r*4)+'px';cards.forEach((c,i)=>{c.style.transform=`rotateY(${(i*360/N).toFixed(2)}deg) translateZ(${r.toFixed(0)}px)`})};
 place();addEventListener('resize',place);}
/* ---------- Download CV ---------- */
{const b=$('#cvBtn');let dl=null;
 window.claude?.use?.('downloads').then(d=>{dl=d}).catch(()=>{});
 b.addEventListener('click',async e=>{if(!dl)return;e.preventDefault();try{const r=await fetch(b.getAttribute('href'));const blob=await r.blob();await dl.save({filename:b.getAttribute('href').split('/').pop(),data:blob})}catch(err){location.href=b.getAttribute('href')}});}
/* ---------- mobile menu ---------- */
{const nav=$('#mainNav'),btn=$('#menuBtn');
 const set=o=>{nav.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.setAttribute('aria-label',o?'Close menu':'Open menu')};
 btn.addEventListener('click',()=>set(!nav.classList.contains('open')));
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>set(false)));
 addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});}
/* ---------- theme toggle ---------- */
$('#mode').addEventListener('click',()=>{const d=document.documentElement,m=d.dataset.mode==='light'?'dark':'light';d.dataset.mode=m;try{localStorage.setItem('mode',m)}catch(e){}dispatchEvent(new Event('modechange'))});
/* ---------- header, progress, anchors ---------- */
const hdr=$('#hdr'),hero=$('#heroWrap');
const onScroll=()=>{hdr.classList.toggle('solid',hero.getBoundingClientRect().bottom<70||scrollY>40);const h=document.documentElement;$('#prog').style.transform=`scaleX(${(h.scrollTop/(h.scrollHeight-innerHeight||1)).toFixed(4)})`};
addEventListener('scroll',onScroll,{passive:true});onScroll();

let lenis=null;
if(anim&&window.Lenis){try{lenis=new Lenis({lerp:.09,smoothWheel:true});lenis.on('scroll',ST.update);G.ticker.add(t=>lenis.raf(t*1000));G.ticker.lagSmoothing(0)}catch(e){lenis=null}}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');const t=id==='#top'?document.body:$(id);if(!t)return;e.preventDefault();if(lenis)lenis.scrollTo(id==='#top'?0:t,{offset:-60});else t.scrollIntoView({behavior:reduce?'auto':'smooth'})}));

if(fine&&G&&!reduce){
 const cur=$('#cur'),ring=$('#ring');
 const qx=G.quickTo(cur,'x',{duration:.1}),qy=G.quickTo(cur,'y',{duration:.1}),rx=G.quickTo(ring,'x',{duration:.45,ease:'power3'}),ry=G.quickTo(ring,'y',{duration:.45,ease:'power3'});
 addEventListener('pointermove',e=>{qx(e.clientX);qy(e.clientY);rx(e.clientX);ry(e.clientY)});
 $$('a,button,.card,.pcard,.web').forEach(el=>{el.addEventListener('pointerenter',()=>ring.classList.add('big'));el.addEventListener('pointerleave',()=>ring.classList.remove('big'))});
 $$('.mag').forEach(el=>{const mx=G.quickTo(el,'x',{duration:.4,ease:'power3'}),my=G.quickTo(el,'y',{duration:.4,ease:'power3'});
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();mx((e.clientX-r.left-r.width/2)*.3);my((e.clientY-r.top-r.height/2)*.3)});
  el.addEventListener('pointerleave',()=>{mx(0);my(0)})});
}
if(fine&&!reduce&&window.VanillaTilt){VanillaTilt.init($$('.tiltme,.stat'),{max:10,speed:600,glare:true,'max-glare':.16,perspective:1000,scale:1.02})}

/* ---------- split helper ---------- */
const split=(el,type)=>{
 if(window.SplitText){try{const s=new SplitText(el,{type:type==='chars'?'words,chars':'words'});return type==='chars'?s.chars:s.words}catch(e){}}
 const ws=el.textContent.trim().split(/\s+/);
 el.innerHTML=ws.map(w=>type==='chars'?`<span class="w">${[...w].map(c=>`<span class="c">${esc(c)}</span>`).join('')}</span>`:`<span class="w">${esc(w)}</span>`).join(' ');
 return [...el.querySelectorAll(type==='chars'?'.c':'.w')];
};

/* ---------- preloader + intro ---------- */
const pre=$('#pre');
const intro=()=>{
 if(!anim){pre.style.display='none';return}
 if(window.SplitText)G.registerPlugin(SplitText);
 const chars=$$('#h1 .split').flatMap(s=>split(s,'chars'));
 const tl=G.timeline();
 tl.to(pre,{yPercent:-100,duration:.9,ease:'expo.inOut'})
   .set(pre,{display:'none'})
   .from(chars,{yPercent:120,rotateX:-90,opacity:0,duration:1,ease:'back.out(1.7)',stagger:.035},'-=.35')
   .from('.hfade',{y:30,opacity:0,duration:.8,stagger:.1,ease:'power3.out'},'-=.7');
};
if(anim){
 const o={v:0};let done=false,loaded=document.readyState==='complete',gl=false;
 const finish=()=>{if(done)return;done=true;G.to(o,{v:100,duration:.4,onUpdate:()=>{$('#preN').textContent=Math.round(o.v)},onComplete:intro})};
 const check=()=>{if(loaded&&gl)setTimeout(finish,200)};
 G.to(o,{v:80,duration:1.4,ease:'power2.out',onUpdate:()=>{$('#preN').textContent=Math.round(o.v)}});
 addEventListener('load',()=>{loaded=true;check()});
 addEventListener('gl-ready',()=>{gl=true;check()});
 if(window.__glReady)gl=true;
 check();
 setTimeout(finish,3600);
}else{intro()}
setTimeout(()=>{pre.style.display='none'},6500);

/* ---------- scroll animations ---------- */
if(anim){
 G.registerPlugin(ST);if(window.SplitText)G.registerPlugin(SplitText);
 const m1=G.to('#mq1',{xPercent:-50,duration:30,ease:'none',repeat:-1});
 const m2=G.fromTo('#mq2',{xPercent:-50},{xPercent:0,duration:30,ease:'none',repeat:-1});
 ST.create({trigger:'.mq',start:'top bottom',end:'bottom top',onUpdate:s=>{const v=G.utils.clamp(-6,6,s.getVelocity()/300);G.to([m1,m2],{timeScale:1+Math.abs(v),duration:.3,overwrite:true});G.to('.mrow',{skewX:-v*1.5,duration:.3,overwrite:'auto'})}});

 $$('.split-w').forEach(h=>{const w=split(h,'words');G.from(w,{yPercent:100,rotateX:-70,z:-120,opacity:0,stagger:.06,duration:1,ease:'power4.out',transformPerspective:800,scrollTrigger:{trigger:h,start:'top 85%'}})});
 $$('.kick').forEach(k=>G.from(k,{x:-30,opacity:0,duration:.7,scrollTrigger:{trigger:k,start:'top 90%'}}));

 G.from('.stat',{rotateX:-80,y:60,opacity:0,transformOrigin:'50% 100%',stagger:.12,duration:1.1,ease:'power4.out',scrollTrigger:{trigger:'.stats',start:'top 80%'}});
 $$('.stat strong').forEach(s=>{const n=+s.dataset.n,suf=s.dataset.s||'',o={v:0};G.to(o,{v:n,duration:1.6,ease:'power2.out',scrollTrigger:{trigger:s,start:'top 85%'},onUpdate:()=>{s.textContent=Math.round(o.v)+suf}})});

 const sw=split($('#statement'),'words');
 sw.slice(-3).forEach(w=>{w.style.color='var(--amber)'});
 G.fromTo(sw,{opacity:.14},{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:'#statement',start:'top 80%',end:'bottom 45%',scrub:true}});
 G.from('.about3 .up',{y:80,rotateX:-25,opacity:0,stagger:.15,duration:1,ease:'power3.out',transformPerspective:900,scrollTrigger:{trigger:'.about3',start:'top 85%'}});

 const mm=G.matchMedia();
 mm.add('(min-width:901px) and (min-height:600px)',()=>{
  // expertise: a 4-sided 3D prism that turns one face per scroll step
  const ex=$('#expertise'),cube=$('#cube'),faces=$$('.face');
  ex.classList.add('cube-on');
  const setHalf=()=>{const h=cube.offsetWidth/2;G.set(cube,{z:-h});faces.forEach((f,i)=>{f.style.transform=`rotateY(${i*90}deg) translateZ(${h.toFixed(1)}px)`})};
  setHalf();addEventListener('resize',setHalf);
  const ct=G.to(cube,{rotationY:-270,ease:'none',scrollTrigger:{trigger:ex,start:'center center',end:'+=2200',pin:true,scrub:.8,snap:{snapTo:1/3,duration:{min:.2,max:.6},ease:'power2.inOut'},onUpdate:s=>cubeState.sel(Math.round(s.progress*3))}});
  cubeState.set=i=>{const st=ct.scrollTrigger,y=st.start+(st.end-st.start)*i/3;if(lenis)lenis.scrollTo(y);else scrollTo({top:y,behavior:'smooth'})};
  document.body.classList.add('h-on');
  const tr=$('#track');
  const dist=()=>Math.max(0,tr.scrollWidth-$('#services .wrap').clientWidth+40);
  const tw=G.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'#services',start:'top top',end:()=>'+='+dist(),pin:true,scrub:1,invalidateOnRefresh:true}});
  $$('.card').forEach(c=>G.from(c,{rotateY:-40,z:-260,opacity:.15,ease:'none',transformPerspective:1000,scrollTrigger:{trigger:c,containerAnimation:tw,start:'left 100%',end:'left 55%',scrub:true}}));
  return()=>{document.body.classList.remove('h-on');ex.classList.remove('cube-on');removeEventListener('resize',setHalf);cubeState.set=null;G.set(cube,{clearProps:'transform'});faces.forEach(f=>{f.style.transform=''})};
 });
 mm.add('(min-width:1181px)',()=>{G.fromTo('#railFill',{scaleX:0},{scaleX:1,ease:'none',scrollTrigger:{trigger:'#rail3',start:'top 75%',end:'bottom 45%',scrub:true}})});
 mm.add('(max-width:1180px)',()=>{G.fromTo('#railFill',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:'#rail3',start:'top 70%',end:'bottom 60%',scrub:true}})});
 G.from('.st .box',{y:60,rotateX:-35,opacity:0,stagger:.12,duration:.9,ease:'power3.out',transformPerspective:900,scrollTrigger:{trigger:'#rail3',start:'top 80%'}});
 G.from('.why',{y:40,opacity:0,duration:.9,scrollTrigger:{trigger:'.why',start:'top 88%'}});
 G.from('.holo',{rotateY:-50,z:-200,opacity:0,stagger:.15,duration:1.1,ease:'power3.out',transformPerspective:1000,scrollTrigger:{trigger:'.feat',start:'top 85%'}});
 G.from('.courses li',{y:50,opacity:0,stagger:.07,duration:.8,ease:'power3.out',scrollTrigger:{trigger:'.courses',start:'top 88%'}});
 mm.add(CF,()=>{G.from('#cube',{x:120,rotateY:-25,opacity:0,duration:1.1,ease:'power3.out',transformPerspective:1000,scrollTrigger:{trigger:'#cube',start:'top 90%'}});G.from('#track',{x:120,rotateY:-25,opacity:0,duration:1.1,ease:'power3.out',transformPerspective:1000,scrollTrigger:{trigger:'#track',start:'top 90%'}})});

 G.fromTo('#xpFill',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:'#xpLine',start:'top 70%',end:'bottom 70%',scrub:true}});
 $$('.stop').forEach(s=>G.from(s,{x:60,rotateY:-30,opacity:0,duration:.9,ease:'power3.out',transformPerspective:900,scrollTrigger:{trigger:s,start:'top 85%'}}));

 const ringEl=$('#ring3d');
 G.set(ringEl,{rotateX:-8});
 const spin=G.to(ringEl,{rotateY:'-=360',duration:120,ease:'none',repeat:-1});
 ST.create({trigger:'#clients',start:'top bottom',end:'bottom top',onUpdate:s=>{G.to(spin,{timeScale:1+Math.min(Math.abs(s.getVelocity())/800,.8),duration:.6,overwrite:true})}});

 const pc=$$('.pcard');
 pc.forEach((c,i)=>{if(i<pc.length-1)G.to(c,{scale:.92,filter:'brightness(.55)',ease:'none',scrollTrigger:{trigger:pc[i+1],start:'top 85%',end:'top 140px',scrub:true}})});
 $$('.part').forEach(p=>{const d=p.querySelectorAll('.dr');d.forEach(x=>{const L=x.getTotalLength();G.set(x,{strokeDasharray:L,strokeDashoffset:L})});G.to(d,{strokeDashoffset:0,duration:1.4,stagger:.12,ease:'power2.inOut',scrollTrigger:{trigger:p,start:'top 80%'}})});

 G.from('.web',{y:80,rotateX:-30,opacity:0,stagger:.08,duration:1,ease:'power3.out',transformPerspective:900,scrollTrigger:{trigger:'.webs',start:'top 85%'}});
 G.from('.groups>div',{x:60,opacity:0,stagger:.12,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.groups',start:'top 85%'}});
 G.from('.creds li',{rotateY:70,opacity:0,transformOrigin:'0 50%',stagger:.1,duration:1,ease:'power3.out',scrollTrigger:{trigger:'.creds',start:'top 85%'}});
 G.from('.emps li',{y:50,opacity:0,stagger:.1,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.emps',start:'top 85%'}});
 G.from('.clist li',{x:60,opacity:0,stagger:.1,duration:.8,scrollTrigger:{trigger:'.clist',start:'top 85%'}});
 addEventListener('load',()=>ST.refresh());
}
}
