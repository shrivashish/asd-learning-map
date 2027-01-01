/* Social stories. First line of each page is a picture, second is the sentence. {name} comes from "About my child". */
const STY={
fireworks:["Fireworks",["🎆","At some celebrations, people light fireworks."],["💥","Fireworks can be bright and very loud. I may not know when the next bang will come."],["🏠","I can watch from inside, or stay away."],["🎧","I can wear headphones or cover my ears."],["✋","I can tell my grown-up, “I want to go inside.”"]],
dentist:["Visiting the dentist",["🦷","A dentist helps people look after their teeth."],["🪑","I may sit in a chair that moves back."],["💡","There may be a bright light and buzzing sounds."],["😮","The dentist may ask me to open my mouth."],["✋","I can raise my hand when I need a break."]],
teeth:["Brushing my teeth",["🪥","I brush my teeth to help keep them clean."],["🧴","A little toothpaste goes on the brush."],["😁","I brush the front, the back and the tops."],["💧","Then I spit out the toothpaste."],["✋","If the taste or feeling bothers me, I can tell my grown-up."]],
toilet:["Using the toilet",["🚽","Everyone needs to use the toilet."],["🙋","When my body needs to go, I can say or show “Toilet.”"],["🚪","I close the door for privacy. A trusted grown-up can help me."],["🧻","I clean myself and flush. The flush may be loud."],["🧼","Then I wash my hands."]],
bedtime:["Going to sleep",["🌙","At night, it is time to rest."],["🪥","I get ready for bed."],["📖","We may read a story or have quiet time."],["🛏️","I lie down in my bed. Sleep may take a while."],["🗣️","If I feel scared or unwell, I can tell my grown-up."]],
food:["Trying a new food",["🍽️","Sometimes there is a food I do not know."],["👀","I can look at it first."],["👃","I may smell it or touch it."],["👅","I may taste a little, only if I am ready."],["🙂","It is okay if I do not like it."]],
shop:["Going to the shop",["🛒","Sometimes we go to the shop."],["💡","It may be bright, busy and noisy."],["🤝","I stay close to my grown-up."],["🍪","We may not buy everything I want. That can feel hard."],["✋","If it is too much, I can ask to go outside."]],
angry:["When I feel angry",["😠","Everyone feels angry sometimes."],["💓","My body may feel hot or tight."],["🌬️","I can take slow breaths or go to a quiet place."],["🗣️","I can say or show, “I am angry.”"],["🤝","My grown-up can help me."]],
help:["Asking for help",["🧩","Some things are hard to do."],["🙂","It is okay to need help."],["🙋","I can raise my hand, say “Help” or show a help card."],["⏳","I may need to wait a little."],["🤝","Then someone can help me."]],
party:["Going to a party",["🎂","At a party, people get together to celebrate."],["🎈","There may be music, balloons and many people."],["🎁","Another child may get presents. They belong to that child."],["🎧","I can take a break in a quieter place."],["👋","When it is time, we say goodbye and go home."]],
haircut:["Getting a haircut",["💇","Sometimes my hair grows long. Then it is time for a haircut."],["🪑","I sit on a chair. A cloth may go around me."],["✂️","I may hear scissors or a buzzing machine."],["🙉","The sound or the hair on my skin may bother me."],["✋","I can ask for a break."],["🙂","When the haircut is finished, I can do something I like."]],
doctor:["Visiting the doctor",["🏥","Sometimes I visit the doctor. Doctors help people stay healthy."],["🕒","I may need to wait. I can take something I like."],["🩺","The doctor may look, listen and touch gently."],["😟","Some things may feel strange. Some things may hurt a little."],["✋","I can tell my grown-up how I feel."],["🏠","After the visit, we go to the next place."]],
waiting:["Waiting for my turn",["⏳","Sometimes I need to wait. Everyone waits sometimes."],["😕","Waiting can feel long."],["🧸","I can hold a toy, count or look at a book."],["✋","I can ask, “How much longer?”"],["🎉","Then it is my turn, or my grown-up tells me the new plan."]],
noise:["When it is too loud",["🔊","Some places have loud sounds."],["🙉","Loud sounds may hurt my ears or upset me."],["🎧","I can cover my ears or wear headphones."],["✋","I can say or show, “Too loud.”"],["🚪","My grown-up can help me go to a quieter place."]],
school:["Going to school",["🎒","On school days, I get ready and take my bag."],["🏫","At school there are teachers and other children."],["📋","We do different things, like reading, eating and playing."],["✋","If I need help or a break, I can ask my teacher."],["🏠","When school finishes, someone I know takes me home."]],
change:["When plans change",["📅","I often know what will happen next."],["🔀","Sometimes the plan changes. This happens to everyone."],["😟","I may feel upset or worried."],["🌬️","I can take a breath, or ask for help."],["👀","My grown-up can show me what will happen now."]],
turns:["Taking turns",["🧩","Sometimes I play with another person."],["👉","First one person has a turn. Then the other person has a turn."],["👀","When it is not my turn, I can watch and wait."],["😕","I may not win. That is okay."],["✋","If I want to stop, I can say, “Finished.”"]],
body:["My body belongs to me",["🧍","My body belongs to me."],["🩳","The parts under my underwear are private."],["🛁","Sometimes a trusted grown-up or doctor helps to keep me clean or healthy."],["✋","I can say “No” or “Stop” to touch that I do not like."],["🗣️","I can tell a trusted grown-up. Secrets about touching are not okay."]]
};
const stId=k=>{const i=k.startsWith("STORY-")?k.slice(6).toLowerCase():"";return STY.hasOwnProperty(i)?i:""};
function stHome(){return '<div class="row"><h2>Social stories</h2><p class="mut">Read together at a calm time, before the event. Change the words aloud if something will be different.</p>'+(me("name")?'':'<p class="mut">Add your child’s name under <a href="#progress">About my child</a> to show it in stories.</p>')+''+stMine()+'<div class="st-list">'+Object.keys(STY).filter(i=>!i.startsWith("my")).map(i=>'<a href="#story-'+i+'"><span aria-hidden="true">'+STY[i][1][0]+'</span>'+STY[i][0]+'</a>').join("")+'</div></div>'}
let stN=0,stCur="";
function stPage(i){stSync();if(!STY[i])return stHome();if(stCur!==i){stCur=i;stN=0}const s=STY[i],p=s[stN+1],last=s.length-2,n=me("name").trim();
 const title=(n?esc(n)+': ':'')+s[0];
 return '<div class="st-print"><h2>'+title+'</h2><div class="st-grid">'+s.slice(1).map((c,x)=>'<div><span>'+c[0]+'</span><p>'+(x+1)+'. '+c[1]+'</p></div>').join("")+'</div></div><div class="row st-read noprint"><h2><h2>'+(n?esc(n)+': ':'')+s[0]+'</h2><div class="st-pic" aria-hidden="true">'+p[0]+'</div><p class="st-text" aria-live="polite">'+p[1]+'</p><p class="mut">Page '+(stN+1)+' of '+(last+1)+'</p><div class="st-nav"><button class="rbtn" data-st="-1"'+(stN?'':' disabled')+'>Back</button><button class="rbtn" data-st="'+(stN<last?1:0)+'">'+(stN<last?'Next':'Read again')+'</button></div></div><p class="noprint"><button class="rbtn" data-stprint>Print this story</button></p>'}
document.addEventListener("click",e=>{if(e.target.closest("[data-stprint]")){window.print();return}const b=e.target.closest("[data-st]");if(!b||b.disabled)return;const d=+b.dataset.st;stN=d?stN+d:0;redraw(stPage(stCur));if(!app.contains(document.activeElement))app.querySelector(".st-nav button:not([disabled]):last-child")?.focus({preventScroll:true})});

/* My stories: parent writes the request, their own AI writes the text, pasted back here. No AI in the app. */
const MYK="lm_st";
let stF=null,stDel="";
const stTxt=(t,n)=>String(t||"").replace(/</g,"‹").replace(/>/g,"›").replace(/&/g,"and").replace(/"/g,"”").trim().slice(0,n);
function stOk(x){return x&&/^my\d{1,20}$/.test(x.id)&&typeof x.title==="string"&&Array.isArray(x.pages)&&x.pages.length>=1&&x.pages.length<=12&&x.pages.every(p=>Array.isArray(p)&&p.length===2&&p.every(v=>typeof v==="string"))}
let MY=[];try{const a=JSON.parse(localStorage.getItem(MYK)||"[]");if(Array.isArray(a))MY=a.filter(stOk).slice(0,30)}catch(x){}
function stSync(){let n="";try{n=me("name").trim()}catch(x){}
 Object.keys(STY).forEach(k=>{if(k.startsWith("my"))delete STY[k]});
 MY.filter(s=>s.kind!=="steps").forEach(s=>{const f=(t,m)=>stTxt(String(t).replace(/\{name\}/gi,()=>n||"I"),m);STY[s.id]=[f(s.title,60)].concat(s.pages.map(p=>[stTxt(p[0],8),f(p[1],220)]))})}
const isSt=()=>location.hash.toLowerCase()==="#steps";
let sqBase=0;
function sqSync(){if(!sqBase)sqBase=SQ.length;SQ.length=sqBase;let n="";try{n=me("name").trim()}catch(x){}
 MY.filter(s=>s.kind==="steps").forEach(s=>{const f=(t,m)=>stTxt(String(t).replace(/\{name\}/gi,()=>n||"I").replace(/[|;]/g,","),m),h=f(s.title,60);
  SQ.push([h+"|"+h,s.pages.map(p=>{const w=f(p[1],120);return f(p[0],8)+"|"+w+"|"+w}).join(";"),s.id])});if(sqN>=SQ.length)sqN=0}
function sqMine(){const id=SQ[sqN][2];if(stF&&stF.kind==="steps")return stForm();
 return '<p class="noprint st-btns"><button class="rbtn" data-sta="new">＋ Make my own steps</button>'+(id?'<button class="rbtn" data-sta="edit" data-id="'+id+'">Edit</button><button class="rbtn" data-sta="del" data-id="'+id+'">'+(stDel===id?"Tap again to delete":"Delete")+'</button>':'')+'</p>'}
function stStore(list){try{localStorage.setItem(MYK,JSON.stringify(list))}catch(x){return false}MY=list;stSync();return true}
/* Checks the stories in a backup. Returns the list, or a message if anything is wrong. */
function stCheck(list){if(!Array.isArray(list)||list.length>30)return"The stories in this backup are not valid.";
 const short=(v,n)=>v===undefined||typeof v==="string"&&v.length<=n;
 const ok=s=>stOk(s)&&(s.kind===undefined||s.kind===""||s.kind==="steps")&&short(s.title,200)&&short(s.sit,500)&&short(s.desc,1000)&&short(s.age,40)&&short(s.lang,40)&&s.pages.every(p=>p[0].length<=32&&p[1].length<=500);
 return list.every(ok)?list.filter((s,i)=>list.findIndex(x=>x.id===s.id)===i):"A story or routine in this backup is damaged or too big."}
/* Adds backup stories. Items already here are kept. */
function stMerge(list){const fresh=list.filter(s=>!MY.some(m=>m.id===s.id)),add=fresh.slice(0,Math.max(0,30-MY.length));
 if(add.length&&!stStore(MY.concat(add)))return{error:"Your stories could not be saved. Storage may be full."};
 return{added:add.length,skipped:fresh.length-add.length}}
function stParse(raw){let title="";const pages=[];
 String(raw).split(/\r?\n/).forEach(l=>{l=l.replace(/\*\*|`/g,"").trim();const t=l.match(/^#*\s*title\s*:\s*(.+)/i);if(t){title=t[1];return}
  const c=l.split("|").map(v=>v.trim()).filter(Boolean);if(c.length<2||/^[-: ]+$/.test(c[0]))return;
  const pic=c[0].replace(/^(\d+[.)]|[-*•])\s*/,"");if(pic.length>8)return;pages.push([pic,c.slice(1).join(" ")])});
 return{title,pages:pages.slice(0,12)}}
function stPrompt(){if(stF.kind==="steps")return "Write visual steps for an autistic child.\nTask: "+stF.sit.trim()+(stF.desc.trim()?"\nMore detail: "+stF.desc.trim():"")+"\nChild's age: "+stF.age+"\nLanguage: "+stF.lang+"\nRules: 4 to 10 small steps in order. Each step is one action of a few plain words. Include safety or adult help where needed.\nReply with only this format, one step per line:\nTITLE: short title\nemoji | step";
 return "Write a social story for an autistic child.\nSituation: "+stF.sit.trim()+(stF.desc.trim()?"\nMore detail: "+stF.desc.trim():"")+"\nChild's age: "+stF.age+"\nLanguage: "+stF.lang+"\nRules: 5 to 8 pages. One short, calm, literal sentence per page, written as the child (I, my). Mostly describe what happens; include what I can do if it is hard. Use “may” or “usually” where things can change, and do not promise anything. If you use my name, write {name}.\nReply with only this format, one page per line:\nTITLE: short title\nemoji | sentence"}
function stForm(){const f=stF,q=f.kind==="steps",inp=(k,l,h,m)=>'<label>'+l+'<input data-stf="'+k+'" maxlength="'+m+'" placeholder="'+h+'" value="'+esc(f[k])+'"></label>';
 return '<div class="st-form"><h3>'+(f.id?"Edit ":"Make my own ")+(q?"steps":"story")+'</h3>'+inp("sit",q?"Task":"Situation",q?"Washing hands":"Haircut",80)
 +'<label>Description (optional)<textarea data-stf="desc" rows="3" maxlength="300" placeholder="What happens, what is hard, and what helps?">'+esc(f.desc)+'</textarea></label><p class="mut">Don’t include names, school or address. What you type here goes to the AI service you choose.</p>'
 +inp("age","Age","6",10)+inp("lang","Language","English",20)
 +'<p><b>1. Ask your AI</b></p><div class="st-btns"><button class="rbtn" data-sta="claude">Ask Claude</button><button class="rbtn" data-sta="google">Ask Google AI</button><button class="rbtn" data-sta="copy">Copy prompt</button></div>'
 +'<p><b>2. Paste the reply here</b></p><textarea data-stf="text" rows="8" aria-label="Reply text" placeholder="'+(q?'TITLE: Washing hands&#10;🚰 | Turn on the tap':'TITLE: Getting a haircut&#10;💇 | Sometimes my hair gets long.')+'">'+esc(f.text)+'</textarea><p class="mut">AI can be wrong. Check every line before you save it or show your child. You can change it, or type your own as: picture | sentence</p>'
 +'<p class="st-msg" role="status">'+esc(f.msg)+'</p><div class="st-btns"><button class="rbtn" data-sta="save">Save</button><button class="rbtn" data-sta="cancel">Cancel</button></div></div>'}
function stMine(){stSync();return (stF&&stF.kind!=="steps"?stForm():'<p><button class="rbtn" data-sta="new">＋ Make my own story</button></p>')
 +(MY.some(s=>s.kind!=="steps")?'<h3>My stories</h3>'+MY.filter(s=>s.kind!=="steps").map(s=>'<div class="st-mine"><a href="#story-'+s.id+'"><span aria-hidden="true">'+STY[s.id][1][0]+'</span> '+STY[s.id][0]+'</a><button class="rbtn" data-sta="edit" data-id="'+s.id+'">Edit</button><button class="rbtn" data-sta="del" data-id="'+s.id+'">'+(stDel===s.id?"Tap again to delete":"Delete")+'</button></div>').join("")+'<h3>Ready-made</h3>':'')}
const stDraw=()=>redraw(isSt()?sqPage():visPivot("STORIES")+stHome());
document.addEventListener("input",e=>{const k=e.target.dataset&&e.target.dataset.stf;if(k&&stF)stF[k]=e.target.value});
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-sta]");if(!b)return;const a=b.dataset.sta,id=b.dataset.id;
 if(a!=="del")stDel="";
 if(a==="new")stF={kind:isSt()?"steps":"",id:"",sit:"",desc:"",age:"6",lang:"English",text:"",msg:""};
 else if(a==="cancel")stF=null;
 else if(a==="edit"){const s=MY.find(m=>m.id===id);stF={kind:s.kind||"",id,sit:s.sit||"",desc:s.desc||"",age:s.age||"6",lang:s.lang||"English",text:"TITLE: "+s.title+"\n"+s.pages.map(p=>p.join(" | ")).join("\n"),msg:""}}
 else if(a==="del"){if(stDel!==id)stDel=id;else{stDel="";stStore(MY.filter(m=>m.id!==id));if(isSt()){sqN=0;sqDone.clear()}if(stF&&stF.id===id)stF=null}}
 else if(a==="save"){const r=stParse(stF.text);
  if(!r.pages.length)stF.msg="No pages found. Each line needs: picture | sentence";
  else if(!stF.id&&MY.length>=30)stF.msg="You have 30 saved items. Delete one first.";
  else{const s={kind:stF.kind,id:stF.id||"my"+Date.now(),title:(r.title||stF.sit||"My own").slice(0,60),pages:r.pages.map(p=>[p[0],p[1].slice(0,220)]),sit:stF.sit,desc:stF.desc,age:stF.age,lang:stF.lang};
   if(stStore(stF.id?MY.map(m=>m.id===s.id?s:m):[s].concat(MY)))
    {if(s.kind==="steps"){sqSync();sqN=SQ.findIndex(q=>q[2]===s.id);sqDone.clear()}stF=null}else stF.msg="Could not save. Device storage may be full."}}
 else{if(!stF.sit.trim())stF.msg="Write the situation first.";
  else{const q=stPrompt();
   if(a==="copy"){const done=()=>{if(stF){stF.msg="Prompt copied. Paste it into your AI.";stDraw()}},fail=()=>{if(stF){stF.msg="Copy this prompt:\n"+q;stDraw()}};navigator.clipboard?navigator.clipboard.writeText(q).then(done,fail):fail();return}
   window.open((a==="claude"?"https://claude.ai/new?q=":"https://www.google.com/search?udm=50&q=")+encodeURIComponent(q),"_blank","noopener");stF.msg="When the reply is ready, copy it and paste it below."}}
 stDraw();
 if(a==="new"||a==="edit")app.querySelector(".st-form input")?.focus();
 else if(!app.contains(document.activeElement))app.querySelector('[data-sta="new"]')?.focus({preventScroll:true})});
stSync();
