// @ts-nocheck
/* Sound: synthesised with Web Audio (plastic, paper, metal, adhesive). No audio files. */
export const Snd=(()=>{
  let ctx:any=null,master:any=null,nb:any=null,on=true;
  try{on=localStorage.getItem('sm-sound')!=='off'}catch(e){}
  function init(){
    if(ctx){if(ctx.state==='suspended')ctx.resume();return ctx}
    const AC=(window as any).AudioContext||(window as any).webkitAudioContext;if(!AC)return null;
    ctx=new AC();const comp=ctx.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=4;
    master=ctx.createGain();master.gain.value=.7;master.connect(comp);comp.connect(ctx.destination);
    nb=ctx.createBuffer(1,Math.floor(ctx.sampleRate*1.2),ctx.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    return ctx}
  function env(g,t,a,peak,dur){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+dur)}
  function noise(t,dur,o){const s=ctx.createBufferSource();s.buffer=nb;const f=ctx.createBiquadFilter();f.type=o.type||'bandpass';f.Q.value=o.q||1;f.frequency.setValueAtTime(o.f0,t);f.frequency.exponentialRampToValueAtTime(o.f1||o.f0,t+dur);const g=ctx.createGain();env(g,t,o.a||.04,o.g||.2,dur);s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random()*.5);s.stop(t+dur+.05)}
  function tone(t,dur,o){const os=ctx.createOscillator();os.type=o.type||'sine';os.frequency.setValueAtTime(o.f0,t);os.frequency.exponentialRampToValueAtTime(o.f1||o.f0,t+dur);const g=ctx.createGain();env(g,t,o.a||.005,o.g||.2,dur);os.connect(g);g.connect(master);os.start(t);os.stop(t+dur+.05)}
  function crackle(t,dur,o){const n=o.n||8;for(let i=0;i<n;i++){noise(t+Math.random()*dur,.004+Math.random()*.014,{type:o.type||'highpass',f0:(o.f||3500)*(.7+Math.random()*.8),q:o.q||1.2,g:(o.g||.1)*(.35+Math.random()*.65),a:.0015})}}
  const fx={
    click(t,g){g=g||1;tone(t,.014,{f0:2600,f1:1300,g:.12*g,type:'triangle',a:.001});tone(t+.03,.022,{f0:900,f1:500,g:.08*g,type:'triangle',a:.001});noise(t,.012,{type:'highpass',f0:5200,g:.07*g,a:.001})},
    /* plastic cover: soft rubbing with crinkle */
    rub(t,v){v=v||1;noise(t,.24,{f0:2200,f1:3800,q:.7,g:.05*v,a:.07});crackle(t,.22,{n:Math.round(6+5*v),f:3800,g:.08*v,q:1.4})},
    /* paper: dry shuffle */
    shuffle(t,v){v=v||1;noise(t,.28,{f0:1100,f1:2300,q:.6,g:.055*v,a:.09});noise(t+.02,.22,{type:'highpass',f0:4200,f1:3000,g:.018*v,a:.08});crackle(t,.22,{n:3,f:2400,g:.025*v,q:.8,type:'bandpass'})},
    turnPaper(t,n){n=Math.min(n||1,4);for(let i=0;i<n;i++){const s=t+i*.1;noise(s,.55,{f0:700,f1:2300,q:.7,g:.14,a:.11});crackle(s,.45,{n:5,f:2600,g:.04,q:.8,type:'bandpass'});tone(s+.5,.07,{f0:150,f1:90,g:.06})}},
    /* folder: plastic flex and latch / gentle plastic closure */
    openFolder(t){fx.click(t,1.1);noise(t+.07,.38,{f0:900,f1:2800,q:.8,g:.12,a:.08});tone(t+.07,.3,{f0:310,f1:170,g:.05,type:'triangle',a:.04});crackle(t+.07,.34,{n:14,f:3800,g:.1,q:1.3})},
    closeFolder(t){noise(t,.34,{f0:2600,f1:800,q:.8,g:.09,a:.07});crackle(t,.3,{n:9,f:3400,g:.07,q:1.2});tone(t+.04,.28,{f0:200,f1:120,g:.04,type:'triangle',a:.05});fx.click(t+.34,.7);tone(t+.36,.12,{f0:130,f1:70,g:.1})},
    flexSoft(t){noise(t,.26,{f0:900,f1:2200,q:.8,g:.07,a:.06});crackle(t,.24,{n:7,f:3500,g:.06,q:1.2})},
    /* paperclip: tiny metallic tick */
    clip(t,v){v=v||1;tone(t,.03,{f0:3400,f1:2600,g:.07*v,a:.001});tone(t+.012,.06,{f0:5200,f1:5000,g:.03*v,a:.001})},
    /* stickers: soft adhesive peel */
    peelSoft(t){noise(t,.1,{type:'highpass',f0:2800,f1:1800,g:.035,a:.02})},
    stick(t){tone(t,.1,{f0:170,f1:70,g:.22,a:.003});noise(t,.09,{f0:1800,f1:1000,q:.8,g:.06,a:.01})},
    peel(t){noise(t,.26,{f0:2000,f1:3600,q:.9,g:.07,a:.05});crackle(t,.24,{n:9,f:2400,g:.07,q:1,type:'bandpass'});tone(t+.25,.04,{f0:900,f1:600,g:.05,type:'triangle'})},
    /* bookmarks: small mechanical snap */
    snap(t){fx.click(t,1.3);noise(t,.02,{type:'highpass',f0:3000,g:.06,a:.001})},
    bmHover(t){tone(t,.022,{f0:1100,f1:900,g:.03,type:'triangle',a:.001})},
    open(t){noise(t,.3,{f0:400,f1:1500,q:.9,g:.07,a:.07});for(let i=0;i<5;i++)fx.click(t+.05+i*.06,.5)},
    close(t){noise(t,.22,{f0:1500,f1:450,q:.9,g:.06,a:.04});fx.click(t+.14,.5);fx.click(t+.2,.4)},
    /* project preview: paper lift and drop */
    lift(t){noise(t,.34,{f0:600,f1:2400,q:.7,g:.1,a:.12});crackle(t,.3,{n:4,f:2500,g:.04,q:.8,type:'bandpass'})},
    drop(t){noise(t,.26,{f0:2200,f1:700,q:.7,g:.08,a:.05});tone(t+.2,.12,{f0:120,f1:60,g:.16,a:.004})},
    theme(t,k){const m={dark:[392,294],light:[523,659],system:[440,440]}[k]||[440,440];tone(t,.14,{f0:m[0],g:.12});tone(t+.09,.18,{f0:m[1],g:.1})},
    tick(t){tone(t,.05,{f0:1300,f1:900,g:.07,type:'triangle'})},
    key(t){tone(t,.018,{f0:2400,f1:1600,g:.05,type:'triangle',a:.001});noise(t,.012,{type:'highpass',f0:5000,g:.03,a:.001})},
    blip(t){tone(t,.08,{f0:880,f1:1320,g:.06,type:'triangle'})}
  };
  return{
    play(n,a,d){if(!on)return;const c=init();if(!c||!fx[n])return;try{fx[n](c.currentTime+.005+(d||0),a)}catch(e){}},
    unlock(){if(on)init()},
    toggle(){on=!on;try{localStorage.setItem('sm-sound',on?'on':'off')}catch(e){}if(on&&init())fx.tick(ctx.currentTime+.005);return on},
    close(){if(ctx){try{ctx.close()}catch(e){}ctx=null}},
    get on(){return on}
  };
})();