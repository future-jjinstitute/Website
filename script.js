{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

/* If a photo is missing, show the drawn placeholder instead of a broken image */
const miss=i=>{i.parentNode.classList.add('none');i.remove()};
$$('img').forEach(i=>i.complete&&!i.naturalWidth?miss(i):i.addEventListener('error',()=>miss(i)));

/* Phone menu */
const more=$('#more'),sheet=$('#sheet');
const menu=o=>{sheet.classList.toggle('open',o);more.setAttribute('aria-expanded',o)};
more.onclick=()=>menu(!sheet.classList.contains('open'));
addEventListener('click',e=>{if(!e.target.closest('#more'))menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

/* Liquid Glass edge refraction. Chromium only; other browsers keep the frosted glass in the CSS. */
const lens=(el,id)=>{
  const w=el.offsetWidth,h=el.offsetHeight;if(!w||!h)return;
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const x=c.getContext('2d'),d=x.createImageData(w,h),r=h/2,rim=20;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const cx=Math.min(Math.max(i,r),w-r),dx=i-cx,dy=j-r,l=Math.hypot(dx,dy)||1,t=Math.max(0,1-(r-l)/rim),k=Math.min(1,t)**2,p=(j*w+i)*4;
    d.data[p]=128-dx/l*k*127;d.data[p+1]=128-dy/l*k*127;d.data[p+2]=128;d.data[p+3]=255}
  x.putImageData(d,0,0);
  let s=$('#'+id+'-svg');if(!s){s=document.createElement('div');s.id=id+'-svg';s.style.cssText='position:absolute;width:0;height:0;overflow:hidden';document.body.append(s)}
  s.innerHTML=`<svg width="0" height="0"><filter id="${id}" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}"><feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" result="m"/><feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b"/><feDisplacementMap in="b" in2="m" scale="44" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`;
  el.style.backdropFilter=`url(#${id}) saturate(1.6)`;
};
if(navigator.userAgentData?.brands?.some(b=>b.brand==='Chromium')&&!matchMedia('(prefers-reduced-transparency:reduce)').matches){
  const go=()=>{lens($('.nav'),'lens-nav');lens($('.tabs'),'lens-tabs')};go();
  let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(go,200)});
}

/* Sample lessons on the home page. To add one, copy a block below.
   Letter lessons: [letter, word, how to say it, meaning]. Phrase lessons: [phrase, how to say it, meaning, Tamil].
   Conversations: [button text, first speaker, second speaker], each written like a phrase. */
const LESSONS=[
{t:'Vowels',c:[['अ','अनार','anaar','pomegranate'],['आ','आम','aam','mango'],['इ','इमली','imli','tamarind'],['ई','ईख','eekh','sugarcane'],['उ','उल्लू','ulloo','owl'],['ऊ','ऊन','oon','wool'],['ऋ','ऋषि','rishi','sage'],['ए','एक','ek','one'],['ऐ','ऐनक','ainak','spectacles'],['ओ','ओस','os','dew'],['औ','औज़ार','auzaar','tool'],['अं','अंगूर','angoor','grapes']]},
{t:'Consonants',c:[['क','कमल','kamal','lotus'],['ख','खरगोश','khargosh','rabbit'],['ग','गमला','gamla','flowerpot'],['घ','घर','ghar','house'],['च','चम्मच','chammach','spoon'],['छ','छाता','chhaata','umbrella'],['ज','जहाज़','jahaaz','ship'],['ट','टमाटर','tamaatar','tomato'],['त','तितली','titli','butterfly'],['न','नल','nal','tap'],['प','पतंग','patang','kite'],['म','मछली','machhli','fish']]},
{t:'Numbers',c:[['१','एक','ek','one'],['२','दो','do','two'],['३','तीन','teen','three'],['४','चार','chaar','four'],['५','पाँच','paanch','five'],['६','छह','chhah','six'],['७','सात','saat','seven'],['८','आठ','aath','eight'],['९','नौ','nau','nine'],['१०','दस','das','ten'],['११','ग्यारह','gyaarah','eleven'],['१२','बारह','baarah','twelve']]},
{t:'Greetings',p:[['नमस्ते','namaste','Hello','வணக்கம்'],['धन्यवाद','dhanyavaad','Thank you','நன்றி'],['आप कैसे हैं?','aap kaise hain?','How are you?','நீங்கள் எப்படி இருக்கிறீர்கள்?'],['मेरा नाम रवि है।','mera naam Ravi hai','My name is Ravi','என் பெயர் ரவி'],['यह कितने का है?','yah kitne ka hai?','How much is this?','இது எவ்வளவு?'],['फिर मिलेंगे','phir milenge','See you again','மீண்டும் சந்திப்போம்']]},
{t:'Conversations',d:[
['At a shop',['यह किताब कितने की है?','yah kitaab kitne ki hai?','How much is this book?','இந்தப் புத்தகம் எவ்வளவு?'],['सौ रुपये की है।','sau rupaye ki hai','It is a hundred rupees.','நூறு ரூபாய்.']],
['On a bus',['क्या यह बस स्टेशन जाएगी?','kya yah bas steshan jaayegi?','Will this bus go to the station?','இந்தப் பேருந்து நிலையத்திற்குப் போகுமா?'],['हाँ, बैठिए।','haan, baithiye','Yes, please sit.','ஆம், உட்காருங்கள்.']],
['At school',['क्या तुमने गृहकार्य किया?','kya tumne grihkaarya kiya?','Did you do your homework?','வீட்டுப்பாடம் செய்தாயா?'],['जी हाँ, मैंने कर लिया।','ji haan, maine kar liya','Yes, I have done it.','ஆம், செய்துவிட்டேன்.']],
['On the phone',['हैलो, क्या रवि घर पर है?','hello, kya Ravi ghar par hai?','Hello, is Ravi at home?','வணக்கம், ரவி வீட்டில் இருக்கிறாரா?'],['हाँ, एक मिनट रुकिए।','haan, ek minute rukiye','Yes, one minute please.','ஆம், ஒரு நிமிடம் இருங்கள்.']],
['At home',['खाना तैयार है?','khaana taiyaar hai?','Is the food ready?','சாப்பாடு தயாரா?'],['हाँ, आओ, साथ खाते हैं।','haan, aao, saath khaate hain','Yes, come, let’s eat together.','ஆம், வா, சேர்ந்து சாப்பிடலாம்.']],
['With a friend',['तुम कहाँ जा रहे हो?','tum kahaan ja rahe ho?','Where are you going?','நீ எங்கே போகிறாய்?'],['मैं हिन्दी क्लास जा रहा हूँ।','main Hindi class ja raha hoon','I am going to Hindi class.','நான் இந்தி வகுப்புக்குப் போகிறேன்.']]]},
{t:'Flowers',p:[['गुलाब','gulaab','Rose','ரோஜா'],['कमल','kamal','Lotus','தாமரை'],['चमेली','chameli','Jasmine','மல்லிகை'],['गेंदा','genda','Marigold','செண்டுமல்லி'],['सूरजमुखी','soorajmukhi','Sunflower','சூரியகாந்தி'],['गुड़हल','gudhal','Hibiscus','செம்பருத்தி']]},
{t:'Fruits',p:[['आम','aam','Mango','மாம்பழம்'],['केला','kela','Banana','வாழைப்பழம்'],['सेब','seb','Apple','ஆப்பிள்'],['अंगूर','angoor','Grapes','திராட்சை'],['संतरा','santra','Orange','ஆரஞ்சு'],['अनार','anaar','Pomegranate','மாதுளை']]},
{t:'Vegetables',p:[['आलू','aaloo','Potato','உருளைக்கிழங்கு'],['प्याज़','pyaaz','Onion','வெங்காயம்'],['टमाटर','tamaatar','Tomato','தக்காளி'],['गाजर','gaajar','Carrot','கேரட்'],['बैंगन','baingan','Brinjal','கத்தரிக்காய்'],['भिंडी','bhindi','Okra','வெண்டைக்காய்']]},
{t:'Animals',p:[['गाय','gaay','Cow','பசு'],['कुत्ता','kutta','Dog','நாய்'],['बिल्ली','billi','Cat','பூனை'],['हाथी','haathi','Elephant','யானை'],['शेर','sher','Lion','சிங்கம்'],['घोड़ा','ghoda','Horse','குதிரை']]},
{t:'Colors',p:[['लाल','laal','Red','சிவப்பு'],['नीला','neela','Blue','நீலம்'],['हरा','hara','Green','பச்சை'],['पीला','peela','Yellow','மஞ்சள்'],['सफ़ेद','safed','White','வெள்ளை'],['काला','kaala','Black','கருப்பு']]},
{t:'Family',p:[['माँ','maan','Mother','அம்மா'],['पिता','pita','Father','அப்பா'],['भाई','bhai','Brother','சகோதரன்'],['बहन','bahan','Sister','சகோதரி'],['दादा','daada','Grandfather','தாத்தா'],['दादी','daadi','Grandmother','பாட்டி']]},
{t:'Days',p:[['सोमवार','somvaar','Monday','திங்கள்'],['मंगलवार','mangalvaar','Tuesday','செவ்வாய்'],['बुधवार','budhvaar','Wednesday','புதன்'],['गुरुवार','guruvaar','Thursday','வியாழன்'],['शुक्रवार','shukravaar','Friday','வெள்ளி'],['शनिवार','shanivaar','Saturday','சனி'],['रविवार','ravivaar','Sunday','ஞாயிறு']]},
{t:'At work',p:[['मीटिंग कितने बजे है?','meeting kitne baje hai?','When is the meeting?'],['कृपया मुझे ईमेल भेजिए।','kripya mujhe email bhejiye','Please email me'],['एक मिनट रुकिए।','ek minute rukiye','Wait a minute'],['मुझे समझ नहीं आया।','mujhe samajh nahin aaya','I did not understand'],['क्या आप मेरी मदद कर सकते हैं?','kya aap meri madad kar sakte hain?','Can you help me?'],['बहुत अच्छा काम!','bahut achchha kaam','Very good work']]},
{t:'French',l:'fr-FR',p:[['Bonjour','bon-zhoor','Hello'],['Merci','mehr-see','Thank you'],['Comment allez-vous ?','koh-mahn tah-lay voo','How are you?'],["Je m'appelle Ravi",'zhuh mah-pell Ravi','My name is Ravi'],["S'il vous plaît",'seel voo play','Please'],['Au revoir','oh ruh-vwahr','Goodbye']]}];
const keys=$('#keys');
if(keys){
  const tabs=$('#tabs-l'),show=$('#show');let les=0,cur=0,timer;
  /* Each visit opens with the next lesson */
  try{les=(+localStorage.getItem('jj-lesson')||0)%LESSONS.length;localStorage.setItem('jj-lesson',(les+1)%LESSONS.length)}catch(e){}
  const items=()=>{const l=LESSONS[les];return l.c||l.p||l.d},lang=()=>LESSONS[les].l||'hi-IN',voice=()=>'speechSynthesis' in window&&speechSynthesis.getVoices().find(v=>v.lang.slice(0,2)===lang().slice(0,2));
  const el=(t,x,l)=>{const e=document.createElement(t);e.textContent=x;if(l)e.lang=l;return e};
  const pick=i=>{cur=i;const{c,p,d}=LESSONS[les],x=items()[i],h=lang().slice(0,2);
    $('#big').hidden=!!d;$('#mean').hidden=!!d;$('#word').hidden=!c;$('#talk').hidden=!d;$('#tam').hidden=!p||!x[3];
    if(d)$('#talk').replaceChildren(...x.slice(1).map(y=>{const b=el('div','');const a=el('p',y[0],'hi');a.className='hi';b.append(a,el('p',y[2]+' ('+y[1]+')'),el('p',y[3],'ta'));return b}));
    else{$('#big').textContent=x[0];$('#big').lang=h;$('#word').textContent=c?x[1]:'';$('#mean').textContent=c?x[2]+', '+x[3]:x[2]+' ('+x[1]+')';$('#tam').textContent=p&&x[3]||''}
    $$('button',keys).forEach((b,j)=>b.setAttribute('aria-pressed',i===j))};
  const open=i=>{les=(i+LESSONS.length)%LESSONS.length;const{c,d}=LESSONS[les];show.classList.toggle('phr',!c);show.classList.toggle('dlg',!!d);keys.classList.toggle('phr',!c);keys.classList.toggle('many',!c&&items().length>6);
    keys.innerHTML=items().map((x,j)=>c?`<button type="button" lang="hi" class="hi" data-i="${j}">${x[0]}</button>`:`<button type="button" data-i="${j}">${d?x[0]:x[2]}</button>`).join('');
    $$('button',tabs).forEach((b,j)=>b.setAttribute('aria-pressed',les===j));
    const t=tabs.children[les];tabs.scrollLeft=t.offsetLeft-(tabs.clientWidth-t.offsetWidth)/2;
    $('#say').hidden=!voice();pick(0)};
  tabs.innerHTML=LESSONS.map((l,i)=>`<button type="button" data-i="${i}">${l.t}</button>`).join('');
  const stop=()=>{clearInterval(timer);show.setAttribute('aria-live','polite')};
  tabs.onclick=e=>{const b=e.target.closest('button');if(b){stop();open(+b.dataset.i)}};
  $('#l-prev').onclick=()=>{stop();open(les-1)};$('#l-next').onclick=()=>{stop();open(les+1)};
  keys.onclick=e=>{const b=e.target.closest('button');if(b){stop();pick(+b.dataset.i)}};
  $('#say').onclick=()=>{stop();const l=LESSONS[les],x=items()[cur];speechSynthesis.cancel();
    (l.d?[x[1][0],x[2][0]]:[l.c?x[1]:x[0]]).forEach(t=>{const u=new SpeechSynthesisUtterance(t);u.lang=lang();u.rate=.8;u.voice=voice()||null;speechSynthesis.speak(u)})};
  if('speechSynthesis' in window)speechSynthesis.addEventListener?.('voiceschanged',()=>{$('#say').hidden=!voice()});
  open(les);
  /* Cards turn by themselves until the visitor touches the lesson */
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)timer=setInterval(()=>pick((cur+1)%items().length),5000);
  $('.win').addEventListener('focusin',stop);
}

/* Announcements: read from announcements.txt, which explains its own format */
const DAY=864e5,DAYS=['sunday','monday','tuesday','wednesday','thursday','friday','saturday'],MON=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
const today=()=>{const[y,m,d]=new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'}).split('-').map(Number);return Date.UTC(y,m-1,d)};
const readDate=t=>{const m=t.trim().match(/^(\d{1,2})\s+([a-z]{3})[a-z]*\.?,?\s+(\d{4})$/i),k=m?MON.indexOf(m[2].toLowerCase()):-1;return k<0?null:Date.UTC(m[3],k,m[1])};
const nextDay=(name,skip)=>{let t=today();const w=DAYS.indexOf(name.toLowerCase());while(new Date(t).getUTCDay()!==w)t+=DAY;for(let i=0;i<60&&skip.includes(t);i++)t+=7*DAY;return new Date(t).toLocaleDateString('en-GB',{timeZone:'UTC',weekday:'long',day:'numeric',month:'long'}).replace(/^(\w+),? /,'$1, ')};
const parseNews=txt=>{const skip=[],out=[];
  for(const raw of txt.replace(/^\uFEFF/,'').split(/\r?\n/)){const l=raw.trim();if(!l||l[0]==='#')continue;
    if(/^skip\s*:/i.test(l)){skip.push(...l.replace(/^skip\s*:/i,'').split(',').map(readDate).filter(x=>x!==null));continue}
    if(l[0]==='>'){if(out.length)out[out.length-1].more.push(l.slice(1).trim());continue}
    const[text,...rest]=l.split('|').map(x=>x.trim()),n={text,link:'',end:null,more:[]};
    rest.forEach(x=>{if(/^until\s/i.test(x))n.end=readDate(x.slice(6));else if(/^(https:\/\/|[\w-]+\.html)/i.test(x))n.link=x});
    if(text)out.push(n)}
  const fill=t=>t.replace(/\{next (sunday|monday|tuesday|wednesday|thursday|friday|saturday)\}/gi,(_,d)=>nextDay(d,skip));
  return out.filter(n=>n.end===null||n.end>=today()).map(n=>({text:fill(n.text),more:n.more.map(fill).join(' '),link:n.link}))};
/* Exam dates repeat every year. Show the next cycle first, and move on once its fee date has passed */
$$('[data-cycle]').forEach(row=>{const y=new Date(today()).getUTCFullYear(),c=[];
  for(const yr of[y,y+1])for(const p of row.dataset.cycle.split(','))c.push(p.split(' ').map(d=>{const[m,n]=d.split('-');return Date.UTC(yr,m-1,n)}));
  const k=c.findIndex(x=>x[1]>=today()),say=t=>new Date(t).toLocaleDateString('en-GB',{timeZone:'UTC',day:'numeric',month:'long',year:'numeric'});
  $$('p',row).forEach((p,i)=>{$('b',p).textContent=say(c[k][i]);$('span',p).textContent='then '+say(c[k+1][i])})});
const href=l=>window.JJ_PREVIEW?l.replace(/^([\w-]+)\.html(?:#([\w-]+))?$/,(_,p,h)=>'#'+(h||(p==='index'?'home':p))):l;
const link=(a,n)=>{a.textContent=n.text;a.href=href(n.link||'updates.html');if(/^https:/.test(n.link)){a.target='_blank';a.rel='noopener'}else a.removeAttribute('target')};
let news=[];
const showNews=list=>{news=list;if(!list.length){$('#tick')?.remove();return}
  const ul=$('#news');if(ul)ul.replaceChildren(...list.map(n=>{const li=document.createElement('li'),d=document.createElement('div'),h=document.createElement('h3');h.textContent=n.text;d.append(h);if(n.more){const p=document.createElement('p');p.textContent=n.more;d.append(p)}li.append(d);
    if(n.link&&!/^updates\.html/.test(n.link)){const a=document.createElement('a');link(a,n);a.className='btn alt';a.textContent=/^enroll/.test(n.link)?'Apply today':/^contact/.test(n.link)?'Contact us':'Open';a.setAttribute('aria-label',a.textContent+': '+n.text);li.append(a)}return li}));
  if(!$('#tick'))return;
  let i=0,off=matchMedia('(prefers-reduced-motion:reduce)').matches,hold=false;const now=$('#t-now'),st=$('#t-stop'),box=$('#tick');
  const go=k=>{i=(k+list.length)%list.length;link(now,list[i]);now.classList.remove('in');void now.offsetWidth;now.classList.add('in')};
  const mark=()=>{st.setAttribute('aria-pressed',off);st.setAttribute('aria-label',off?'Play announcements':'Pause announcements');$('path',st).setAttribute('d',off?'M8 5l11 7-11 7z':'M9 6v12M15 6v12')};
  $('#t-prev').onclick=()=>go(i-1);$('#t-next').onclick=()=>go(i+1);st.onclick=()=>{off=!off;mark()};
  box.onmouseenter=()=>hold=true;box.onmouseleave=()=>hold=false;box.addEventListener('focusin',e=>hold=e.target.matches(':focus-visible'));box.addEventListener('focusout',()=>hold=false);
  setInterval(()=>{if(!off&&!hold)go(i+1)},5000);mark();go(0)};
fetch('announcements.txt',{cache:'no-cache'}).then(r=>{if(!r.ok)throw r.status;return r.text()}).then(t=>showNews(parseNews(t))).catch(()=>{$$('#tick button').forEach(b=>b.hidden=true)});

/* Roll of honor: read from honors.txt. If it cannot load, the list already in the page stays */
if($('#roll'))fetch('honors.txt',{cache:'no-cache'}).then(r=>{if(!r.ok)throw r.status;return r.text()}).then(t=>{
  const rows=t.replace(/^\uFEFF/,'').split(/\r?\n/).filter(l=>l.trim()&&l.trim()[0]!=='#').map(l=>l.split('|').map(x=>x.trim())).filter(x=>x[0]&&x[1]);
  if(rows.length)$('#roll').replaceChildren(...rows.map(([n,a,e])=>{const li=document.createElement('li'),b=document.createElement('b'),s=document.createElement('span');b.textContent=n;s.textContent=e||'';li.append(b,a,s);return li}))}).catch(()=>{});

/* Extra search words for some questions */
const KEYS={'Who can join the Spoken Hindi classes?':'age year adult','What payment methods are accepted?':'payment net banking transfer','Can I pause my course and resume later?':'break rejoin rejoining','Can I get a refund if I withdraw?':'cancel money back'};
/* Chat: answers come from the site's own questions and nothing is made up */
const FAQS=[["What is JJ Institute?", "JJ Institute is a destination for linguistic research and Hindi language education, established in 2009 to promote academic excellence and cultural understanding."], ["Where is the institute located?", "Our head office is in Thudiyalur, Coimbatore, with branches in Kotagiri, The Nilgiris, and Peelamedu, Coimbatore. We also offer live online classes."], ["What is the vision of the institute?", "Our vision is to bridge cultural gaps and empower individuals with professional Hindi proficiency, fostering a global community of scholars dedicated to the language."], ["Is the institute affiliated with any national boards?", "Yes, our curriculum is aligned with national standards and we facilitate examinations recognized by major Hindi Prachar Sabhas and educational boards."], ["Can I visit the campus before enrolling?", "Yes, we welcome prospective students for campus tours. Please schedule your visit at least 48 hours in advance through our admin office."], ["What levels of Hindi courses do you offer?", "We offer courses from Absolute Beginner (Aksharabhyas) to Advanced Professional levels, including Parichaya, Prathamic, and specialized diploma tracks."], ["Is the curriculum updated regularly?", "Yes, our academic board reviews the curriculum annually to incorporate modern linguistic trends and the latest pedagogical methods."], ["Do you offer specialized literature courses?", "Indeed, we have elective tracks focusing on Premchand, modern Hindi poetry, and classical literature for advanced scholars."], ["What is the duration of a typical course?", "Courses take 6 to 8 months per level."], ["Are there any evening or weekend batches?", "Yes, we provide flexible scheduling including weekend-only and evening batches to accommodate working professionals."], ["Do you provide study materials?", "Comprehensive textbooks, workbooks, and digital resources are included with every course enrollment."], ["Is there an emphasis on spoken Hindi?", "Absolutely. We incorporate conversational drills and interactive speaking sessions in every class."], ["Are there online versions of all courses?", "Most of our core programs are available in a live-online format with interactive virtual classrooms."], ["What is the maximum class size?", "To ensure personalized attention, we limit our physical batches to 20 students and online batches to 15."], ["Can I switch from offline to online mode?", "Yes, mode transfers are allowed at the start of a new module, subject to availability."], ["Do you offer corporate training?", "Yes, we design customized \"Hindi for Business\" modules for corporate teams and government institutions."], ["How do I apply for a course?", "Applications can be submitted via our online student portal or in person at any of our branches."], ["What are the eligibility criteria?", "Eligibility varies. Beginner levels have no prerequisites; higher levels require previous certificates."], ["What is the fee structure?", "Fees are structured per level. Please request a detailed brochure via email or contact our office."], ["When is the next enrollment deadline?", "Enrollments usually close 3 days before the batch start date. Check the Updates page for the latest batch updates."], ["Can I get a refund if I withdraw?", "No. Fees are not refundable under any circumstances, so please choose your course and batch carefully before you pay."], ["Are international students eligible?", "Yes, we have many international students who join via our online portal. Special orientation is provided for non-native speakers."], ["What payment methods are accepted?", "We accept UPI, and cash at our branch offices. We do not accept credit or debit cards."], ["Can I pause my course and resume later?", "Yes, students can take a \"semester break\" and rejoin the next available batch within 3 months. A rejoining fee of ₹3,000 applies."], ["Do you have a library?", "Yes, our Kotagiri campus houses an extensive library of Hindi literature and research papers, available to all enrolled students."], ["Is technical support available for online classes?", "Yes, our IT helpdesk is available 1 hour before and during all online sessions to assist with connection issues."], ["Is there an alumni network?", "Yes. Our global alumni network meets online only."], ["Do you help with hostel accommodation?", "We do not arrange accommodation, but many PG accommodations are available near our centers."], ["Are there extracurricular cultural activities?", "We regularly host Hindi Diwas celebrations, kavi sammelans, and cultural workshops to immerse students in the heritage."], ["Who can join the Spoken Hindi classes?", "Anyone from age 4 to 45 can join. We have separate batches for students, homemakers and working professionals to ensure a comfortable learning environment."], ["Do you offer certificates for the courses?", "Yes. For Sabha exams, certificates are issued by Dakshina Bharat Hindi Prachar Sabha. For all other courses, JJ Institute issues the certificate, often co-branded with the relevant exam board."], ["Are online classes available?", "Yes, we offer interactive live online classes via Google Meet. They are just as engaging as our offline sessions, with shared whiteboards and recording facilities."]];
FAQS.push(['What are your office hours and timings?','Our office is open Monday to Saturday, 9:00 AM to 7:30 PM.'],
['What are the exam dates and last dates for registration?','Parichaya: register by 15 May or 15 November, and pay fees by 25 May or 25 November. Lower exams: register by 15 June or 15 December, and pay fees by 25 June or 24 December. Please confirm the current cycle with the office.'],
['How much is the admission fee?','The admission fee is ₹1,500. It covers initial registration only. Please contact the office for course fees.'],
['What is your phone number and email?','Call 0422 690 3111, 97905 90432 or 98659 03884, or email future@jjinstitute.co.in.'],
['What is the head office address?','No. 5/311-14A, Anandaya Enclave, Thudiyalur–Kanuvai Road, Panneermadai, Coimbatore 641017.'],
['When does the next batch start?',null],
['Do you teach French?','Yes. We offer online French coaching from A1 to C2, following the DELF and DALF framework.'],
['Do you offer school tuition?','Yes, for Grades 1 to 12 across CBSE, ICSE and State Boards, including Hindi, Maths and Science.']);
const chat=$('#chat'),cb=$('#chat-b');
{const SAME={fees:'fee',cost:'fee',price:'fee',charges:'fee',charge:'fee',money:'fee',where:'located',location:'located',place:'located',branch:'located',branches:'located',timing:'hours',timings:'hours',time:'hours',open:'hours',mobile:'phone',number:'phone',contact:'phone',mail:'email',enrol:'apply',enroll:'apply',join:'apply',admission:'apply',register:'apply',certificate:'certificates',certification:'certificates',hostel:'accommodation',stay:'accommodation',room:'accommodation',maths:'tuition',science:'tuition',duration:'duration',long:'duration',months:'duration',weekend:'weekend',evening:'weekend',starting:'start',starts:'start',begin:'start',classes:'class',online:'online',cash:'payment',pay:'payment',paying:'payment',upi:'payment',card:'payment',gpay:'payment',old:'age',child:'age',children:'age',kid:'age',kids:'age',son:'age',daughter:'age',dates:'date',last:'date',deadline:'date',books:'materials',book:'materials'};
  const STOP=new Set('a an the is are do does you your i we to of for in on at and or can what how when which who my me it there have has be with if any will offer provide please tell about know want need hindi institute jj course courses'.split(' '));
  const words=t=>(t.toLowerCase().match(/[a-z0-9]+/g)||[]).filter(w=>!STOP.has(w)).map(w=>SAME[w]||w).map(w=>w.length>4?w.replace(/(ing|s)$/,''):w);
  const idx=FAQS.map(([q,a])=>({q:new Set(words(q+' '+(KEYS[q]||''))),a:new Set(words(a||''))})),df={};idx.forEach(x=>new Set([...x.q,...x.a]).forEach(w=>df[w]=(df[w]||0)+1));
  const find=t=>{const w=[...new Set(words(t))];return idx.map((x,i)=>[w.reduce((n,k)=>n+(x.q.has(k)?3:x.a.has(k)?1:0)*Math.log(1+FAQS.length/(df[k]||1)),0)*(1+w.filter(k=>x.q.has(k)).length/(x.q.size+1)),i]).filter(x=>x[0]>3.5).sort((a,b)=>b[0]-a[0]).slice(0,3).map(x=>x[1])};
  const log=$('#chat-log'),sug=$('#chat-s'),body=$('#chat-q'),form=$('#chat-f');
  const say=(t,c)=>{const p=document.createElement('p');p.className=c;p.textContent=t;log.append(p);return p};
  const chips=l=>sug.replaceChildren(...l.map(i=>{const b=document.createElement('button');b.type='button';b.textContent=FAQS[i][0];b.onclick=()=>ask(FAQS[i][0],i);return b}));
  const ans=i=>FAQS[i][1]??(news.find(n=>/batch/i.test(n.text))?.text.replace(/\.?$/,'.')||'Please call the office for the next batch date.');
  const first=['When does the next batch start?','What are your office hours and timings?','How much is the admission fee?','Are there online versions of all courses?'].map(q=>FAQS.findIndex(f=>f[0]===q)).filter(i=>i>=0);
  const ask=(t,i)=>{const me=say(t,'me'),f=i===undefined?find(t):[i];
    if(f.length){say(ans(f[0]),'bot');chips(f.length>1?f.slice(1):first.filter(x=>x!==f[0]))}
    else{say('I don’t have an answer to that yet. Send your question on WhatsApp and our team will reply.','bot');const a=document.createElement('a');a.className='btn';a.textContent='Ask on WhatsApp';a.target='_blank';a.rel='noopener';a.href='https://wa.me/919865903884?text='+encodeURIComponent(t);log.append(a);chips(first)}
    body.scrollTop=me.offsetTop-body.offsetTop-8};
  say('Namaste! Ask me about courses, fees, batches or exams.','bot');chips(first);
  const open=o=>{chat.hidden=!o;cb.setAttribute('aria-expanded',o);document.body.classList.toggle('chatting',o);if(o&&matchMedia('(hover:hover)').matches)$('#chat-i').focus();if(!o)cb.focus()};
  cb.onclick=()=>open(chat.hidden);$('#chat-x').onclick=()=>open(false);addEventListener('keydown',e=>{if(e.key==='Escape'&&!chat.hidden)open(false)});
  $('#chat-ask').onsubmit=e=>{e.preventDefault();const t=$('#chat-i').value.trim();if(t){ask(t);$('#chat-i').value=''}};
  const view=f=>{form.hidden=!f;body.hidden=f;$('#chat-ask').hidden=f;if(f)$('#w-name').focus()};
  $('#chat-d').onclick=()=>view(true);$('#chat-back').onclick=()=>view(false);
  /* A real link opens WhatsApp, so browsers never block it as a pop-up */
  const wa=$('#chat-go'),vals=()=>Object.fromEntries(new FormData(form));let saved='';
  const fill=()=>{const v=vals();wa.href='https://wa.me/919865903884?text='+encodeURIComponent(`Hi JJ Institute, please contact me about classes.\n\nName: ${v['FULL NAME']}\nPhone: ${v['PHONE NUMBER']}\nI am a: ${v['AGE GROUP']}\nCourse: ${v['PREFERRED COURSE']}\nLearning mode: ${v['LEARNING MODE']}`)};
  form.addEventListener('input',fill);form.addEventListener('change',fill);
  form.onsubmit=e=>{e.preventDefault();wa.click()};
  wa.onclick=e=>{if(!form.reportValidity()){e.preventDefault();return}
    fill();const v=vals(),o=$('#chat-done'),key=JSON.stringify(v);o.hidden=false;o.textContent='Tap Send in WhatsApp to finish.';
    if(window.JJ_PREVIEW)o.append(' This is a preview, so nothing was saved to your sheet.');
    else if(key!==saved){saved=key;const d=new FormData();for(const k in v)d.append(`data[${k}]`,v[k]);d.append('data[Timestamp]',new Date().toLocaleString('en-IN'));d.append('data[SUBMISSION STATUS]','From chat button, sent to WhatsApp');
      fetch('https://sheetdb.io/api/v1/1v6cggux10ff9',{method:'POST',body:d,keepalive:true}).then(r=>{if(!r.ok)throw r.status;o.append(' We have also saved your details.')}).catch(()=>{saved=''})}
    setTimeout(()=>o.scrollIntoView({block:'nearest'}),50)};
}

/* Question search */
const q=$('#faq-search');
if(q)q.oninput=()=>{const t=q.value.trim().toLowerCase();let n=0;
  $$('.faqg').forEach(g=>{let k=0;$$('details',g).forEach(d=>{const y=d.textContent.toLowerCase().includes(t);d.hidden=!y;k+=y});g.hidden=!k;n+=k});$('#faq-none').hidden=n>0};

/* Forms: sent to the institute's SheetDB sheets, with the same column names as before.
   If sending fails, the visitor can send the same details on WhatsApp or by email. */
const dob=$('#e-dob'),cd=$('#e-cdate'),iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
if(dob){const n=new Date();cd.max=iso(n);n.setFullYear(n.getFullYear()-3);dob.max=iso(n)}
$$('form[data-title]').forEach(f=>f.addEventListener('submit',async e=>{
  e.preventDefault();
  const b=$('button.btn',f),o=$('.done',f),text=b.textContent;if(b.disabled)return;
  const show=(h,p,alt)=>{$('h3',o).textContent=h;$('p',o).textContent=p;$('.alt',o).hidden=!alt;o.hidden=false;o.focus();o.scrollIntoView({block:'center'})};
  const d=new FormData(),m=[f.dataset.title,''];
  for(const[k,v]of new FormData(f)){d.append(`data[${k}]`,v);if(String(v).trim())m.push(k+': '+v)}
  d.append('data[Timestamp]',new Date().toLocaleString('en-IN'));d.append('data[SUBMISSION STATUS]','Submitted');
  const t=m.join('\n');$('pre',o).textContent=t;
  $('.wa',o).href='https://wa.me/919865903884?text='+encodeURIComponent(t);
  $('.em',o).href='mailto:future@jjinstitute.co.in?subject='+encodeURIComponent(f.dataset.title)+'&body='+encodeURIComponent(t);
  if(window.JJ_PREVIEW)return show('This is a preview, so nothing was sent','On the live site this form goes straight to the institute.');
  b.disabled=true;b.textContent='Sending…';
  try{const r=await fetch(f.dataset.api,{method:'POST',body:d});if(!r.ok)throw r.status;f.reset();show('Sent',f.dataset.ok)}
  catch(x){show('We could not send your form','Please call 98659 03884, or send the same details on WhatsApp or by email.',true)}
  finally{b.disabled=false;b.textContent=text}
}));
$$('form[data-title]').forEach(f=>f.addEventListener('input',()=>{$('.done',f).hidden=true}));
}
