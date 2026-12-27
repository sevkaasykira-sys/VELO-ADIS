// Ilustrasi tiap judul, dibentuk dari empat skor metadata. Dipakai selama poster belum dipasang.
let uid=0;
function art(e,h,seed,W=300,H=450,mo=0){let n=0;for(const c of seed)n=(n*31+c.charCodeAt(0))>>>0;const rnd=()=>(n=(n*1664525+1013904223)>>>0)/4294967296;
 const[cl,pc,ci,vt]=e.map(x=>x??3),id='sky'+(++uid),sat=30+vt*9,c=(dh,s,l)=>`hsl(${h+dh} ${s}% ${l}%)`;
 const top=5+vt*8,bot=16+vt*12,dx=W*(.2+rnd()*.6),dy=H*(.2+rnd()*.2),rd=Math.min(W,H)*(.13+rnd()*.1+vt*.012);
 const sun=h>5&&h<115?10:44;let o=`<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${c(-18,sat,top)}"/><stop offset=".8" stop-color="${c(26,sat+12,bot)}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
 o+=`<circle cx="${dx}" cy="${dy}" r="${rd*1.7}" fill="${c(sun,90,70)}" opacity=".13"/><circle cx="${dx}" cy="${dy}" r="${rd}" fill="${c(sun,vt>2?95:35,54+vt*7)}"/>`;
 if(pc>3)for(let k=0;k<pc*4;k++){const x=rnd()*W*1.3-W*.2,y=rnd()*H*.75,l=W*(.12+rnd()*.3);o+=`<path d="M${x} ${y}l${l} ${-l*.55}" stroke="${c(sun,90,82)}" stroke-width="${1+rnd()*2.4}" opacity="${.25+rnd()*.45}"/>`}
 const L=2+cl,amp=H*(.02+ci*.033),pts=Math.round(3+pc*1.3+W/300);
 const ax=W*(.25+rnd()*.5);
 for(let k=0;k<L;k++){const f=(k+1)/L,fill=c(26-f*44,sat+4,bot*(1-f)*.95+3+vt*2.2),edge=c(40,70,Math.min(88,bot*(1-f)+18+vt*2));
  if(mo===1){const nb=4+pc;let d=`M0 ${H}`;for(let j=0;j<nb;j++){const y=H*(.4+.42*f)-rnd()*amp*2.6,sl=ci>3?amp*(rnd()-.5):0;d+=`L${W*j/nb} ${y+sl}L${W*(j+1)/nb} ${y-sl}`}o+=`<path d="${d}L${W} ${H}Z" fill="${fill}" stroke="${edge}" stroke-opacity=".5"/>`;if(k<L-1)for(let j=0;j<4;j++)o+=`<rect x="${W*(.06+rnd()*.86)}" y="${H*(.5+.42*f)+rnd()*H*.06}" width="${W*.022}" height="${H*.022}" fill="${c(sun,90,76)}" opacity=".75"/>`;continue}
  if(mo===2){const R0=Math.hypot(W,H)*(.74-.56*(f-1/L)),q=18+pc*4;let d='';for(let j=0;j<=q;j++){const a=Math.PI*(1+j/q),R=R0+(ci>3?(j%2?amp:-amp)*.8:Math.sin(j*.9+k)*amp*.35);d+=(j?'L':'M')+`${ax+Math.cos(a)*R} ${H*1.04+Math.sin(a)*R}`}o+=`<path d="${d}Z" fill="${c(k%2?-14:34,sat+4,bot*(1-f*.8)+4)}" stroke="${edge}" stroke-width="2" stroke-linejoin="round" stroke-opacity=".6"/>`;continue}
  const base=H*(.48+.44*f),P=[];for(let j=0;j<=pts;j++)P.push([W*j/pts,base+(rnd()-.55)*2*amp*(1.15-f*.5)]);
  let d=`M0 ${H}L${P[0]}`;if(ci>3)d+=P.slice(1).map((p,j)=>`L${(P[j][0]+p[0])/2} ${(P[j][1]+p[1])/2+amp*(j%2?.55:-.55)}L${p}`).join('');else d+=P.slice(1).map((p,j)=>{const m=(P[j][0]+p[0])/2;return`C${m} ${P[j][1]} ${m} ${p[1]} ${p}`}).join('');
  const l=bot*(1-f)*.95+3+vt*2.2;o+=`<path d="${d}L${W} ${H}Z" fill="${c(26-f*44,sat+4,l)}" stroke="${c(40,70,Math.min(88,l+14))}" stroke-opacity=".55"/>`}
 if(pc<3)for(let k=0;k<7;k++)o+=`<path d="M${dx-rd*(1-k*.1)} ${H*.8+k*H*.022}h${rd*2*(1-k*.1)}" stroke="${c(44,80,80)}" stroke-width="2" opacity="${.5-k*.06}"/>`;
 return`<svg class="art" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${o}</svg>`}
const motif=f=>f.g.some(g=>/Kriminal|Misteri|Thriller|Horor/.test(g))?1:/Aksi|Petualangan|Fiksi/.test(f.g.join())?0:/Romansa|Musik|Komedi|Biografi/.test(f.g.join())?2:0;
