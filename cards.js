/* Visual cards. picture|English|Hindi */
const VC_G={Needs:"🙋|Help|मदद;⏸️|Break|आराम;🚽|Toilet|शौचालय;🚰|Water|पानी;🍽️|Food|खाना;😴|Sleep|सोना;🤗|Hug|गले लगना;🏁|Finished|हो गया;➕|More|और;🙅|No|नहीं;👍|Yes|हाँ;🤫|Quiet place|शांत जगह",
Feelings:"😀|Happy|खुश;😢|Sad|दुखी;😠|Angry|गुस्सा;😨|Scared|डर;🥱|Tired|थका हुआ;🤒|Sick|बीमार;🤕|Hurt|दर्द;🙉|Too loud|बहुत शोर",
Routine:"🌅|Wake up|उठना;🪥|Brush teeth|ब्रश करना;🛁|Bath|नहाना;👕|Get dressed|कपड़े पहनना;🧼|Wash hands|हाथ धोना;🥣|Breakfast|नाश्ता;🎒|School|स्कूल;📚|Study|पढ़ाई;🧸|Play|खेलना;📺|TV|टीवी;🧹|Tidy up|सफ़ाई;🛏️|Bed|बिस्तर",
Places:"🏠|Home|घर;🌳|Park|पार्क;🛒|Shop|दुकान;🏥|Doctor|डॉक्टर;🚗|Car|गाड़ी;🚌|Bus|बस",
Safety:"✋|Stop|रुको;🔥|Hot|गरम;⚠️|Danger|ख़तरा;🔀|Change|बदलाव;⏳|Wait|इंतज़ार"};
/* Daily task steps: title, then picture|English|Hindi */
const SQ=[
["🪥 Brushing teeth|दाँत साफ़ करना","🪥|Take the brush|ब्रश लो;🧴|Put paste on it|पेस्ट लगाओ;😁|Brush all teeth|सारे दाँत साफ़ करो;💦|Spit|थूको;🚰|Rinse mouth|कुल्ला करो;🧼|Wash the brush and put it back|ब्रश धोकर रखो"],
["🍽️ Eating a meal|खाना खाना","🧼|Wash hands|हाथ धोओ;🪑|Sit down|बैठो;🥄|Take a small bite|छोटा निवाला लो;😋|Chew and swallow|चबाकर निगलो;🚰|Drink water|पानी पियो;🍽️|Put the plate away|थाली रखो;🧼|Wash hands|हाथ धोओ"],
["🚽 Using the toilet|शौचालय जाना","🚪|Go in and close the door|अंदर जाकर दरवाज़ा बंद करो;👖|Pull clothes down|कपड़े नीचे करो;🚽|Sit or stand at the toilet|टॉयलेट पर बैठो या खड़े हो;💧|Clean with water or paper|पानी या पेपर से साफ़ करो;👖|Pull clothes up|कपड़े ऊपर करो;🌊|Flush|फ़्लश करो;🧼|Wash hands|हाथ धोओ"],
["🧼 Washing hands|हाथ धोना","🚰|Wet hands|हाथ गीले करो;🧴|Take soap|साबुन लो;🤲|Rub all over for 20 seconds|20 सेकंड तक रगड़ो;💦|Rinse|पानी से धोओ;🚱|Close the tap|नल बंद करो;🧻|Dry hands|हाथ पोंछो"],
["🛁 Bathing|नहाना","👕|Take off clothes|कपड़े उतारो;💦|Wet body|शरीर गीला करो;🧼|Use soap|साबुन लगाओ;🚿|Rinse|पानी डालो;🧖|Dry with towel|तौलिये से पोंछो;👚|Wear clean clothes|साफ़ कपड़े पहनो"],
["👕 Getting dressed|कपड़े पहनना","🩲|Underwear|अंडरवियर;👕|Shirt|कमीज़;👖|Pants|पैंट;🧦|Socks|मोज़े;👟|Shoes|जूते"],
["🎒 Getting ready for school|स्कूल की तैयारी","📚|Put books in bag|बैग में किताबें रखो;🥪|Pack tiffin|टिफ़िन रखो;🚰|Pack water bottle|पानी की बोतल रखो;👟|Wear shoes|जूते पहनो;🎒|Take the bag|बैग उठाओ"],
["🛏️ Going to bed|सोने की तैयारी","👚|Wear night clothes|रात के कपड़े पहनो;🚽|Use the toilet|टॉयलेट जाओ;🪥|Brush teeth|दाँत साफ़ करो;📖|Read a story|कहानी पढ़ो;💡|Light off|लाइट बंद करो;😴|Sleep|सो जाओ"]
];
let sqN=0,sqDone=new Set();
let VC={mine:[],sched:[],ft:[],done:[],hi:false},vcMode="show",vcSel=new Set();
try{Object.assign(VC,JSON.parse(localStorage.getItem("lm_vc")||"{}"))}catch(e){}
for(const k of ["mine","sched","ft","done"])if(!Array.isArray(VC[k]))VC[k]=[];
const vcSave=()=>{try{localStorage.setItem("lm_vc",JSON.stringify(VC));return true}catch(e){alert("Could not save on this device.");return false}};
const vcGroups=()=>{const g={};if(VC.mine.length)g["My cards"]=VC.mine;for(const k in VC_G)g[k]=VC_G[k].split(";").map(x=>{const[p,en,hi]=x.split("|");return{id:en,p,en,hi}});return g};
const vcFind=id=>Object.values(vcGroups()).flat().find(c=>c.id===id);
const vcFace=c=>(String(c.img||"").startsWith("data:image/")?'<img alt="" src="'+esc(c.img)+'">':'<span aria-hidden="true">'+c.p+'</span>')+'<b>'+esc((VC.hi&&c.hi)||c.en)+'</b>';
const visPivot=k=>'<nav class="pivot noprint"><a href="#stories"'+(k==="STORIES"?' aria-current="page"':'')+'>Stories</a><a href="#cards"'+(k==="CARDS"?' aria-current="page"':'')+'>Cards</a><a href="#steps"'+(k==="STEPS"?' aria-current="page"':'')+'>Steps</a></nav>';
function sqPage(){sqSync();const t=x=>x.split("|")[VC.hi?1:0],steps=SQ[sqN][1].split(";").map(x=>x.split("|"));
 return visPivot("STEPS")+'<div class="vc-bar noprint"><select class="sqsel" aria-label="Choose a routine">'+SQ.map((q,i)=>'<option value="'+i+'"'+(i===sqN?' selected':'')+'>'+t(q[0])+'</option>').join("")+'</select><button class="rbtn" data-sq="hi">'+(VC.hi?"English":"हिन्दी")+'</button></div>'+sqMine()+'<h2>'+t(SQ[sqN][0])+'</h2><ol class="vc-sched">'+steps.map((c,i)=>'<li class="'+(sqDone.has(i)?'done':'')+'"><div class="vc-card sq"><span aria-hidden="true">'+c[0]+'</span><b>'+(i+1)+'. '+c[VC.hi?2:1]+'</b></div><button class="rbtn noprint" data-sq="t'+i+'">'+(sqDone.has(i)?'✓ Done':'Tick')+'</button></li>').join("")+'</ol><p class="noprint"><button class="rbtn" data-sq="print">Print these steps</button> <button class="rbtn" data-sq="reset">Start again</button></p>'}
document.addEventListener("click",e=>{const b=e.target.closest("[data-sq]");if(!b)return;const a=b.dataset.sq;
 if(a==="print")return window.print();
 if(a==="hi"){VC.hi=!VC.hi;vcSave()}else if(a==="reset")sqDone.clear();else if(a[0]==="t"){const i=+a.slice(1);sqDone.has(i)?sqDone.delete(i):sqDone.add(i)}else{sqN=+a;sqDone.clear()}
 redraw(sqPage())});
function vcPage(){const m=vcMode,btn=(a,t,on)=>'<button class="rbtn'+(on?' on':'')+'"'+(on===undefined?'':' aria-pressed="'+on+'"')+' data-vc="'+a+'">'+t+'</button>';
 const list=(m==="ft"?VC.ft:VC.sched).map(vcFind);
 let board="";
 if(m==="ft")board='<div class="vc-ft">'+[0,1].map(i=>'<div><small>'+["First","Then"][i]+'</small><div class="vc-card">'+(list[i]?vcFace(list[i]):'<span>?</span>')+'</div></div>').join("")+'</div>';
 if(m==="sched")board='<ol class="vc-sched">'+list.map((c,i)=>c?'<li class="'+(VC.done[i]?'done':'')+'"><div class="vc-card">'+vcFace(c)+'</div><button class="rbtn noprint" data-vc="tick" data-i="'+i+'">'+(VC.done[i]?'✓ Done':'Tick')+'</button><button class="rbtn noprint" data-vc="drop" data-i="'+i+'" aria-label="Remove">✕</button></li>':'').join("")+'</ol>';
 const hint={show:"Tap a card to show it big.",print:"Tap cards to select, then print.",ft:"Tap two cards: first, then next.",sched:"Tap up to 8 cards in order.",edit:"Add a photo and a word, in any language. Tap one of your cards to delete it."}[m];
 const printing=m==="print"?'<div class="st-print"><div class="vc-grid">'+[...vcSel].map(vcFind).filter(Boolean).map(c=>'<div class="vc-card">'+vcFace(c)+'</div>').join("")+'</div></div>':"";
 return visPivot("CARDS")+'<div class="vc-bar vc-modes noprint">'+[["show","Show"],["print","Print"],["ft","First–then"],["sched","Schedule"],["edit","My cards"]].map(x=>btn("m-"+x[0],x[1],m===x[0])).join("")+'</div><p class="vc-lang noprint">'+btn("hi",VC.hi?"English":"हिन्दी")+'</p><p class="mut noprint">'+hint+'</p>'+printing+board
 +'<div class="noprint">'+(m==="print"?btn("print","Print "+vcSel.size+(vcSel.size===1?" card":" cards")):"")+(m==="ft"||m==="sched"?btn("print","Print board")+btn("clear","Clear"):"")
 +(m==="edit"?'<p><input id="vcName" placeholder="Word, e.g. Nani" maxlength="30"> <label class="rbtn">Choose photo<input type="file" accept="image/*" id="vcPhoto" hidden></label></p><p>'+btn("export","Save my cards to a file")+' <label class="rbtn">Load from file<input type="file" accept=".json" id="vcLoad" hidden></label></p>':"")
 +Object.entries(vcGroups()).filter(g=>m!=="edit"||g[0]==="My cards").map(([g,l])=>'<h2>'+g+'</h2><div class="vc-grid">'+l.map(c=>'<button class="vc-card'+(m==="print"&&vcSel.has(c.id)?' sel':'')+'" data-card="'+esc(c.id)+'"'+(m==="print"?' aria-pressed="'+vcSel.has(c.id)+'"':'')+'>'+vcFace(c)+'</button>').join("")+'</div>').join("")+'</div>'}
function redraw(html){const y=scrollY,a=document.activeElement,key=a&&["data-card","data-vc","data-sq","data-i","data-sta","data-st","data-id"].filter(k=>a.hasAttribute(k)).map(k=>"["+k+'="'+CSS.escape(a.getAttribute(k))+'"]').join("");app.innerHTML=html;for(const n of app.children)n.style.animation='none';scrollTo(0,y);if(key)app.querySelector(key)?.focus({preventScroll:true})}
const vcDraw=()=>redraw(vcPage());
function vcBig(c){const d=document.createElement("button");d.className="vc-big noprint";d.innerHTML=vcFace(c)+'<small>Tap to close</small>';const from=document.activeElement;d.onclick=()=>{d.remove();from.focus()};d.onkeydown=e=>{if(e.key==="Escape")d.click();if(e.key==="Tab")e.preventDefault()};document.body.appendChild(d);d.focus()}
addEventListener("hashchange",()=>document.querySelector(".vc-big")?.remove());
document.addEventListener("click",e=>{const b=e.target.closest("[data-vc],[data-card]");if(!b)return;
 const id=b.dataset.card,a=b.dataset.vc,i=+b.dataset.i;
 if(id){const c=vcFind(id);if(!c)return;
  if(vcMode==="show")return vcBig(c);
  if(vcMode==="print")vcSel.has(id)?vcSel.delete(id):vcSel.add(id);
  if(vcMode==="ft")VC.ft=VC.ft.length<2?[...VC.ft,id]:[id];
  if(vcMode==="sched"&&VC.sched.length<8)VC.sched.push(id);
  if(vcMode==="edit"&&confirm("Delete this card?"))VC.mine=VC.mine.filter(x=>x.id!==id)}
 else if(a.startsWith("m-"))vcMode=a.slice(2);
 else if(a==="hi")VC.hi=!VC.hi;
 else if(a==="print")return window.print();
 else if(a==="tick")VC.done[i]=!VC.done[i];
 else if(a==="drop"){VC.sched.splice(i,1);VC.done.splice(i,1)}
 else if(a==="clear"){if(vcMode==="ft")VC.ft=[];else{VC.sched=[];VC.done=[]}}
 else if(a==="export"){const l=document.createElement("a");l.href=URL.createObjectURL(new Blob([JSON.stringify(VC.mine)],{type:"application/json"}));l.download="my-visual-cards.json";l.click();return}
 vcSave();vcDraw()});
const VC_MAX=60;
/* Returns clean cards, or a message saying why the list is refused. All or nothing. */
function vcCheck(list){if(!Array.isArray(list))return "This is not a visual card file.";if(list.length>VC_MAX)return "Too many cards. The limit is "+VC_MAX+".";
 const out=[];for(const c of list){if(!c||typeof c.id!=="string"||!/^my[\w-]{1,40}$/.test(c.id)||typeof c.en!=="string"||!c.en.trim()||c.en.length>30||typeof c.img!=="string"||!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(c.img))return "A card in this file is damaged or not valid.";if(c.img.length>100000)return "A picture in this file is too large.";out.push({id:c.id,en:c.en,img:c.img})}return out}
/* Adds cards without replacing any. Saves first, changes memory only if saving worked. */
function vcMerge(inc){const mine=[...VC.mine];let added=0;for(const c of inc){if(mine.some(m=>m.en===c.en&&m.img===c.img))continue;let id=c.id,n=1;while(mine.some(m=>m.id===id))id=c.id.slice(0,36)+"-"+n++;mine.push({...c,id});added++}
 if(mine.length>VC_MAX)return{error:"You can keep up to "+VC_MAX+" of your own cards. Delete some first."};
 try{localStorage.setItem("lm_vc",JSON.stringify({...VC,mine}))}catch(e){return{error:"There is not enough space on this device. Your cards are unchanged."}}
 VC.mine=mine;return{added}}
const vcAdd=c=>{const r=vcMerge([c]);if(r.error)alert(r.error);vcDraw()};
document.addEventListener("change",e=>{const t=e.target,f=t.files&&t.files[0];if(!f)return;
 if(t.id==="vcPhoto"){const name=document.getElementById("vcName").value.trim()||"My card",img=new Image();t.value="";
  img.onload=()=>{const c=document.createElement("canvas"),s=Math.min(img.width,img.height);c.width=c.height=240;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,240,240);x.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,240,240);URL.revokeObjectURL(img.src);vcAdd({id:"my"+Date.now(),en:name,img:c.toDataURL("image/jpeg",.75)})};
  img.onerror=()=>alert("That picture could not be opened. Try a JPG or PNG photo.");img.src=URL.createObjectURL(f)}
 if(t.id==="vcLoad"){t.value="";if(f.size>7e6)return alert("That file is too large. Nothing was changed.");
  f.text().then(x=>{let data;try{data=JSON.parse(x)}catch(e){return alert("That file could not be read. Nothing was changed.")}
   const list=vcCheck(data);if(typeof list==="string")return alert(list+" Nothing was changed.");
   const r=vcMerge(list);alert(r.error||("Added "+r.added+" card(s). "+(list.length-r.added)+" already on this device."));vcDraw()})}});

document.addEventListener("change",e=>{if(!e.target.matches(".sqsel"))return;const b=document.createElement("button");b.dataset.sq=e.target.value;document.body.append(b);b.click();b.remove();app.querySelector(".sqsel")?.focus({preventScroll:true})});

