/* Wikisource'dan kitob matnini olish (asl bili saytidan). */
export const WSH={uz:"https://wikisource.org",ru:"https://ru.wikisource.org",en:"https://en.wikisource.org"};
const RDC={};
export async function rdFetch(r,sub){const t=r.p+(sub?"/"+sub:"");if(RDC[t])return RDC[t];
  const u=WSH[r.l]+"/w/api.php?action=parse&format=json&formatversion=2&origin=*&prop=text&redirects=1&disableeditsection=1&page="+encodeURIComponent(t);
  const j=await fetch(u).then(x=>{if(!x.ok)throw 0;return x.json()});if(!j.parse)throw 0;
  const d=document.createElement("div");d.innerHTML=j.parse.text;
  d.querySelectorAll("style,script,link,img,.ambox,.metadata,.wst-header,.ws-noexport,.mw-editsection,sup.reference,.references,.reference,.noprint,.mw-empty-elt,.ws-pagenum,.pagenum").forEach(e=>e.remove());
  d.querySelectorAll("table").forEach(e=>{if(e.innerText.length<400)e.remove()});
  d.querySelectorAll("a").forEach(a=>a.replaceWith(...a.childNodes));
  d.querySelectorAll("[style]").forEach(e=>{const s=e.getAttribute("style");e.removeAttribute("style");if(/text-align:\s*center/i.test(s))e.style.textAlign="center"});
  const root=d.querySelector(".mw-parser-output")||d,SEL="p,h1,h2,h3,h4,h5,h6,blockquote,dl,.poem,center,pre,li";
  let bl=[...root.querySelectorAll(SEL)].filter(e=>!e.parentElement.closest(SEL)&&e.textContent.trim());
  const tot=root.textContent.length,got=bl.reduce((s,e)=>s+e.textContent.length,0);
  if(!bl.length||got<tot*.6)bl=[root];
  const parts=[];let cur=[],len=0;const mark=t=>/^\s*([IVXLC]+\.?|ЧАСТЬ\s.+|Глава\s.+|CHAPTER\s.+)\s*$/i.test(t);
  for(const e of bl){const t=e.textContent;if(len>24000&&(mark(t)||len>40000)){parts.push(cur);cur=[];len=0}cur.push(e.outerHTML);len+=t.length}
  if(cur.length)parts.push(cur);
  return RDC[t]=parts.map(p=>p.join(""));
}
