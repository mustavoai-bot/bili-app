/* Fon kuylari: xalq mulki kuylar Web Audio bilan chalinadi (asl bili saytidan). */
import { getS, set as setS } from "./store.js";
import { NY_ON } from "./effects.js";
import { ui } from "./ui.js";

export const MUS=(()=>{
  const JB=[["B4",1],["B4",1],["B4",2],["B4",1],["B4",1],["B4",2],["B4",1],["D5",1],["G4",1.5],["A4",.5],["B4",4],["C5",1],["C5",1],["C5",1.5],["C5",.5],["C5",1],["B4",1],["B4",1],["B4",.5],["B4",.5]];
  const DH=[["D5",1.5],["C5",.5],["B4",1],["A4",1],["G4",1],["A4",1],["B4",1],["G4",1],["A4",.5],["B4",.5],["C5",.5],["A4",.5],["B4",1.5],["A4",.5],["G4",1],["F#4",1],["G4",2]];
  const OJ=a=>[["B4",1],["B4",1],["C5",1],["D5",1],["D5",1],["C5",1],["B4",1],["A4",1],["G4",1],["G4",1],["A4",1],["B4",1],...a];
  const TW1=[["G4",1],["G4",1],["D5",1],["D5",1],["E5",1],["E5",1],["D5",2],["C5",1],["C5",1],["B4",1],["B4",1],["A4",1],["A4",1],["G4",2]];
  const TW2=[["D5",1],["D5",1],["C5",1],["C5",1],["B4",1],["B4",1],["A4",2]];
  const SYN=[
    {n:"Jingle Bells",a:"An'anaviy bayram kuyi · 1857",bpm:132,bar:4,sleigh:1,g:["#c3123f","#ff5a2a"],mel:[...JB,["B4",1],["A4",1],["A4",1],["B4",1],["A4",2],["D5",2],...JB,["D5",1],["D5",1],["C5",1],["A4",1],["G4",4],["",4]]},
    {n:"Deck the Halls",a:"Uels xalq kuyi",bpm:120,bar:4,sleigh:1,g:["#0a5c3a","#15c9a4"],mel:[...DH,...DH,["",4]]},
    {n:"We Wish You a Merry Christmas",a:"Ingliz xalq kuyi",bpm:150,bar:3,sleigh:1,g:["#8e3cff","#ff3d8b"],mel:[["",2],["D4",1],["G4",1],["G4",.5],["A4",.5],["G4",.5],["F#4",.5],["E4",1],["E4",1],["E4",1],["A4",1],["A4",.5],["B4",.5],["A4",.5],["G4",.5],["F#4",1],["D4",1],["D4",1],["B4",1],["B4",.5],["C5",.5],["B4",.5],["A4",.5],["G4",1],["E4",1],["D4",.5],["D4",.5],["E4",1],["A4",1],["F#4",1],["G4",2],["",4]]},
    {n:"Shodlik qasidasi (Ode to Joy)",a:"L. van Betxoven · 1824",bpm:108,bar:4,sleigh:0,g:["#0b1640","#2a3cff"],mel:[...OJ([["B4",1.5],["A4",.5],["A4",2]]),...OJ([["A4",1.5],["G4",.5],["G4",2]]),["",4]]},
    {n:"Yulduzcha (Twinkle Twinkle)",a:"Fransuz xalq kuyi",bpm:100,bar:4,sleigh:0,g:["#1b2a4a","#5b7bb5"],mel:[...TW1,...TW2,...TW2,...TW1,["",4]]}];
  const PC={C:0,"C#":1,D:2,E:4,F:5,"F#":6,G:7,A:9,B:11};
  const hz=n=>{const m=/^([A-G]#?)(\d)$/.exec(n);return 440*Math.pow(2,((+m[2]+1)*12+PC[m[1]]-69)/12)};
  const CH={G:{p:[7,11,2],f:[196,293.66]},C:{p:[0,4,7],f:[130.81,196]},D:{p:[2,6,9],f:[146.83,220]},Em:{p:[4,7,11],f:[164.81,246.94]}};
  for(const tr of SYN){
    const ev=[],w=[];let t=0;
    for(const[n,d]of tr.mel){if(n){ev.push([t,hz(n),d]);const pc=PC[n.replace(/\d/,"")];let s=t,rem=d;while(rem>1e-9){const bi=Math.floor(s/tr.bar+1e-9),seg=Math.min(rem,(bi+1)*tr.bar-s);(w[bi]=w[bi]||{})[pc]=(w[bi][pc]||0)+seg;s+=seg;rem-=seg}}t+=d}
    tr.ev=ev;tr.total=t;tr.chords=[];
    for(let i=0;i<Math.ceil(t/tr.bar-1e-9);i++){const x=w[i]||{};let best="G",bs=-1;for(const k in CH){const sc=CH[k].p.reduce((a,p)=>a+(x[p]||0),0)+(k==="G"?.01:0);if(sc>bs){bs=sc;best=k}}tr.chords.push(best)}
  }
  const extra=[].filter(x=>x&&x.url).map(x=>({n:String(x.n||"Qo'shiq"),a:String(x.a||""),url:x.url,g:["#c516d6","#ff5a2a"]}));
  const TR=[...extra,...SYN];
  let ctx=null,master=null,noise=null,loops=[],lt=null,lt2=null,on=false,audioEl=null,ducked=false,cur=0;
  try{const c=+localStorage.getItem("zk_track");if(c>=0&&c<TR.length)cur=c}catch(e){}
  const want=()=>{const S=getS();return S.music===undefined?NY_ON:!!S.music};
  function ac(){
    if(ctx)return ctx;const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;
    ctx=new A();master=ctx.createGain();master.gain.value=.0001;const c=ctx.createDynamicsCompressor();master.connect(c);c.connect(ctx.destination);
    noise=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.18),ctx.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3);
    return ctx;
  }
  function bell(out,f,t,dur,vol){const g=ctx.createGain(),o=ctx.createOscillator(),o2=ctx.createOscillator(),g2=ctx.createGain(),end=t+Math.max(.6,dur*1.6);o.type=o2.type="sine";o.frequency.value=f;o2.frequency.value=f*2.01;g2.gain.value=.22;o2.connect(g2);g2.connect(g);o.connect(g);g.connect(out);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,end);o.start(t);o2.start(t);o.stop(end+.05);o2.stop(end+.05)}
  function pad(out,f,t,dur){const o=ctx.createOscillator(),g=ctx.createGain(),lp=ctx.createBiquadFilter();o.type="triangle";o.frequency.value=f;lp.type="lowpass";lp.frequency.value=800;o.connect(lp);lp.connect(g);g.connect(out);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.06,t+.08);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.start(t);o.stop(t+dur+.05)}
  function jingle(out,t,v){const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=noise;f.type="highpass";f.frequency.value=7000;g.gain.value=v;s.connect(f);f.connect(g);g.connect(out);s.start(t)}
  function notify(){try{localStorage.setItem("zk_track",cur)}catch(e){}subs.forEach(f=>f())}
  function advance(){cur=(cur+1)%TR.length;notify()}
  function playLoop(t0){
    if(!on)return;const tr=TR[cur];
    if(tr.url){lt2=setTimeout(playUrl,Math.max(0,(t0-ctx.currentTime)*1000));return}
    const out=ctx.createGain();out.connect(master);loops.push(out);const B=60/tr.bpm;
    for(const[b,f,d]of tr.ev)bell(out,f,t0+b*B,d*B,.14);
    tr.chords.forEach((k,i)=>CH[k].f.forEach(f=>pad(out,f,t0+i*tr.bar*B,tr.bar*B*.95)));
    if(tr.sleigh)for(let k=0;k<tr.total*2;k++)if(k%2===0||Math.random()<.45)jingle(out,t0+k*B/2,k%2?.02:.045);
    const dur=tr.total*B;
    lt=setTimeout(()=>{advance();playLoop(t0+dur)},Math.max(0,(t0+dur-ctx.currentTime-2)*1000));
    setTimeout(()=>{loops=loops.filter(x=>x!==out);try{out.disconnect()}catch(e){}},(t0+dur-ctx.currentTime+4)*1000);
  }
  function playUrl(){
    if(!on)return;const tr=TR[cur];
    if(!audioEl){audioEl=new Audio();audioEl.onended=()=>{advance();start()};audioEl.onerror=()=>{if(on){ui.toast("Qo'shiq ochilmadi, keyingisiga o'tildi");advance();start()}}}
    if(audioEl.dataset.src!==tr.url){audioEl.src=tr.url;audioEl.dataset.src=tr.url}
    audioEl.volume=ducked?.08:.5;audioEl.play().catch(()=>{});
  }
  function level(){return ducked?.18:.9}
  function cut(){clearTimeout(lt);clearTimeout(lt2);const old=loops;loops=[];if(ctx){master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(.0001,ctx.currentTime,.06)}setTimeout(()=>old.forEach(o=>{try{o.disconnect()}catch(e){}}),300);if(audioEl)audioEl.pause()}
  function start(){
    if(!on)return;
    if(TR[cur].url){if(ctx)master.gain.setTargetAtTime(.0001,ctx.currentTime,.06);playUrl();return}
    if(audioEl)audioEl.pause();
    if(!ac())return;ctx.resume();master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(level(),ctx.currentTime,.3);
    if(!loops.length){clearTimeout(lt);playLoop(ctx.currentTime+.15)}
  }
  document.addEventListener("visibilitychange",()=>{if(!on)return;if(document.hidden){if(audioEl)audioEl.pause();if(ctx)ctx.suspend()}else start()});
  const subs=new Set();
  const api={subscribe(f){subs.add(f);return()=>subs.delete(f)},
    get on(){return on},get cur(){return cur},get tracks(){return TR},
    set(v){on=!!v;setS(s=>{s.music=on});if(on){cut();setTimeout(start,320)}else cut();notify()},
    play(i){cur=Math.max(0,Math.min(TR.length-1,i|0));on=true;setS(s=>{s.music=true});cut();setTimeout(start,320);notify()},
    duck(v){ducked=!!v;if(audioEl)audioEl.volume=ducked?.08:.5;if(ctx&&on&&!TR[cur].url){master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(level(),ctx.currentTime,.15)}},
    boot(){on=want();const go1=e=>{if(e.target.closest&&e.target.closest("[data-mus]"))return;removeEventListener("pointerdown",go1,true);removeEventListener("keydown",go1,true);if(on)start()};addEventListener("pointerdown",go1,true);addEventListener("keydown",go1,true);notify()}
  };
  return api;
})();
