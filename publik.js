/* Tambahan untuk versi publik: pengantar di beranda, halaman Data dan bukti, dan penanda sumber data.
   Dimuat paling akhir. Saat sesi uji peserta berjalan, semua tambahan ini disembunyikan. */
const BK={q:'',mood:'over',kind:'',cell:null,open:null};
const FEW=10000; /* di bawah angka ini jumlah suara IMDb ditandai sampel kecil */
const few=f=>info(f).v<FEW;
const n2=x=>Number(x).toLocaleString(loc(),{maximumFractionDigits:2});
const tag=(k,w)=>`<span class="tg ${k}">${w}</span>`;
const TG={
 akt:()=>tag('akt',t('Actual data','Data aktual')),
 nil:()=>tag('nil',t('Researcher’s rating','Penilaian peneliti')),
 buat:()=>tag('buat',t('Made for this prototype','Dibuat untuk prototipe')),
 sim:()=>tag('smu',t('Simulated','Simulasi')),
 tid:()=>tag('tid',t('Not available','Tidak tersedia'))};

/* ---------- Beranda: siapa penggunanya, masalahnya, dan keputusan yang dibantu ---------- */
/* Kotak di bawah banner, tepat di atas baris Populer Sejak 2015. Emoji mana pun membuka halaman ADIS tanpa memilihkan mood.
   Tampil sejak awal. Ketuk kata ADIS di kaki halaman 5 kali untuk menyembunyikan atau menampilkannya di browser ini. */
const boxOn=()=>ls('kotak')!==false;
const intro=()=>`<section class="ask pbl"><div><h2>${t('Can’t decide what to watch?','Bingung mau nonton apa?')}</h2>
 <p>${t('ADIS recommends five titles that suit your mood, with the reason each one fits.','ADIS merekomendasikan lima judul yang sesuai dengan <span style="white-space:nowrap">mood-mu</span>, lengkap dengan alasan kenapa judul itu cocok.')}</p></div>
 <div>${MOODS.map(m=>`<button data-act="toAdis" ><span aria-hidden="true">${m.q}</span>${m.n}</button>`).join('')}</div></section>`;
{const home0=P.home;P.home=()=>{let h=home0();if(S.test)return h;
 h=h.replace(/<section class="ask">[\s\S]*?<\/section>/,'');
 return boxOn()?h.replace('<section class="sec">',intro()+'<section class="sec">'):h}}
Object.assign(A,{toAdis(){S.mood=null;S.page=0;S.go=1;nav('adis')},
 askTog(d){const v=d.v?d.v==='true':!boxOn();ls('kotak',v);save('config','home',{...R.config.home,ask:v});const y=scrollY;route();scrollTo(0,y);toast(v?t('The mood box is shown','Kotak mood di beranda ditampilkan'):t('The mood box is hidden','Kotak mood di beranda disembunyikan'))}});

/* ---------- Data dan bukti ---------- */
const parts=(f,T)=>E(f).map((x,k)=>({x,r:T.t[k],g:gap(x,T.t[k]),n:fine(x,T.t[k])}));
const bkList=()=>{const T=target(BK.mood,[]),q=BK.q.toLowerCase().trim();
 return ON().map(f=>({f,s:score(E(f),T)})).filter(({f})=>(!q||(f.t+' '+(f.o||'')+' '+f.d+' '+f.a).toLowerCase().includes(q))&&(!BK.kind||(BK.kind==='tv'?f.tv:BK.kind==='few'?few(f):!f.tv))&&(!BK.cell||Math.round(E(f)[BK.cell[0]])===BK.cell[1]))
  .sort((a,b)=>b.s-a.s||a.f.t.localeCompare(b.f.t))};
function bkRow({f,s}){const T=target(BK.mood,[]),o=R.films[f.i]||{},P4=parts(f,T),sum=P4.reduce((a,p)=>a+p.g+p.n,0),so=SOURCES[f.s],mine=!!avg(f);
 return`<details class="d bk" data-bk="${f.i}" ${BK.open===f.i?'open':''}><summary><span><b>${esc(f.t)}</b> <span class="dim">${f.y}${f.tv?', '+t('series','serial'):''}</span>${few(f)?' '+tag('few',t('Small sample','Sampel kecil')):''}</span><span class="bs"><b>${Math.round(s)}</b><span class="sm dim">/100</span></span></summary>
 <div class="bb"><h3>${t('How the number is made','Dari mana angkanya')}</h3>
 <div class="scroll"><table><tr><th>${t('Variable','Variabel')}</th><th class="n">${t('Film score','Skor film')}</th><th class="n">${t('Mood target','Target mood')}</th><th class="n">${t('Difference','Selisih')}</th></tr>${P4.map((p,k)=>`<tr><td>${VARS[k][0]}</td><td class="n">${fm(p.x)}</td><td class="n">${p.r[0]}–${p.r[1]}</td><td class="n">${n2(p.g+p.n)}</td></tr>`).join('')}</table></div>
 <p class="rm">Mood Match = 100 × (1 − (${P4.map(p=>n2(p.g+p.n)).join(' + ')}) ÷ 4 ÷ 4) = <b>${n2(100*(1-sum/16))}</b></p>
 <h3>${t('Why each score was given','Alasan tiap skor')} ${mine?TG.nil():TG.tid()}</h3>${mine?`<dl class="wy">${VARS.map((v,k)=>`<div><dt>${v[0]} <b>${fm(E(f)[k])}</b></dt><dd>${esc(o.y1?.[k]||t('Not available','Tidak tersedia'))}</dd></div>`).join('')}</dl>`:`<p>${t('Not available','Tidak tersedia')}</p>`}
 <h3>${t('Scene that shows it','Adegan yang mewakili')} ${TG.nil()}</h3><p>${esc(o.why1||t('Not available','Tidak tersedia'))}</p>
 <h3>${t('Evidence noted','Catatan bukti')} ${tag('akt',t('IMDb and YouTube','IMDb dan YouTube'))}</h3><p>${esc(o.src1||t('Not available','Tidak tersedia'))}</p>
 <h3>${t('Film facts','Fakta film')} ${tag('akt',t('From IMDb','Bersumber dari IMDb'))}</h3><p>IMDb ${num(info(f).r)}, ${int(info(f).v)} ${t('votes','suara')}. ${t('Recorded through','Dicatat lewat')} ${esc(so.name)}, ${esc(so.note)}. ${t('Age rating','Klasifikasi usia')}: ${code(f)||t('not available','tidak tersedia')}.${few(f)?' '+t('This title has fewer than 10,000 IMDb votes.','Judul ini punya kurang dari 10.000 suara di IMDb.'):''}</p>
 <div class="row"><a class="btn" href="${url(f)}" target="_blank" rel="noopener">${t('Check on IMDb','Cek di IMDb')}</a><button class="btn" data-act="open" data-id="${f.i}" data-src="katalog">${t('Open title page','Buka halaman judul')}</button></div></div></details>`}
function bkOut(){const e=$('#bkOut');if(!e)return;const L=bkList(),c=BK.cell;
 e.innerHTML=`<div class="rowh" style="margin:calc(16*var(--u)) 0 calc(6*var(--u))"><p class="dim" role="status">${L.length} ${t('of','dari')} ${ON().length} ${t('titles','judul')}${c?`, ${VARS[c[0]][0]} = ${c[1]}`:''}</p>${c||BK.q||BK.kind?`<button class="link" data-act="bkClear">${t('Clear filters','Hapus filter')}</button>`:''}</div>${L.length?L.map(bkRow).join(''):`<p>${t('No title matches these filters.','Tidak ada judul yang cocok dengan filter ini.')}</p>`}`;
 $$('.hm button').forEach(b=>b.setAttribute('aria-pressed',!!c&&+b.dataset.v===c[0]&&+b.dataset.n===c[1]))}
P.bukti=()=>{const L=ON(),N=L.length,mine=L.filter(avg).length,cnt=(k,n)=>L.filter(f=>Math.round(E(f)[k])===n).length,mean=k=>L.reduce((a,f)=>a+E(f)[k],0)/N,nf=L.filter(few).length,na=L.filter(f=>!code(f)).length;
 const IM=()=>tag('akt',t('From IMDb','Bersumber dari IMDb'));
 const SR=[
  [t('Title, year, cast, genre, length','Judul, tahun, pemeran, genre, durasi'),IM(),t(`${N} films and series selected and recorded from IMDb.`,`${N} film dan serial yang dipilih dan dicatat dari IMDb.`)],
  [t('Rating and number of votes','Rating dan jumlah suara'),IM(),t('IMDb figures, with the date noted for each title.','Angka IMDb, lengkap dengan catatan tanggal di tiap judul.')],
  [t('Age rating','Klasifikasi usia'),IM(),na?t(`Not available for ${na} titles.`,`Tidak tersedia untuk ${na} judul.`):''],
  [t('Evidence for each score','Catatan bukti tiap skor'),tag('akt',t('IMDb and YouTube','IMDb dan YouTube')),t('Collected by the researcher as the basis for scoring.','Dikumpulkan peneliti sebagai dasar penilaian.')],
  [t('Four scores and their reasons','Empat skor dan alasannya'),TG.nil(),t(`${mine*4} scores for ${mine} titles, based on that evidence and a 1 to 5 rubric.`,`${mine*4} skor untuk ${mine} judul, berdasarkan bukti itu dan rubrik skala 1 sampai 5.`)],
  ['Mood Match',tag('nil',t('Calculated','Dihitung')),t('A fixed formula on the researcher’s scores. No AI is involved in the calculation.','Rumus tetap dari skor peneliti. Hitungannya tidak memakai AI.')],
  [t('Synopses','Sinopsis'),TG.buat(),t('Rewritten in short form for this prototype.','Ditulis ulang secara singkat untuk prototipe ini.')],
  [t('Posters, film photos and trailers','Poster, foto film, dan trailer'),tag('akt',t('Rights holders’ work','Milik pemegang hak')),t('Shown only for this prototype.','Ditampilkan hanya untuk kebutuhan prototipe ini.')],
  [t('VELO platform and film playback','Platform VELO dan pemutaran film'),TG.sim(),t('Fictional platform.','Platform fiktif.')],
  [t('User test results','Hasil uji pengguna'),TG.tid(),t('Not in this version yet.','Belum ada di versi ini.')]];
 return`<div class="wrap pg"><h1>${t('Data and evidence','Data dan bukti')}</h1><p class="lead">${t('Every Mood Match can be traced back to the scores and reasons for that film.','Setiap angka Mood Match bisa ditelusuri sampai skor dan alasan di baris filmnya.')}</p>
 <div class="kp" style="margin-top:calc(22*var(--u))"><div><strong>${N}</strong>${t('real titles','judul asli')} (${L.filter(f=>!f.tv).length} film, ${L.filter(f=>f.tv).length} ${t('series','serial')})</div><div><strong>${mine}/${N}</strong>${t('rated by the researcher','dinilai peneliti')}</div><div><strong>0</strong>${t('simulated scores in the match','skor simulasi dalam pencocokan')}</div><div><strong>${nf}</strong>${t('titles with a small IMDb sample','judul bersampel IMDb kecil')}</div></div>
 <section class="sec"><h2>${t('Where the data comes from','Asal datanya')}</h2><div class="srcs">${SR.map(r=>`<div><b>${r[0]}</b><span>${r[1]}</span><p class="dim">${r[2]}</p></div>`).join('')}</div></section>
 <section class="sec"><h2>${t('Spread of the scores','Sebaran skor')}</h2><p class="dim" style="margin-top:calc(6*var(--u))">${t('Tap a number to see its films.','Ketuk satu angka untuk melihat film di dalamnya.')}</p>
 <div class="hm" role="group" aria-label="${t('Number of titles per score','Jumlah judul per skor')}"><span></span>${[1,2,3,4,5].map(n=>`<span class="hh">${n}</span>`).join('')}<span class="hh">${t('Avg','Rata')}</span>${VARS.map((v,k)=>`<span class="hv">${v[0]}</span>${[1,2,3,4,5].map(n=>{const c=cnt(k,n);return`<button data-act="bkCell" data-v="${k}" data-n="${n}" aria-pressed="false" ${c?'':'disabled'} style="--c:${c/N}" aria-label="${v[0]} ${t('score','skor')} ${n}: ${c} ${t('titles','judul')}">${c}</button>`}).join('')}<span class="hh">${num(mean(k))}</span>`).join('')}</div></section>
 <section class="sec" id="bkS"><h2>${t('Evidence per title','Bukti per judul')}</h2><p class="dim" style="margin-top:calc(6*var(--u))">${t('Choose a mood, then open a title to see how its number is made.','Pilih mood, lalu buka satu judul untuk melihat dari mana angkanya.')} ${t('These numbers use the mood only. Telling a story can shift the target a little.','Angka di sini memakai mood saja. Kalau kamu menambah cerita, targetnya bisa sedikit bergeser.')}</p>
 <div class="flt" style="margin-top:calc(14*var(--u))"><input class="f" id="bkq" type="search" value="${esc(BK.q)}" placeholder="${t('Title, director or cast','Judul, sutradara, atau pemeran')}" aria-label="${t('Search titles','Cari judul')}"><select class="f" id="bkm" aria-label="Mood">${MOODS.map(m=>`<option value="${m.id}" ${BK.mood===m.id?'selected':''}>${m.q} ${m.n}</option>`).join('')}</select><select class="f" id="bkk" aria-label="${t('Type','Jenis')}">${[['',t('Films and series','Film dan serial')],['film',t('Films only','Film saja')],['tv',t('Series only','Serial saja')],['few',t('Small samples only','Sampel kecil saja')]].map(o=>`<option value="${o[0]}" ${BK.kind===o[0]?'selected':''}>${o[1]}</option>`).join('')}</select></div>
 <div id="bkOut"></div><button class="btn" data-act="bkCsv" style="margin-top:calc(22*var(--u))">${t('Download all 45 rows (CSV)','Unduh 45 baris data (CSV)')}</button></section>
 <section class="sec"><h2>${t('Limits and next steps','Keterbatasan dan pengembangan')}</h2><ul class="steps"><li>${t('This version has 45 titles. More can be added later.','Versi ini memuat 45 judul. Katalognya bisa ditambah di versi berikutnya.')}</li><li>${t('Mood Match is ADIS’s own score. It does not promise that you will like the film.','Mood Match adalah skor buatan ADIS. Angkanya tidak menjamin kamu akan suka filmnya.')}</li><li>${t('ADIS reads your story with keywords. If it reads you wrong, remove that word on the results page and the list updates.','ADIS membaca ceritamu lewat kata kunci. Kalau salah tangkap, hapus katanya di halaman hasil dan daftarnya langsung berubah.')}</li><li>${t('Voice input depends on your browser. Your browser’s maker may process the audio.','Rekam suara bergantung pada browser. Suaramu bisa diproses oleh pembuat browser itu.')}</li></ul></section></div>`};

Object.assign(A,{
 bkCell(d){const v=+d.v,n=+d.n,same=BK.cell&&BK.cell[0]===v&&BK.cell[1]===n;BK.cell=same?null:[v,n];BK.open=null;bkOut();if(!same)$('#bkS').scrollIntoView({behavior:calm()?'auto':'smooth',block:'start'})},
 bkClear(){BK.q='';BK.kind='';BK.cell=null;$('#bkq').value='';$('#bkk').value='';bkOut()},
 bkGo(d){Object.assign(BK,{q:'',kind:'',cell:null,open:d.id});if(mood(S.mood))BK.mood=S.mood;S.go=1;nav('bukti');setTimeout(()=>$(`[data-bk="${d.id}"]`)?.scrollIntoView({block:'start'}),60)},
 bkCsv(){const q=x=>{x=String(x??'').replace(/\s+/g,' ');if(/^[=+\-@]/.test(x))x="'"+x;return'"'+x.replace(/"/g,'""')+'"'},H=['id','judul','tahun','jenis','rating_imdb','suara_imdb','sumber_rating','catatan_sumber','cognitive_load','pacing','conflict_intensity','visual_tone','alasan_cl','alasan_pacing','alasan_ci','alasan_vt','bukti','adegan'];
  const rows=ON().map(f=>{const o=R.films[f.i]||{},s=SOURCES[f.s];return[f.i,f.t,f.y,f.tv?'serial':'film',info(f).r,info(f).v,s.name,s.note,...E(f),...(o.y1||['','','','']),o.src1,o.why1].map(q).join(',')});
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+[H.join(','),...rows].join('\r\n')],{type:'text/csv'}));a.download='adis-45-judul.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast(t('File downloaded','File terunduh'))}});
document.addEventListener('input',e=>{if(e.target.id==='bkq'){BK.q=e.target.value;bkOut()}});
document.addEventListener('change',e=>{const x=e.target;if(x.id==='bkm'){BK.mood=x.value;bkOut()}else if(x.id==='bkk'){BK.kind=x.value;bkOut()}});
document.addEventListener('toggle',e=>{const i=e.target.dataset?.bk;if(i){if(e.target.open)BK.open=i;else if(BK.open===i)BK.open=null}},true);

/* Label tiap variabel mengikuti hitungan Mood Match: "cocok sekali" hanya di titik paling pas */
function aspFix(){const L=$$('.asp>div');if(L.length!==4||!/^#(title|film)-/.test(location.hash))return;const f=film(location.hash.replace(/^#\w+?-/,'')),M=MID();if(!f||!M)return;const T=target(M,chips());
 aspects(f,T).forEach((a,i)=>{const r=T.t[a.k],w=L[i].querySelector('span.sm');if(!w)return;if(free(r)){w.textContent=t('any value fits','semua nilai cocok');L[i].querySelectorAll('.me').forEach(x=>x.classList.remove('me'))}else if(a.d===0&&fine(a.x,r)>0)w.textContent=t('good match','cocok')})}

/* Tombol Putar: film lengkapnya memang tidak ada di prototipe. Saat uji peserta, Putar tetap berarti "sudah memilih". */
const noFull=f=>{const on=!!$('.tbox'),yt=trYT(f),web=canYT();dialog(`<h2>${t('Full film not available','Film lengkap tidak tersedia')}</h2><p>${t('VELO is a prototype, so the full version of','VELO adalah prototipe, jadi versi lengkap')} <b>${esc(f.t)}</b> ${t('can’t be played here. You can watch its trailer.','tidak bisa diputar di sini. Kamu tetap bisa menonton trailernya.')}</p><div class="row">${yt?(on?`<button class="btn go" data-act="toTrailer">${t('Watch the trailer','Tonton trailernya')}</button>`:web?`<button class="btn go" data-act="openTrailer" data-id="${f.i}">${t('Watch the trailer','Tonton trailernya')}</button>`:`<a class="btn go" href="https://www.youtube.com/watch?v=${yt}" target="_blank" rel="noopener" data-asli="1">${t('Watch the trailer','Tonton trailernya')}</a>`):''}<button class="btn" data-act="closeInfo">${t('Close','Tutup')}</button></div>`)};
{const play0=A.play;Object.assign(A,{play:d=>S.test?play0(d):noFull(film(d.id)),toTrailer(){$('#info').close();scrollTo({top:0,behavior:calm()?'auto':'smooth'})},openTrailer(d){$('#info').close();A.open({id:d.id,src:cur==='results'?'adis':'katalog'})}})}
document.addEventListener('click',e=>{const a=e.target.closest?.('a.btn.go[href*="youtube.com/watch"]');if(!a||S.test||a.dataset.asli)return;const v=a.href.split('v=')[1],f=ON().find(x=>trYT(x)===v);if(f){e.preventDefault();noFull(f)}},true);

/* Trailer: menyala dengan suara kalau browser mengizinkan. Kalau suaranya ditahan, trailer tetap jalan tanpa suara dan muncul tombol Nyalakan suara.
   Kalau YouTube menolak memutar sebuah trailer, tampilannya kembali ke poster buram. */
const ytSay=(func,args=[])=>{try{$('.tbox iframe')?.contentWindow.postMessage(JSON.stringify({event:'command',func,args,id:1,channel:'widget'}),'*')}catch(e){}};
function sndBtn(on){const b=$('#snd');if(!on){b?.remove();return}if(b||!$('.tbox iframe'))return;const r=$('.db>div');if(!r)return;r.classList.add('row');r.insertAdjacentHTML('beforeend',`<button class="btn" id="snd" data-act="sound">${t('Turn on sound','Nyalakan suara')}</button>`)}
A.sound=()=>{ytSay('unMute');ytSay('setVolume',[100]);ytSay('playVideo');sndBtn(false)};
function watchTr(){const i=$('.tbox iframe');if(!i||i.dataset.w)return;i.dataset.w=1;if(/[?&]mute=1/.test(i.src))sndBtn(true);
 i.addEventListener('load',()=>{for(const m of[{event:'listening',id:1,channel:'widget'},{event:'command',func:'addEventListener',args:['onError'],id:1,channel:'widget'}])try{i.contentWindow.postMessage(JSON.stringify(m),'*')}catch(e){}
  setTimeout(()=>{if(i.isConnected&&/[?&]mute=0/.test(i.src)&&(i.dataset.st==='-1'||i.dataset.st==='5')){ytSay('mute');ytSay('playVideo');sndBtn(true)}},3500)})}
addEventListener('message',e=>{if(!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin))return;let d;try{d=typeof e.data==='string'?JSON.parse(e.data):e.data}catch(x){return}const i=$('.tbox iframe');if(!d||!i)return;
 const n=d.info;if(n&&typeof n==='object'){if(typeof n.playerState==='number')i.dataset.st=n.playerState;if(n.muted===false)sndBtn(false)}
 if(d.event!=='onError')return;const b=$('.tbox'),f=film(location.hash.replace(/^#\w+?-/,''));if(!f)return;
 b.outerHTML=`<div class="dh">${art(f.e||f.look,f.h,f.i,1100,420,motif(f))}${src(f)?`<img class="bk" src="${esc(src(f))}" alt="" data-h="1">`:''}</div>`;$('.db')?.classList.remove('on');sndBtn(false)});

/* Halaman Cara kerja: penjelasan empat ciri film */
const VDEF=[
 ['How much effort viewers need to understand the story.','Seberapa besar usaha yang dibutuhkan penonton untuk memahami cerita.'],
 ['How quickly events unfold, seen in the scene changes, pauses and momentum.','Seberapa cepat peristiwa berkembang, dilihat dari pergantian adegan, jeda, dan momentum.'],
 ['How strong the threats, clashes and emotional pressure are in the story.','Seberapa kuat ancaman, pertentangan, dan tekanan emosional dalam cerita.'],
 ['The overall feel of light and colour, from dark and bleak to bright and warm.','Kesan cahaya dan warna secara keseluruhan, dari gelap dan muram sampai cerah dan hangat.']];
{const how0=P.how;P.how=()=>{let h=how0();VARS.forEach((v,k)=>{h=h.replace(`<dt>${v[0]}</dt><dd>${tt(v[1])}</dd>`,`<dt>${v[0]}</dt><dd>${tt(VDEF[k])}</dd>`)});return h}}

/* Menu dan kaki halaman */
{const dr0=draw,me=['bukti','Data','Data','A'];draw=()=>{const i=NAV.indexOf(me);if(S.test){if(i>=0)NAV.splice(i,1);if(location.hash==='#bukti')history.replaceState(null,'','#home')}else if(i<0)NAV.push(me);
 dr0();if(!S.test){const p=[...$$('#foot p')].find(x=>/IMDb/.test(x.textContent));if(p)p.innerHTML=`${t('Film ratings come from IMDb. The date of each number is on the','Rating film bersumber dari IMDb. Tanggal tiap angkanya ada di halaman')} <a href="#bukti" style="color:#fff">${t('Data page','Data')}</a>.`}
 {const q=$('#foot [data-act=tapA]')?.parentElement;if(q&&!S.test)q.lastChild.textContent=t(' (Adaptive Discovery System) recommends films and series that suit how you feel. Just pick a mood and find five titles, each with the reason it fits.',' (Adaptive Discovery System) merekomendasikan film dan serial yang sesuai dengan suasana hatimu. Cukup pilih mood, lalu temukan lima judul pilihan lengkap dengan alasannya.')}
 if(location.hash==='#bukti')bkOut();if(!S.test){aspFix();watchTr()}}}
route();
