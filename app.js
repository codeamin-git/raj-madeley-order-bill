/* Raj Madeley – Order Bill · app logic (menu data, search, order flow, bill) */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const money=p=>"£"+(p/100).toFixed(2);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* ---------- MENU ---------- */
const PR=[["ch","Chicken",575,795],["l","Lamb",600,850],["ct","Chicken Tikka",595,895],["tc","Tandoori Chicken",595,895],["lt","Lamb Tikka",620,950],["pr","Prawn",595,895],["kgpr","King Prawn",795,1395],["v","Vegetable",545,745],["pn","Paneer",595,895],["mx","Mixed",695,950]];
const FV=[["ac","Achari"],["bt","Balti"],["cw","Chanawala"],["g","Garlic"],["jf","Jalfrezi"],["kr","Karai"],["ml","Malayan"],["mt","Methi"],["pn","Paneer"],["ps","Pasanda"],["pt","Pathia"],["pp","Pilli Pilli"],["sg","Saagwala"]];
const CL=[["bh","Bhuna"],["cr","Curry"],["dn","Dhansak"],["dup","Dupiaza"],["ku","Kurma"],["md","Madras"],["rj","Rogan Josh"],["vd","Vindaloo"]];
const M=[],used=new Set();
const uq=c=>{let b=c,n=2;while(used.has(c))c=b+n++;used.add(c);return c};
const ini=n=>(n.replace(/\(.*?\)/g,"").match(/[A-Za-z]+/g)||[]).map(w=>w[0]).join("").toLowerCase();
const add=(n,g,p,c)=>{const it={c:uq(c||ini(n)),n,g,p};M.push(it);return it};
const sz=(n,g,a,b,c,l=["Small","Large"])=>{const s=add(`${n} (${l[0]})`,g,a,c);add(`${n} (${l[1]})`,g,b,s.c+"l")};
const list=(g,arr,pf="")=>arr.forEach(([n,p,c])=>add(n,g,p,c||(pf+ini(n))));
sz("Chicken Tikka Masala","Masala Dishes",595,895,"ctm");
sz("Tandoori Chicken Masala","Masala Dishes",595,895,"tcm");
sz("Lamb Tikka Masala","Masala Dishes",620,950,"ltm");
sz("Tandoori King Prawn Masala","Masala Dishes",795,1395,"tkgpr");
sz("Paneer Masala","Masala Dishes",595,895,"pnm");
sz("Vegetable Masala","Masala Dishes",545,745,"vm");
[["Our Favourites",FV],["Timeless Classics",CL]].forEach(([g,d])=>d.forEach(([dc,dn])=>PR.forEach(([pc,pn,a,b])=>{if(!(pn=="Paneer"&&dn=="Paneer"))sz(`${pn} ${dn}`,g,a,b,pc+dc)})));
[["sal","Salmon",1095],["pg","Pangash",795]].forEach(([fc,fn,p])=>[...FV,...CL,["m","Masala"]].forEach(([dc,dn])=>add(`${fn} ${dn}`,"Fish Dishes",p,fc+dc)));
list("Drinks",[["Coke (Can)",130,"ck"],["Diet Coke (Can)",130,"dc"],["Fanta Orange (Can)",130,"fa"],["Rio (Can)",130,"ri"],["Rubicon Mango (Can)",130,"ru"],["Sprite (Can)",130,"sp"],["Coke (1.5L Bottle)",295,"ckb"],["Fanta Orange (1.5L Bottle)",295,"fab"],["Sprite (1.5L Bottle)",295,"spb"]]);
list("Sundries",[["Extra Meat (chicken, lamb or prawn)",200,"xm"],["Extra Veg",100,"xv"],["Extra Naan Combination",100,"xn"]]);
[["Plain Naan",300,400,"pln"],["Garlic Naan",350,550,"gn"],["Keema Naan",350,550,"kn"],["Cheese Naan",350,550,"chn"],["Kulcha Naan (vegetable)",350,550,"kun"],["Peshwari Naan",350,550,"pn"],["Chilli Naan",350,550,"chln"],["Coriander Naan",350,550,"corn"]].forEach(([n,a,b,c])=>sz(n,"Sundries",a,b,c,["Regular","Large"]));
[["Chips",295,495,"chp"],["Cheesy Chips",395,595,"czch"],["Spicy Chips",345,545,"spch"],["Masala Chips",395,595,"msch"]].forEach(([n,a,b,c])=>sz(n,"Sundries",a,b,c,["Regular","Large"]));
list("Sundries",[["Plain Paratha",295,"plnprt"],["Stuffed Paratha (vegetable)",350,"stfprt"],["Plain Popadom",100,"pop"],["Spicy Popadom",100,"spop"],["Raita (onion or cucumber)",195,"rait"],["Puri",150,"pur"],["Chapatti",150,"cpt"],["Roti",295,"rot"],["Chutney (onion, mint, mango, lime pickle)",75,"chu"],["Raj Signature Spicy Dip",120,"dip"]]);
list("Tortilla Wraps",[["Chicken Tikka Wrap",575,"ctw"],["Lamb Tikka Wrap",595,"ltw"],["Cheesy Chips Wrap",350,"czchw"],["Mix Tikka Wrap",595,"mxtw"],["Seekh Kebab Wrap",575,"skw"],["SFC Strips Wrap",575,"sfcw"]],"w");
["Chicken Tikka","Lamb Tikka","Mix Tikka","Seekh Kebab","SFC Strips"].forEach(n=>sz(n+" Loaded Fries","Loaded Fries",495,695,"lf"+ini(n),["Regular","Large"]));
list("English Dishes",[["Plain Omelette",695],["Chicken Omelette",895],["Prawn Omelette",895],["Mushroom Omelette",745],["Scampi",895],["Chicken Nuggets",895],["SFC Strips (English)",895],["Masala Fish",895]],"e");
list("Starters",[["Onion Bhaji (3 pc)",395,"ob"],["Veg Samosa (2 pc)",395,"vgsom"],["Meat Samosa (2 pc)",395,"mtsom"],["Chicken Tikka",420,"cts"],["Lamb Tikka",450,"lts"],["Paneer Tikka",495,"pns"],["Mix Kebab",575,"mskb"],["Tandoori Chicken (on the bone)",420,"tchs"],["Lamb Chops",695,"lbchop"],["Seekh Kebab",395,"skkb"],["Shami Kebab",395,"shmkb"],["Reshmi Kebab",575,"rkb"],["Garlic Mushrooms",395,"gm"],["Chicken Chaat Puri",395,"chtp"],["Aloo Chaat Puri",395,"achtp"],["Prawn Puri",450,"prpur"],["King Prawn Puri",680,"kgprpur"],["King Prawn Butterfly",500,"kgprbtfy"],["Prawn Cocktail",400,"prcock"]],"s");
["Chicken","Aloo","Veg"].forEach(n=>sz(n+" Pakora","Starters",495,895,"s"+ini(n+" Pakora")));
list("Tandoori Specials",[["Tandoori Chicken (half, on the bone)",895,"tchm"],["Chicken Tikka (Main)",895,"ctmn"],["Lamb Tikka (Main)",950,"ltmn"],["Lamb Chops (Main)",1295,"lchpmn"],["Paneer Tikka (Main)",995,"pntmn"],["Chicken Shashlik",1095,"chsslk"],["Tandoori Mixed Grill",1150,"tmxgl"],["Tandoori King Prawn",1395,"tkgpr"],["Tandoori Salmon",1195,"tsal"]]);
list("Chef Specials",[["Murgh Makhani",895,"btch"],["Gosht Makhani",950,"btlb"],["Paneer Makhani",895,"btpn"],["Tandoori Murghi Masala",950,"tmm"],["Chicken Jal Nur Puri",895,"chjnp"],["Chicken Tikka Pistachio Kurma",895,"ctpist"],["Special Bhuna Masala",1095,"spbh"],["Special King Prawn",1395,"spkgpr"],["King Prawn Jhol Puri",1395,"kgprjp"],["King Prawn Tikka Masala",1395,"kgprtm"],["Special Karahi",1095,"spkr"],["Special Garlic Chilli Masala",1095,"spgc"],["Special Malayan",1095,"spml"],["Special Jalfrezi",1095,"spjf"],["Special Saagwala",1095,"spsg"],["Special Pasanda",1095,"spps"],["Special Pilli Pilli",1095,"sppp"]]);
list("Biryani",[["Special Biryani",1095,"spbr"],["Chicken Biryani",950,"chbr"],["Lamb Biryani",995,"lbbr"],["Vegetable Biryani",795,"vgbr"],["Prawn Biryani",1025,"prbr"],["King Prawn Biryani",1495,"kgprbr"],["Chicken Tikka Biryani",1025,"ctbr"],["Lamb Tikka Biryani",1075,"ltbr"],["Paneer Biryani",895,"pnbr"]]);
[["Pilau Rice",300,475,"pr"],["Boiled Rice",300,475,"br"],["Fried Rice",350,495,"fr"],["Mushroom Pilau Rice",350,495,"mpr"],["Egg Pilau Rice",350,495,"epr"],["Egg Fried Rice",350,495,"efr"],["Garlic Rice",350,495,"gr"],["Vegetable Pilau Rice",350,495,"vpr"],["Keema Rice",350,495,"kpr"],["Peas Pilau Rice",350,495,"ppr"],["Peshwari Rice",350,495,"peshr"],["Special Pilau Rice",375,550,"sppr"]].forEach(([n,a,b,c])=>sz(n,"Rice Dishes",a,b,c));
list("Side Dishes",[["Mix Vegetable Curry Sauce",295,"vs"],["Mix Vegetable Bhaji",450,"vgbg"],["Saag Bhaji",450,"sgbg"],["Bindhi Bhaji",450,"bbg"],["Saag Aloo",450,"sgal"],["Aloo Gobi",450,"algb"],["Mushroom Bhaji",450,"mushbg"],["Chana Bhaji",450,"chbg"],["Tarkar Daal",450,"tdaal"],["Bombay Aloo",450,"bpot"],["Saag Paneer",450,"sgpn"],["Onion Rings",395,"onr"]]);
list("Sauces",[["Madras Sauce",295,"mdsc"],["Plain Curry Sauce",295,"plcrsc"]]);sz("Alternative Sauce","Sauces",420,495);
const CATS=["Masala Dishes","Our Favourites","Timeless Classics","Fish Dishes","Starters","Tandoori Specials","Chef Specials","Biryani","Rice Dishes","Side Dishes","Sauces","Sundries","Tortilla Wraps","Loaded Fries","English Dishes","Drinks"];
const COL={"Masala Dishes":"#d9480f","Our Favourites":"#c2255c","Timeless Classics":"#7048e8","Fish Dishes":"#0c8599","Starters":"#e67700","Tandoori Specials":"#e03131","Chef Specials":"#9c36b5","Biryani":"#f08c00","Rice Dishes":"#2f9e44","Side Dishes":"#5c940d","Sauces":"#a61e4d","Sundries":"#1971c2","Tortilla Wraps":"#d6336c","Loaded Fries":"#e8590c","English Dishes":"#3b5bdb","Drinks":"#1098ad","Custom":"#495057"};
/* ----------- SEARCH ----------- */
function parse(t){t=t.trim().toLowerCase();let m=t.match(/^(.*\S)\s*[x×]\s*(\d+)$/);if(m)return[Math.max(1,+m[2]),m[1]];m=t.match(/^(\d+)\s*[x×]?\s*(.+)$/);if(m)return[Math.max(1,+m[1]),m[2]];return[1,t]}
function find(q){q=q.trim().toLowerCase();if(!q)return[];const qc=q.replace(/\s/g,""),ex=M.filter(i=>i.c===qc),px=M.filter(i=>i.c!==qc&&i.c.startsWith(qc)),s=new Set([...ex,...px]),w=q.split(/\s+/);return[...ex,...px,...M.filter(i=>!s.has(i)&&w.every(x=>(i.n+" "+i.g).toLowerCase().includes(x)))]}
/* ---------- STATE ---------- */
let order=[],res=[],act=0,cat="",qty=1,step=0,chipsOpen=false;
const sub=()=>order.reduce((a,o)=>a+o.i.p*o.q,0);
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove("on"),1400)}
function sync(){const typing=$("#q").value.trim()!=="";if(!typing)chipsOpen=false;
 $("#catBtn").hidden=!typing;$("#chips").hidden=typing&&!chipsOpen;
 $("#catBtn").textContent="☰ Categories"+(cat?": "+cat:"")+(chipsOpen?" ▴":" ▾");$("#catBtn").setAttribute("aria-expanded",chipsOpen)}
function upd(){sync();const[n,t]=parse($("#q").value);qty=n;res=t?find(t).filter(i=>!cat||i.g===cat):cat?M.filter(i=>i.g===cat):[];act=0;drawRes();$("#res").scrollTop=0}
function drawRes(){const R=$("#res");if(!res.length){R.innerHTML=`<p class="hint">${$("#q").value.trim()?"No match – try another code or word.":"Type a code above or pick a section."}</p>`;return}
 R.innerHTML=res.slice(0,80).map((i,k)=>`<div class="row${k===act?" act":""}" data-k="${k}" style="--c:${COL[i.g]||"#495057"}"><b class="cd">${esc(i.c)}</b><span class="nm">${esc(i.n)}<small>${esc(i.g)}</small></span><span class="pr">${money(i.p)}</span><button class="add" tabindex="-1" aria-label="Add ${esc(i.n)}">+</button></div>`).join("");
 const a=R.querySelector(".act");if(a&&a.offsetTop>R.scrollTop+R.clientHeight-50||a&&a.offsetTop<R.scrollTop)R.scrollTop=a.offsetTop-60}
function addItem(i,q=1){const o=order.find(o=>o.i.c===i.c&&o.i.n===i.n&&o.i.p===i.p);o?o.q+=q:order.push({i,q});drawOrd();toast(`Added ${q} × ${i.n}`)}
function drawOrd(){const n=order.reduce((a,o)=>a+o.q,0);
 $("#ord").innerHTML=order.length?order.map((o,k)=>`<div class="ol"><span class="nm">${esc(o.i.n)}<small>${money(o.i.p)} each</small></span><span class="stp"><button data-a="-" data-k="${k}" aria-label="Less">−</button><b>${o.q}</b><button data-a="+" data-k="${k}" aria-label="More">+</button></span><span class="lt">${money(o.i.p*o.q)}</span></div>`).join(""):'<p class="hint">No items yet – add some from the list.</p>';
 $("#sub").textContent=$("#barT").textContent=money(sub());$("#cnt").textContent=n?`(${n})`:"";$("#barN").textContent=n+(n==1?" item":" items")}
$("#chips").innerHTML=CATS.map(c=>`<button class="chip" data-c="${c}" style="--c:${COL[c]}">${c}</button>`).join("");
$("#chips").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;cat=cat===b.dataset.c?"":b.dataset.c;$$(".chip").forEach(c=>c.classList.toggle("on",c.dataset.c===cat));chipsOpen=false;upd()};
$("#q").oninput=upd;
$("#catBtn").onclick=()=>{chipsOpen=!chipsOpen;sync()};
/* clicking the search bar un-selects any section button */
["focus","click"].forEach(ev=>$("#q").addEventListener(ev,()=>{if(!cat)return;cat="";$$(".chip").forEach(c=>c.classList.remove("on"));upd()}));
$("#q").onkeydown=e=>{if(e.key==="ArrowDown"){e.preventDefault();act=Math.min(act+1,Math.min(res.length,80)-1);drawRes()}else if(e.key==="ArrowUp"){e.preventDefault();act=Math.max(act-1,0);drawRes()}else if(e.key==="Enter"&&res[act]){e.preventDefault();addItem(res[act],qty);$("#q").value="";upd()}};
$("#res").onclick=e=>{const r=e.target.closest(".row");if(!r)return;addItem(res[+r.dataset.k],qty);if($("#q").value){$("#q").value="";upd()}};
$("#ord").onclick=e=>{const b=e.target.closest("button");if(!b)return;const k=+b.dataset.k;order[k].q+=b.dataset.a==="+"?1:-1;if(order[k].q<=0)order.splice(k,1);drawOrd()};
function twoTap(btn,fn,label){btn.onclick=()=>{if(btn.dataset.sure){clearTimeout(btn.h);btn.dataset.sure="";btn.textContent=label;fn()}else{btn.dataset.sure="1";btn.textContent="Sure? Tap again";btn.h=setTimeout(()=>{btn.dataset.sure="";btn.textContent=label},3000)}}}
twoTap($("#clr"),()=>{order=[];drawOrd()},"Clear");
$("#cust").onclick=()=>{$("#cf").hidden=!$("#cf").hidden};
$("#ca").onclick=()=>{const n=$("#cn").value.trim();let p;try{p=pm($("#cp").value,"Price")}catch(e){$("#ce").textContent=e.message;return}
 if(!n||p<=0){$("#ce").textContent="Enter a name and a price above £0.00.";return}
 $("#ce").textContent="";addItem({c:"custom",n,g:"Custom",p});$("#cn").value=$("#cp").value="";$("#cf").hidden=true};
/* ---------- STEPS ---------- */
function go(n){step=n;$$(".sec").forEach((s,i)=>s.classList.toggle("on",i===n));$$("#steps span").forEach((s,i)=>s.classList.toggle("on",i===n));scrollTo({top:0,behavior:"smooth"})}
$$("[data-go]").forEach(b=>b.onclick=()=>go(+b.dataset.go));
$("#n1").onclick=()=>{if(!order.length){toast("Add at least one item first");return}go(1)};
const val=n=>document.querySelector(`input[name=${n}]:checked`).value;
function pm(s,l){s=String(s).replace("£","").trim();if(!s)return 0;if(!/^\d+(\.\d{1,2})?$/.test(s))throw Error(`${l} is not a valid amount.`);return Math.round(parseFloat(s)*100)}
$$("input[name=ot]").forEach(r=>r.onchange=()=>{const d=val("ot")==="delivery";$("#colb").hidden=d;$("#delb").hidden=!d});
$$("input[name=ex]").forEach(r=>r.onchange=()=>{$("#exb").hidden=val("ex")!=="yes"});
let plain="";
$("#n2").onclick=()=>{const ot=val("ot"),nm=$("#nm").value.trim(),ad=$("#ad").value.trim(),er=m=>{$("#e2").textContent=m};
 if(ot==="collection"&&!nm)return er("Please enter the customer’s name.");
 if(ot==="delivery"&&!ad)return er("Please enter the delivery address.");
 let dl=0,ex=0;try{if(ot==="delivery")dl=pm($("#dc").value,"Delivery charge");if(val("ex")==="yes")ex=pm($("#ea").value,"Extra amount")}catch(e){return er(e.message)}
 er("");const sv=val("sv")==="yes"?50:0,st=sub(),tot=st+dl+sv+ex,note=val("ex")==="yes"?$("#en").value.trim():"";
 const d=new Date().toLocaleString("en-GB",{dateStyle:"short",timeStyle:"short"});
 const tr=[["Order total (food)",st]];if(ot==="delivery")tr.push(["Delivery charge",dl]);if(sv)tr.push(["Service charge",sv]);if(ex)tr.push(["Extra charge"+(note?" – "+note:""),ex]);
 const who=ot==="collection"?"Name: "+nm:"Address:\n"+ad;
 $("#rc").innerHTML=`<div class="c"><b>RAJ MADELEY</b><br>5 Poolside, Madeley, CW3 9DX<br>01782 752 000</div><hr><div>${esc(d)}<br>Order type: ${ot==="collection"?"Collection":"Delivery"}<br>${esc(who).replace(/\n/g,"<br>")}</div><hr>`+
  order.map(o=>`<div class="rw"><span>${o.q} × ${esc(o.i.n)}${o.q>1?`<br><small>${money(o.i.p)} each</small>`:""}</span><span>${money(o.i.p*o.q)}</span></div>`).join("")+"<hr>"+
  tr.map(r=>`<div class="rw"><span>${esc(r[0])}</span><span>${money(r[1])}</span></div>`).join("")+`<hr><div class="rw tt"><span>TOTAL BILL</span><span>${money(tot)}</span></div>`;
 $("#ot").textContent="Order total (food): "+money(st);$("#tb").textContent=money(tot);
 const W=44,ln=(l,a)=>{const r=money(a);return l.slice(0,W-r.length-1).padEnd(W-r.length)+r};
 plain=["RAJ MADELEY","5 Poolside, Madeley, CW3 9DX","01782 752 000","-".repeat(W),d,"Order type: "+(ot==="collection"?"Collection":"Delivery"),who,"-".repeat(W),...order.map(o=>ln(`${o.q} x ${o.i.n}`,o.i.p*o.q)),"-".repeat(W),...tr.map(r=>ln(r[0],r[1])),"=".repeat(W),ln("TOTAL BILL",tot)].join("\n");
 go(2)};
$("#cp2").onclick=async()=>{try{await navigator.clipboard.writeText(plain)}catch(e){const t=document.createElement("textarea");t.value=plain;document.body.appendChild(t);t.select();try{document.execCommand("copy")}catch(_){}t.remove()}toast("Bill copied")};
twoTap($("#nw"),()=>{order=[];["#nm","#ad","#ea","#en","#q"].forEach(s=>$(s).value="");$("#dc").value="2.00";$$("input[name]").forEach(r=>r.checked=r.defaultChecked);$("#colb").hidden=false;$("#delb").hidden=$("#exb").hidden=true;cat="";$$(".chip").forEach(c=>c.classList.remove("on"));drawOrd();upd();go(0)},"New order");
drawOrd();upd();