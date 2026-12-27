// Bahasa, kerangka metadata, pembaca cerita, Matching Engine, dan penyimpanan.
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lsBad=new Set();const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('adis:'+k)||'null');localStorage.setItem('adis:'+k,JSON.stringify(v));lsBad.delete(k)}catch(e){if(v!==undefined)lsBad.add(k);return null}};
/* Bahasa: t('English','Indonesia'). Untuk menambah bahasa, isi EXTRA.<kode> dengan pasangan teks Inggris -> terjemahan, lalu tambahkan ke LANGS. */
const LANGS=[['en','English'],['id','Bahasa Indonesia']],EXTRA={};
let lang=ls('lang')||(/^(id|in)\b/i.test(navigator.language||'')?'id':'en');if(!LANGS.some(l=>l[0]===lang))lang='en';
const t=(en,id)=>lang==='id'?id:(EXTRA[lang]?.[en]||en),tt=p=>t(p[0],p[1]);
const loc=()=>lang==='id'?'id-ID':'en-US';
const cap=s=>s?s[0].toUpperCase()+s.slice(1):'',num=(n,d=1)=>Number(n).toLocaleString(loc(),{minimumFractionDigits:d,maximumFractionDigits:d}),int=n=>Number(n).toLocaleString(loc());
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+(a.length>2?',':'')+t(' and ',' dan ')+a.at(-1);
const GEN={Animasi:'Animation',Keluarga:'Family',Komedi:'Comedy',Petualangan:'Adventure',Fantasi:'Fantasy',Romansa:'Romance','Fiksi Ilmiah':'Sci-Fi',Musikal:'Musical',Musik:'Music',Biografi:'Biography',Aksi:'Action',Horor:'Horror',Misteri:'Mystery',Kriminal:'Crime',Sejarah:'History'};
const genre=g=>t(GEN[g]||g,g);
const CTY={'Britania Raya':'United Kingdom',Jepang:'Japan','Amerika Serikat':'United States',Spanyol:'Spain',Prancis:'France',Jerman:'Germany','Korea Selatan':'South Korea'};
const country=k=>k.split(', ').map(x=>t(CTY[x]||x,x)).join(', ');
/* Skor film dari satu penilai, yaitu peneliti. r1 = skor lengkap, p1 = skor yang belum selesai. */
const ok4=r=>r&&r.every(x=>x!=null),avg=f=>{const r=R.films[f.i]?.r1;return ok4(r)?r:null},fm=x=>x==null?'–':Number.isInteger(x)?x:num(x);
const syn=f=>t(EN[f.i][0],f.p),note=(f,k)=>{const r=avg(f)?.map(Math.round);if(r&&r[k]!==f.e?.[k]){const x=tt(RUB[k][0][r[k]-1]).replace(/\.$/,'');return x[0].toLowerCase()+x.slice(1)}return t(EN[f.i][k+1],f.n[k])};
/* Adegan yang ditulis peneliti saat menilai, ikut tampil sebagai bukti */
const scene=f=>{const o=R.films[f.i],x=avg(f)&&o.why1?.trim();return x?t(' Scene to look for: ',' Contoh adegannya: ')+x.replace(/[.!?…]*$/,'')+'.':''};

const VARS=[['Cognitive Load',['How much effort the story takes to follow','Seberapa besar usaha untuk memahami cerita']],['Pacing',['How quickly the story develops','Seberapa cepat cerita berkembang']],['Conflict Intensity',['How strong the threat and tension are','Seberapa kuat ancaman dan ketegangannya']],['Visual Tone',['From dark and bleak to bright and warm','Dari gelap dan muram sampai cerah dan hangat']]];
const NEED=[
 [0,['a very simple story','cerita yang sangat sederhana'],['an easy story','cerita yang mudah diikuti'],['a moderately layered story','cerita yang cukup berisi'],['a layered story','cerita berlapis'],['a very complex story','cerita yang sangat kompleks']],
 [0,['a very gentle pace','tempo sangat santai'],['a relaxed pace','tempo santai'],['a moderate pace','tempo sedang'],['a fast pace','tempo cepat'],['a very fast pace','tempo sangat cepat']],
 [0,['almost no conflict','hampir tanpa konflik'],['light conflict','konflik ringan'],['moderate conflict','konflik sedang'],['strong conflict','konflik kuat'],['very intense conflict','konflik sangat intens']],
 [0,['very dark visuals','visual sangat gelap'],['dim visuals','visual redup'],['neutral visuals','visual netral'],['warm visuals','visual hangat'],['bright, warm visuals','visual cerah dan hangat']]];
/* Target berupa rentang [terendah, tertinggi] pada skala 1 sampai 5, mengikuti tabel pemetaan mood di dokumen metodologi */
const MOODS=[
 {id:'blue',q:'🥺',n:'Feeling Blue',d:['Sad, let down, lonely','Sedih, kecewa, kesepian'],o:['You chose Feeling Blue.','Kamu memilih Feeling Blue.'],t:[[2,3],[1,2],[2,3],[2,3]]},
 {id:'over',q:'😵‍💫',n:'Overwhelmed',d:['Busy mind, anxious, stressed','Pikiran penuh, cemas, stres'],o:['You chose Overwhelmed.','Kamu memilih Overwhelmed.'],t:[[1,2],[1,2],[1,2],[3,5]]},
 {id:'low',q:'😴',n:'Low Energy',d:['Tired, drained, need rest or a lift','Lelah, lemas, butuh rehat atau semangat'],o:['You chose Low Energy, so some picks are calm and some are lively.','Kamu memilih Low Energy, jadi ada pilihan yang tenang dan ada yang bersemangat.'],t:[[1,2],[2,4],[1,3],[4,5]]},
 {id:'rest',q:'🥱',n:'Restless',d:['Bored, not sure what to do','Bosan, jenuh, tidak tahu mau apa'],o:['You chose Restless.','Kamu memilih Restless.'],t:[[2,4],[4,5],[3,4],[3,5]]},
 {id:'good',q:'🤩',n:'Feeling Good',d:['Happy, upbeat, excited','Senang, bersemangat, antusias'],o:['You chose Feeling Good.','Kamu memilih Feeling Good.'],t:[[4,5],[3,5],[3,5],[1,5]]},
 {id:'thr',q:'🔥',n:'Craving Thrills',d:['Want something exciting and intense','Ingin sesuatu yang seru dan intens'],o:['You chose Craving Thrills.','Kamu memilih Craving Thrills.'],t:[[2,4],[4,5],[4,5],[1,3]]}];
/* any: cerita saja, tanpa mood yang dikenali. Semua nilai boleh, lalu dipersempit oleh kata di cerita. */
const ANY={id:'any',q:'',n:'',o:['These titles match the words in your story.','Judul ini sesuai dengan kata-kata di ceritamu.'],t:[[1,5],[1,5],[1,5],[1,5]]};
/* Emoji cadangan: sebagian perangkat (misalnya Windows lama) memecah emoji gabungan jadi dua atau menampilkan kotak kosong */
const EMO=(()=>{try{const H=document.body||document.documentElement,ff=getComputedStyle(H).fontFamily||'sans-serif',c=document.createElement('canvas');c.width=c.height=40;const x=c.getContext('2d',{willReadFrequently:true});x.font='28px '+ff;x.textBaseline='top';
 /* lebar diukur di halaman, bukan di canvas, supaya memakai font yang sama dengan yang terlihat */
 const w=s=>{const e=document.createElement('span');e.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;font-size:28px;font-style:normal';e.textContent=s;H.appendChild(e);const r=e.getBoundingClientRect().width;H.removeChild(e);return r},px=s=>{x.clearRect(0,0,40,40);x.fillText(s,2,4);return x.getImageData(0,0,40,40).data.join()},none=px('\u{1FBFF}');return s=>w(s)<w('😀')*1.4&&px(s)!==none}catch(e){return()=>true}})();
for(const[id,b]of[['blue','😢'],['over','😵'],['rest','😒'],['good','😄']]){const m=MOODS.find(x=>x.id===id);if(!EMO(m.q))m.q=b}
const mood=id=>id==='any'?ANY:MOODS.find(m=>m.id===id);

/* ---------- Pembaca cerita: aturan kata kunci dua bahasa, bukan deteksi emosi ---------- */
const NEG='(?:nggak|ngga|enggak|engga|gak|ga|tak|tidak|tanpa|jangan|bukan|not|no|dont|doesnt|isnt|without|nothing|never|less|avoid)\\s+(?:[a-z]+\\s+){0,3}?';
const RULES=[ // set: [indeks variabel, nilai]; nudge: geser nilai; only/not: label film; max: durasi
 ['(?:males|malas|ogah)\\s+(?:[a-z]+\\s+)?(?:mikir|berpikir|berat|berat berat|ribet|rumit)|'+NEG+'(?:mikir|berpikir|pikiran|rumit|ribet|bingung|berat|susah|think|thinking|complicated|complex|heavy|confusing|hard)',['no heavy thinking','tidak banyak berpikir'],{set:[[0,1]]}],
 [NEG+'(?:lambat|pelan|lama|lelet|ngebosenin|membosankan|bosenin|slow|boring|dull)',['moves quickly','cepat berkembang'],{set:[[1,5]]}],
 [NEG+'(?:horor|horror|seram|serem|hantu|takut|menakutkan|scary|ghosts?|creepy)',['no horror','tanpa horor'],{not:'horor'}],
 [NEG+'(?:tegang|menegangkan|intens|konflik|kekerasan|sadis|berantem|ribut|tense|intense|violent|violence|stressful|conflict)',['low conflict','konflik rendah'],{set:[[2,1]]}],
 [NEG+'(?:sedih|nangis|menangis|galau|baper|mewek|sad|cry|crying|depressing)',['not a sad one','tidak bikin sedih'],{set:[[2,2],[3,5]],not:'haru'}],
 [NEG+'(?:gelap|suram|muram|dark|gloomy|bleak)',['bright visuals','visual yang terang'],{set:[[3,5]]}],
 [NEG+'(?:lucu|komedi|romantis|animasi|kartun|cinta|funny|comedy|romantic|romance|animated|cartoons?|action|aksi)',null,{}],
 ['(?:film|movie|yang|cerita|something|nonton)\\s+(?:yang\\s+)?(?:sedih|sad)|sad\\s+(?:film|movie|story)|pengen nangis|mau nangis|pengin nangis|good cry',['touching','mengharukan'],{only:'haru'}],
 ['patah hati|putus cinta|putus|mantan|heartbroken|broken heart|breakup',['gentle distraction','hiburan yang lembut'],{set:[[0,[1,2]],[1,[2,3]],[2,[1,2]],[3,[4,5]]]}],
 ['sedih|galau|kecewa|kesepian|sendirian|down|terpuruk|bad ?mood|bete|sad|lonely|disappointed',['gentle on the heart','tidak terlalu berat'],{nudge:[[2,-1]]}],
 ['gabut|bosan|bosen|jenuh|suntuk|mati gaya|bored|restless',['grabs you quickly','cepat menarik perhatian'],{nudge:[[1,1]]}],
 ['plot twist|twists?|teka.?teki|misteri|cerdas|rumit|kompleks|bikin mikir|mikir|mystery|clever|smart|complex|makes me think|mind.?bending|puzzle',['makes you think','mengajak berpikir'],{set:[[0,4]]}],
 ['ringan|enteng|santai|gampang|simpel|simple|sederhana|mudah|rileks|light|easy|relaxing|relaxed|chill',['light and easy','ringan'],{set:[[0,1],[2,1]]}],
 ['lebih baik|terhibur|menghibur|hiburan|semangat|harapan|inspirati\\w*|motivasi|ceria|bahagia|optimis|feel better|cheer me up|uplifting|hopeful|inspiring|motivating|happy ending|senang|seneng|gembira|happy',['lifts the mood','memberi semangat'],{set:[[2,2],[3,5]]}],
 ['hangat|nyaman|adem|tenang|menenangkan|healing|cozy|cosy|warm|comforting|calm|calming|soothing|wholesome|heartwarming|menghangatkan|manis|gemes',['warm and calm','hangat dan tenang'],{set:[[2,1],[3,5]]}],
 ['seru|cepat|dinamis|langsung|epik|epic|keren|fun|exciting|fast|fast.?paced|gripping',['exciting from the start','langsung seru'],{set:[[1,5]]}],
 ['horor|horror|hantu|setan|seram|serem|jumpscare|scary|ghosts?|creepy',['horror','horor'],{set:[[2,5],[3,1]],only:'horor'}],
 ['tegang|menegangkan|thriller|thrilling|adrenalin|adrenaline|deg.?degan|mencekam|intens|intense|tense|suspense|aksi|action',['tense','menegangkan'],{set:[[2,5],[1,5]]}],
 ['lucu|ketawa|tertawa|komedi|ngakak|kocak|receh|gokil|lawak|humor|jenaka|funny|laugh|laughing|comedy|hilarious',['funny','lucu'],{only:'lucu'}],
 ['nangis|menangis|mewek|mengharukan|haru|terharu|cry|tearjerker|touching|moving',['touching','mengharukan'],{only:'haru'}],
 ['romantis|bucin|romance|romansa|cinta|romantic|love story',['romantic','romantis'],{only:'romantis'}],
 ['indonesia|indonesian|lokal',['Indonesian film','film Indonesia'],{only:'indonesia'}],
 ['animasi|kartun|anime|ghibli|pixar|animated|animation|cartoons?',['animated','animasi'],{only:'animasi'}],
 ['anak kecil|anak anak|anak ?ku|bocah|bocil|ponakan|keponakan|kids|children|toddlers?',['suitable for children','cocok untuk anak'],{kid:1}],
 ['keluarga|(?:kangen|rindu) (?:rumah|ibu|mama|ayah|papa|bapak)|homesick|orang tua|ortu|adik|kakak|family|parents',['about family','tema keluarga'],{only:'keluarga'}],
 ['serial|series|episode|maraton|marathon|binge|tv show',['a series','serial'],{only:'serial'}],
 ['sebentar|pendek|singkat|(?:di bawah|kurang dari|maksimal) (?:2|dua) jam|short|(?:under|less than) (?:2|two) hours',['under two hours','di bawah dua jam'],{max:119}],
 ['slow|slowly|pelan|lambat',['relaxed pace','tempo santai'],{set:[[1,2]]}],
 ['capek|cape|lelah|ngantuk|pusing|stres|stress|penat|cemas|gelisah|panik|overthinking|kepikiran|banyak pikiran|pikiran penuh|burnout|skripsi|deadline|anxious|worried|overwhelmed|tired|exhausted|stressed|drained|sleepy|burned out|burnt out',['not tiring','tidak melelahkan'],{nudge:[[0,-1],[2,-1]]}]
].map(([p,l,e],i)=>({i,re:new RegExp('(^|[^a-z])(?:'+p+')(?![a-z])','g'),l,e}));
function hear(text){let s=' '+text.toLowerCase().replace(/['’]/g,'').replace(/([a-z])\1{2,}/g,'$1').replace(/[^a-z0-9\s-]/g,' | ').replace(/\s+/g,' ')+' ';const out=[];
 for(const r of RULES){r.re.lastIndex=0;if(r.re.test(s)){r.re.lastIndex=0;s=s.replace(r.re,' | ');if(r.l)out.push(r)}}return out}

/* Mood terdekat dari cerita, dipakai hanya kalau orang tidak memilih mood. Urutan menentukan prioritas. */
const NEAR=[['blue','sedih|galau|kecewa|kesepian|sendirian|patah hati|putus|putus cinta|terpuruk|bad ?mood|bete|(?:ga|gak|nggak|ngga|no|un) ?mood|hampa|kosong|insecure|minder|patah semangat|empty|hopeless|nangis|menangis|down|sad|lonely|disappointed|heartbroken|breakup|crying'],['over','stres|stress|stressed|cemas|gelisah|panik|overthinking|kepikiran|banyak pikiran|pikiran penuh|pusing|mumet|puyeng|kewalahan|marah|kesal|kesel|jengkel|emosi|takut|khawatir|angry|annoyed|frustrated|scared|skripsi|deadline|anxious|worried|overwhelmed'],['low','capek|cape|lelah|melelahkan|lemas|lemes|ngantuk|penat|burnout|mager|tired|exhausted|drained|sleepy|burned out|burnt out|low energy'],['rest','gabut|bosan|bosen|jenuh|suntuk|mati gaya|bingung|bored|restless|cant decide'],['thr','tegang|menegangkan|thriller|thrilling|adrenalin|adrenaline|deg.?degan|mencekam|horor|horror|seram|serem|suspense|scary|tense|intense'],['good','senang|seneng|bahagia|gembira|happy|excited|good mood|jatuh cinta|berbunga|semangat|bersemangat']].map(([id,w])=>[id,new RegExp('(^|[^a-z])(?:'+w+')(?![a-z])')]);
const NOT1=new RegExp('(^|[^a-z])'+NEG+'[a-z]+','g');
function near(text){const s=' '+String(text||'').toLowerCase().replace(/['’]/g,'').replace(/([a-z])\1{2,}/g,'$1').replace(/[^a-z0-9\s-]/g,' | ').replace(/\s+/g,' ')+' ',a=s.replace(/(?:yang|film|movie|cerita|biar|supaya|bikin|something|feel|more)\s+(?:lebih\s+)?(?:sedih|sad|nangis|senang|seneng|bahagia|gembira|happy|semangat|bersemangat)/g,' | ').replace(/(^|[^a-z])(?:ga|gak|nggak|ngga|no|un) ?mood(?![a-z])/g,'$1bete').replace(NOT1,' | ');return NEAR.find(x=>x[1].test(a))?.[0]||null}

/* ---------- Data yang bisa diubah peneliti ---------- */
const DEF=Object.fromEntries(MOODS.map(m=>[m.id,{t:m.t,w:[25,25,25,25]}]));
const R={config:{},films:{},sessions:{}},touched=new Set(),queue={};let db=null,dl=null,as=null,dbOK=false;
/* Data tersimpan bisa rusak atau berasal dari versi lama, jadi diperiksa sebelum dipakai */
const rng=a=>Array.isArray(a)&&a.length===4&&a.every(r=>Array.isArray(r)&&r.length===2&&r.every(x=>Number.isInteger(x)&&x>=1&&x<=5)&&r[0]<=r[1]);
const isObj=x=>!!x&&typeof x==='object'&&!Array.isArray(x),q4=a=>Array.isArray(a)&&a.length===4&&a.every(x=>x==null||(typeof x==='number'&&x>=1&&x<=5));
/* Pengaturan beranda: ask = bagian Bingung mau nonton apa? Awalnya disembunyikan. */
const askOn=()=>R.config.home?.ask===true;
function clean(c,v){if(c==='config'&&isObj(v)&&typeof v.ask==='boolean')return{ask:v.ask,...(v.remote===true?{remote:true,limit:[0,3,5,10].includes(v.limit)?v.limit:0,showT:v.showT===true}:{})};if(!isObj(v))return null;if(c==='films'){const o={...v};for(const k of ['r1','p1'])if(o[k]&&!q4(o[k]))delete o[k];if(o.y1&&!(Array.isArray(o.y1)&&o.y1.length===4&&o.y1.every(x=>typeof x==='string')))delete o.y1;if(o.yt&&!/^[\w-]{11}$/.test(o.yt))delete o.yt;for(const k of['poster','hero','vid','tt','src1','why1'])if(o[k]&&typeof o[k]!=='string')delete o[k];if(o.im&&!(isObj(o.im)&&typeof o.im.r==='number'&&typeof o.im.v==='number'))delete o.im;return o}
 if(c==='sessions'){if(v.blind&&!(Array.isArray(v.blind)&&v.blind.every(b=>isObj(b)&&'AB0'.includes(b.pick))))v={...v,blind:null}}if(c==='sessions')return typeof v.code==='string'&&'AB'.includes(v.group)&&v.group?v:null;return'en'in v||'id'in v||rng(v.t)?v:null}
const lsArr=k=>{const v=ls(k);return Array.isArray(v)?v.filter(x=>typeof x==='string'):[]};
for(const c in R){const v=ls(c);if(isObj(v))for(const k in v){const x=clean(c,v[k]);if(x)R[c][k]=x}}
function push(c,id){if(!db)return;const k=c+'/'+id;queue[k]=(queue[k]||Promise.resolve()).then(async()=>{const v=R[c][id];try{v?await db.doc(k).set(JSON.parse(JSON.stringify(v))):await db.doc(k).delete();dbOK=true}catch(e){dbOK=false}where()})}
function save(c,id,v){if(v)R[c][id]=v;else delete R[c][id];ls(c,R[c]);touched.add(c+'/'+id);push(c,id);if(!db)where()}
/* Mulai dari nol. Penanda waktu di server membuat salinan lama di perangkat lain ikut terhapus. */
function wipe(at){for(const c in R){for(const k in R[c])delete R[c][k];ls(c,R[c])}for(const k of['saved','seen','run','bk'])ls(k,null);ls('rz',at);touched.clear();try{sessionStorage.removeItem('adis:s')}catch(e){}}
/* Tidak tersimpan di mana pun: peringatkan peneliti, jangan sampai mengira aman */
let lostAt=0;const LOST=()=>t('Not saved. This browser’s storage is full or blocked. Download a backup now.','Belum tersimpan. Penyimpanan browser ini penuh atau diblokir. Unduh cadangan sekarang.');
function where(){const e=$('#where'),bad=(lsBad.has('films')||lsBad.has('sessions')||lsBad.has('config'))&&!(db&&dbOK);if(e)e.classList.toggle('lost',bad);if(bad){if(e)e.textContent=LOST();if(touched.size&&!S.test&&Date.now()-lostAt>15000){lostAt=Date.now();toast(LOST())}return}if(e)e.textContent=db&&dbOK?t('Changes and test results are saved with this prototype, so you can open them on your other devices.','Perubahan dan hasil uji tersimpan bersama prototipe ini, jadi bisa dibuka dari perangkatmu yang lain.'):t('Changes and test results are saved in this browser only. Download a backup after each session to keep it safe.','Perubahan dan hasil uji hanya tersimpan di browser ini. Unduh cadangan setelah tiap sesi supaya aman.')}
/* Keempat variabel berbobot sama. Peneliti hanya mengatur target. */
const eng=id=>({t:(id==='any'?ANY:R.config[id]||DEF[id]).t,w:[25,25,25,25]}),twins=()=>MOODS.flatMap((a,i)=>MOODS.slice(i+1).filter(b=>eng(a.id).t.every((x,k)=>x+''===eng(b.id).t[k]+'')).map(b=>[a,b])),moved=()=>MOODS.filter(m=>eng(m.id).t.some((x,k)=>x+''!==DEF[m.id].t[k]+'')),E=f=>avg(f)||f.e,info=f=>({r:f.r,v:f.v,...(R.films[f.i]?.im||{})});
/* Film yang dipakai di prototipe. Film dengan off:true tetap ada di Data film. */
const ON=()=>FILMS.filter(f=>!R.films[f.i]?.off);
function film(id){return FILMS.find(f=>f.i===id)||SERIES.find(f=>f.i===id)}

/* ---------- Matching Engine ---------- */
/* gap: jarak skor film ke rentang target, 0 kalau masih di dalam rentang. mid: titik wakil untuk kalimat. */
const gap=(x,[a,b])=>x<a?a-x:x>b?x-b:0,mid=([a,b])=>b<=2?Math.max(a,2):a>=4?4:Math.round((a+b)/2),free=r=>r[1]-r[0]>3,rt=r=>r[0]===r[1]?''+r[0]:r[0]+'–'+r[1],needTxt=(k,x)=>free(x)?null:x[1]-x[0]<2?tt(NEED[k][mid(x)]):t(`${NEED[k][x[0]][0]} to ${NEED[k][x[1]][0]}`,`${NEED[k][x[0]][1]} sampai ${NEED[k][x[1]][1].replace(/^(cerita( yang)?|tempo|konflik|visual) /,'')}`),needs=T=>T.t.map((x,k)=>needTxt(k,x)).filter(Boolean),lim=x=>Math.max(1,Math.min(5,x));
function target(id,chips){const b=eng(id),T=[...b.t],w=[...b.w],hit=new Set();
 for(const c of chips)for(const[k,d]of c.e.nudge||[]){T[k]=T[k].map(x=>lim(x+d));hit.add(k)}
 for(const c of chips)for(const[k,v]of c.e.set||[]){T[k]=Array.isArray(v)?v:v<=2?[1,2]:v>=4?[4,5]:[3,3];hit.add(k)}
 for(const k of hit)w[k]+=12;const s=w.reduce((a,b)=>a+b,0);return{t:T,w:s?w.map(x=>x/s):[.25,.25,.25,.25]}}
/* Titik paling pas di dalam rentang: ujung skala kalau rentangnya menyentuh 1 atau 5, selain itu titik tengahnya.
   fine: 0 di titik paling pas, sampai 0,5 langkah di tepi rentang yang paling jauh. Rentang 1-5 berarti bebas, jadi selalu 0. */
const ideal=([a,b])=>a===1?1:b===5?5:(a+b)/2;
function fine(x,r){if(free(r))return 0;const i=ideal(r),D=[];for(let v=r[0];v<=r[1];v++)D.push(Math.abs(v-i));const lo=Math.min(...D),hi=Math.max(...D),c=Math.max(r[0],Math.min(r[1],x));return hi>lo?.5*(Math.abs(c-i)-lo)/(hi-lo):0}
const scoreBy=(e,T,d)=>{let s=0,W=0;e.forEach((x,k)=>{if(x==null)return;W+=T.w[k];s+=T.w[k]*d(x,T.t[k])/4});return W?100*(1-s/W):0};
const score=(e,T)=>scoreBy(e,T,(x,r)=>gap(x,r)+fine(x,r));
/* base: hanya melihat masuk atau tidaknya ke rentang target */
const base=(e,T)=>scoreBy(e,T,gap);
/* Low Energy: judul yang nilainya sama ditampilkan bergantian, tenang lalu bersemangat */
function mix(L){const o=[];for(let i=0;i<L.length;){let j=i;while(j<L.length&&L[j].miss.length===L[i].miss.length&&Math.abs(L[j].b-L[i].b)<1e-9)j++;const g=L.slice(i,j),a=g.filter(x=>E(x.f)[1]<3),b=g.filter(x=>!(E(x.f)[1]<3));const[c,d]=a.length&&b.length&&b[0].s>a[0].s?[b,a]:[a,b];while(c.length||d.length){if(c.length)o.push(c.shift());if(d.length)o.push(d.shift())}i=j}return o}
const KID=['G','PG','SU','TV-Y7','TV-G'];
function rank(id,chips,seen=[]){const T=target(id,chips),miss=f=>chips.filter(c=>(c.e.only&&!f.x.includes(c.e.only))||(c.e.not&&f.x.includes(c.e.not))||(c.e.max&&f.m>c.e.max)||(c.e.kid&&!KID.includes(f.l||f.u)));
 const L=ON().filter(f=>!seen.includes(f.i)).map(f=>{const m=miss(f);return{f,s:score(E(f),T),b:base(E(f),T),ok:!m.length,miss:m}}).sort((a,b)=>a.miss.length-b.miss.length||b.s-a.s||info(b.f).r-info(a.f).r||a.f.t.localeCompare(b.f.t));return{T,all:id==='low'?mix([...L].sort((a,b)=>a.miss.length-b.miss.length||b.b-a.b||b.s-a.s)):L}}
const aspects=(f,T)=>E(f).map((x,k)=>({k,x,d:x==null?9:gap(x,T.t[k]),w:T.w[k]}));
// Kalimat penghubung ciri film dan kebutuhan pengguna: [variabel][target rendah, sedang, tinggi]
const LINK=[
 [[['You don’t need to remember many details to enjoy it.','Kamu tidak perlu mengingat banyak detail untuk menikmatinya.'],['It suits a moment when your head would rather rest.','Cocok saat kepala sedang ingin istirahat.'],['If your attention drifts, it is easy to step back in.','Kalau perhatianmu teralih, kamu mudah masuk lagi ke ceritanya.'],['You won’t spend your energy working out who did what.','Tenagamu tidak habis untuk memahami siapa melakukan apa.'],['You can sink into it without much explanation.','Kamu bisa langsung larut tanpa banyak penjelasan.']],
  [['There is enough in it to keep you curious without feeling like homework.','Cukup berisi untuk menjaga rasa ingin tahumu tanpa terasa seperti tugas.'],['It gives you something to guess along the way.','Ada yang bisa kamu tebak sepanjang jalan.'],['It holds your attention without wearing you out.','Perhatianmu terpakai, tapi tidak sampai kewalahan.'],['Good if you don’t want a flat story.','Pas kalau kamu ingin cerita yang tidak datar.'],['The details give you a reason to keep watching.','Detailnya memberi alasan untuk terus menonton.']],
  [['It leaves room to guess and think, as you asked.','Kamu punya ruang untuk menebak dan berpikir, seperti yang kamu cari.'],['You will keep putting the pieces together.','Kamu akan terus menyusun potongan ceritanya.'],['It rewards your full attention.','Film ini layak ditonton dengan perhatian penuh.'],['There is still plenty to talk about afterwards.','Selesai menonton pun masih ada yang bisa dibahas.'],['Your curiosity always has something to feed on.','Rasa penasaranmu terus diberi bahan.']]],
 [[['You can take it slowly without feeling chased.','Kamu bisa menikmatinya pelan-pelan tanpa merasa dikejar.'],['The pauses give you time to rest too.','Jedanya memberi waktu untuk ikut beristirahat.'],['The rhythm is right for closing a long day.','Iramanya pas untuk menutup hari yang panjang.'],['You don’t have to stay on alert.','Kamu tidak perlu terus waspada.'],['There is time to simply take in the mood.','Ada waktu untuk sekadar menikmati suasananya.']],
  [['It moves enough to keep you out of your own thoughts.','Cukup bergerak supaya kamu tidak tenggelam dalam pikiran sendiri.'],['The rhythm keeps your attention without tiring you.','Ritmenya menjaga perhatian tanpa melelahkan.'],['It takes you forward one step at a time.','Kamu diajak maju sedikit demi sedikit.'],['It never rushes, and never keeps you waiting long.','Tidak terburu-buru, tapi juga tidak membuatmu menunggu lama.'],['You have time to feel each change.','Kamu punya waktu untuk merasakan setiap perubahan.']],
  [['You are unlikely to reach for your phone.','Kecil kemungkinan kamu tergoda membuka ponsel.'],['Boredom rarely gets a chance.','Rasa jenuh jarang sempat muncul.'],['Its energy is catching.','Energinya menular ke penonton.'],['Something new keeps pulling you back in.','Selalu ada hal baru yang menarik perhatianmu lagi.'],['It suits you if you don’t want to wait long.','Pas untuk kamu yang tidak ingin menunggu lama.']]],
 [[['You won’t have to carry any new tension.','Kamu tidak perlu ikut menanggung ketegangan baru.'],['It is a safe choice when you need room to breathe.','Aman ditonton saat kamu butuh ruang bernapas.'],['It won’t pull you somewhere too heavy.','Perasaanmu tidak ditarik ke tempat yang terlalu berat.'],['You can watch without feeling on edge.','Kamu bisa menonton tanpa rasa was-was.'],['Its troubles won’t follow you after the credits.','Bebannya tidak akan ikut terbawa setelah film selesai.']],
  [['The stakes are enough to make you care.','Taruhannya cukup terasa sehingga kamu punya alasan untuk peduli.'],['There is pressure, but you still get to breathe.','Ada tekanan, tapi kamu masih diberi waktu bernapas.'],['It has just enough tension to shake off the flatness.','Tegangnya pas untuk mengusir rasa datar.'],['You will have someone to root for.','Kamu punya tokoh untuk didukung sampai akhir.'],['The problem is strong enough to keep you there.','Masalahnya cukup kuat untuk membuatmu bertahan.']],
  [['This is where the adrenaline you want comes from.','Inilah sumber adrenalin yang kamu cari.'],['Your heart has a reason to beat faster.','Jantungmu punya alasan untuk berdetak lebih cepat.'],['It is hard to tell when things will be safe.','Sulit menebak kapan keadaan akan aman.'],['You will hold your breath with the characters.','Kamu akan ikut menahan napas bersama tokohnya.'],['The pressure makes every choice feel important.','Tekanannya membuat setiap keputusan terasa penting.']]],
 [[['The darkness brings the threat closer.','Gelapnya membuat ancaman terasa lebih dekat.'],['That mood feeds the tension you want.','Suasana itu memperkuat rasa tegang yang kamu inginkan.'],['It keeps your eyes and ears alert.','Mata dan telingamu dibuat terus siaga.'],['It works best with the lights down.','Paling terasa kalau ditonton dengan lampu diredupkan.'],['The atmosphere adds to the suspicion.','Atmosfernya ikut membangun rasa curiga.']],
  [['The mix keeps the mood balanced.','Perpaduan itu menjaga suasana tetap seimbang.'],['It is easy on the eyes.','Matamu tidak cepat lelah.'],['The look follows the story.','Suasananya mengikuti isi cerita.'],['It is neither too bright nor too heavy.','Tidak terlalu cerah, tidak terlalu menekan.'],['The shifts feel natural.','Perubahannya terasa alami.']],
  [['Light like this helps the mood feel lighter.','Cahaya seperti ini membantu suasana hati terasa lebih ringan.'],['It is pleasant to look at, even if you only want to lean back.','Enak dipandang, bahkan saat kamu hanya ingin bersandar.'],['You can feel the warmth in the picture itself.','Kehangatannya terasa dari gambarnya.'],['The screen feels friendly rather than pressing.','Layar terasa ramah, bukan menekan.'],['The colours help keep things positive.','Warnanya ikut menjaga perasaan tetap positif.']]]];
/* Serial disebut serial, bukan film */
const why=(f,...a)=>{const w=whyF(f,...a);return f.tv?w.replace(/\b([Ff])ilm ini\b/g,(m,c)=>c==='F'?'Serial ini':'serial ini').replace(/\b(T|t)his film\b/g,'$1his series').replace('setelah film selesai','setelah serial selesai'):w};
/* Cerita yang menyebut keinginan mengakhiri hidup atau melukai diri: tampilkan bantuan. Tidak dicatat di hasil uji. */
const CARE=/bunuh diri|\b(?:mau|pengen|pengin|pingin|ingin|mending|lebih baik|kepikiran|rasanya)\s+(?:aku\s+)?mati\b|mati (?:aja|saja)|(?:akhiri|mengakhiri|ngakhirin) hidup|(?:gak|ga|nggak|ngga|enggak|tidak|tak)\s+(?:mau|pengen|pengin|ingin|kuat|sanggup)\s+hidup|(?:capek|cape|lelah|males|malas) hidup|(?:nyakitin|menyakiti|melukai|lukain|nyilet) (?:diri|tangan)|suicid|kill myself|want to die|wanna die|end my life|hurt(?:ing)? myself|self.?harm/i;
const care=()=>CARE.test(S.text||'')?`<div class="care" role="note"><b>${t('That sounds really heavy.','Kedengarannya berat sekali.')}</b><p>${t('You don’t have to go through it alone. You can talk to someone now, 24 hours a day, through Healing119 from the Ministry of Health.','Kamu tidak harus melewatinya sendirian. Kamu bisa bicara dengan seseorang sekarang, 24 jam, lewat Healing119 dari Kementerian Kesehatan.')}</p><p><a href="tel:119">${t('Call 119, extension 8','Telepon 119, ekstensi 8')}</a> ${t('or open','atau buka')} <a href="https://healing119.id" target="_blank" rel="noopener">healing119.id</a></p></div>`:'';
const leadO=id=>{const x=tt(mood(id).o);return S.mood||id==='any'?x:x.replace('Kamu memilih','Ceritamu paling dekat dengan').replace('You chose','Your story is closest to')};
function whyF(f,id,chips,T,full,j=0){const a=aspects(f,T),top=a.filter(x=>x.d<=1&&!free(T.t[x.k])).sort((p,q)=>q.w*(1-q.d/4)-p.w*(1-p.d/4)||p.d-q.d);
 const pick=top.slice(0,2),vis=top.find(x=>x.k===3),third=vis&&!pick.includes(vis)?vis:top[2];
 const tier=x=>{const v=x.d?mid(T.t[x.k]):Math.round(x.x),n=v<3?0:v===3?1:2;return x.k===3&&!n&&T.t[2][1]<4?1:n};
 const say=x=>(x.k===3?t('Visually, ','Dari sisi visual, ')+note(f,3):cap(note(f,x.k)))+'.',lk=x=>tt(LINK[x.k][tier(x)][(j+x.k)%5]);
 const bad=a.filter(x=>x.d>=2&&x.d<9).sort((p,q)=>q.d*q.w-p.d*p.w)[0];
 return(full?leadO(id)+(chips.length?t(' From what you shared, ADIS picked up: ',' Dari ceritamu, ADIS menangkap: ')+list(chips.map(c=>tt(c.l)))+'.':'')+' ':'')+(pick.length?pick.map(x=>say(x)+' '+lk(x)).join(' ')+(third?' '+say(third):''):T.t.every(free)?cap(note(f,0))+'. '+say({k:3}):t('This film is not very close to what you need, but it is among the nearest in this sample catalogue.','Film ini belum terlalu dekat dengan kebutuhanmu, tapi termasuk yang paling mendekati di katalog contoh ini.'))+(bad?t(' Good to know: ',' Yang perlu kamu tahu: ')+note(f,bad.k)+'.':'')+scene(f)}
