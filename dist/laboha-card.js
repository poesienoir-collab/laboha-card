/* LaboHA card v0.3 : dashboard tablette complet, 6 matières (prototype) */
(() => {
const CSS = `
:host{display:block;height:100%}
.wrap{position:relative;width:100%;height:calc(100vh - var(--header-height,56px));min-height:420px;overflow:hidden;background:var(--dbg,#0a0f17)}
.cv{position:absolute;left:0;top:0;width:1600px;height:1000px;transform-origin:0 0}
.scr{container-type:inline-size;position:relative;width:100%;height:100%;overflow:hidden;color:var(--dk);font-family:var(--df)}
.d{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1.22fr 1.08fr;grid-template-rows:auto minmax(0,1fr);gap:1.3cqw;padding:1.5cqw;font-size:1.3cqw;line-height:1.25}
svg.ic{width:1.9cqw;height:1.9cqw;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex:none}
.top{grid-column:1/-1;display:flex;gap:.8cqw;align-items:center}
.chip{display:flex;align-items:center;gap:.5cqw;padding:.5cqw 1.1cqw;border-radius:5cqw;background:var(--dc);border:var(--dbd);box-shadow:var(--dsh);white-space:nowrap;font-size:1.15cqw}
.chip.sp{margin-left:auto}
.chip.lock{background:var(--da);color:var(--dai);border-color:transparent;cursor:pointer}
.col{display:flex;flex-direction:column;gap:1.3cqw;min-height:0;overflow:hidden}
.c{background:var(--dc);border:var(--dbd);border-radius:var(--dr);box-shadow:var(--dsh);padding:1.2cqw;min-height:0}
.fill{flex:1;display:flex;flex-direction:column}
.h{display:flex;justify-content:space-between;gap:1cqw;font-size:1.1cqw;color:var(--ds);margin-bottom:.9cqw;font-weight:500}
b{font-weight:600}
.sub{color:var(--ds);font-size:1.1cqw}
.time{font-size:6.2cqw;line-height:1;letter-spacing:-.04em;font-weight:var(--dtw);font-variant-numeric:tabular-nums}
.date{font-size:1.5cqw;margin:.6cqw 0 .3cqw;text-transform:capitalize}
.now{display:flex;align-items:center;gap:1cqw;margin-bottom:1cqw}
.now svg.ic{width:4.4cqw;height:4.4cqw;color:var(--da);stroke-width:1.5}
.now b{font-size:3.2cqw;font-weight:400;line-height:1;display:block}
.fc{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:.5cqw;text-align:center;font-size:1.1cqw}
.fc div{display:grid;justify-items:center;gap:.35cqw;padding:.6cqw 0;border-radius:calc(var(--dr)*.6);background:var(--dt)}
.fc span{color:var(--ds)}
.g2,.g3{display:grid;gap:.8cqw;flex:1;min-height:0}
.g2{grid-template-columns:repeat(2,minmax(0,1fr))}
.g3{grid-template-columns:repeat(3,minmax(0,1fr))}
.t{display:flex;flex-direction:column;justify-content:space-between;gap:.5cqw;padding:.9cqw;border-radius:calc(var(--dr)*.75);background:var(--dt);border:var(--dtb);box-shadow:var(--dts);overflow:hidden;cursor:pointer;user-select:none;transition:transform .12s}
.t:active{transform:scale(.97)}
.t b,.t span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.t b{font-size:1.25cqw}
.t span{color:var(--ds);font-size:1.05cqw}
.ib{width:2.9cqw;height:2.9cqw;border-radius:30%;display:grid;place-items:center;background:color-mix(in srgb,var(--dk) 9%,transparent);flex:none}
.g2 .t{flex-direction:row;align-items:center;justify-content:flex-start;gap:.8cqw}
.t>div:nth-child(2){min-width:0}
.lt .t{position:relative;justify-content:flex-start;padding:.9cqw .9cqw 1.4cqw}
.lt .ib{width:2.4cqw;height:2.4cqw}
.lt .lv{position:absolute;left:.9cqw;right:.9cqw;bottom:.6cqw;height:.35cqw}
.t.on{background:var(--da);color:var(--dai);border-color:transparent;box-shadow:var(--dglow)}
.t.on span{color:color-mix(in srgb,var(--dai) 75%,transparent)}
.t.on .ib{background:color-mix(in srgb,var(--dai) 20%,transparent)}
.t.na{opacity:.45}
.lv{height:.55cqw;border-radius:1cqw;background:color-mix(in srgb,var(--dk) 13%,transparent);overflow:hidden}
.lv i{display:block;height:100%;background:var(--da);border-radius:inherit}
.on .lv{background:color-mix(in srgb,var(--dai) 25%,transparent)}
.on .lv i{background:var(--dai)}
.ppl{display:flex;justify-content:space-around;gap:.6cqw}
.p{display:grid;justify-items:center;gap:.4cqw;font-size:1.05cqw;text-align:center;cursor:pointer}
.av{position:relative;width:5cqw;height:5cqw;border-radius:50%;display:grid;place-items:center;font:600 2cqw Outfit,sans-serif;color:#fff;background:linear-gradient(135deg,var(--a1),var(--a2)) center/cover}
.av::after{content:"";position:absolute;right:0;bottom:0;width:1.3cqw;height:1.3cqw;border-radius:50%;background:#3ccf7a;border:.3cqw solid var(--dbgs)}
.away .av{filter:grayscale(.7);opacity:.6}
.away .av::after{background:#9aa0a6}
.p span{color:var(--ds)}
.al{display:flex;align-items:center;gap:.9cqw;padding:.55cqw 0}
.al+.al{border-top:1px solid color-mix(in srgb,var(--dk) 10%,transparent)}
.al .ib{background:color-mix(in srgb,var(--da) 18%,transparent);color:var(--da)}
.al div:last-child{min-width:0}
.al b,.al span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.al span{color:var(--ds);font-size:1.05cqw}
.scn{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.7cqw}
.scn div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center;padding:.8cqw .3cqw;border-radius:5cqw;background:var(--dc);border:var(--dbd);box-shadow:var(--dsh);font-weight:500;cursor:pointer;user-select:none}
.scn .on{background:var(--da);color:var(--dai);border-color:transparent;box-shadow:var(--dglow)}
.feed{position:relative;aspect-ratio:16/8.4;border-radius:calc(var(--dr)*.7);overflow:hidden;background:#111;cursor:pointer}
.feed img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.live{position:absolute;left:.8cqw;top:.7cqw;font-size:1.05cqw;color:#fff;background:#0008;padding:.2cqw .7cqw;border-radius:2cqw}
.live::before{content:"";display:inline-block;width:.7cqw;height:.7cqw;border-radius:50%;background:#ff4d4d;margin-right:.4cqw}
.media{display:grid;grid-template-columns:auto minmax(0,1fr);gap:1cqw;align-items:center}
.cover{width:6.4cqw;height:6.4cqw;border-radius:calc(var(--dr)*.6);background:conic-gradient(from 210deg at 35% 65%,var(--da),#ff7a59,#ffd166,#5ec8c8,var(--da)) center/cover}
.media b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mc{display:flex;align-items:center;gap:1.2cqw;margin-top:.6cqw}
.mc>span,.mc .pl{cursor:pointer;display:grid;place-items:center}
.mc .pl{width:3cqw;height:3cqw;border-radius:50%;background:var(--da);color:var(--dai)}
.mc .lv{flex:1}
.nums{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.6cqw}
.nums div{cursor:pointer;min-width:0}
.nums b{display:block;font-size:1.9cqw;font-weight:500;white-space:nowrap;font-variant-numeric:tabular-nums}
.nums span{display:block;color:var(--ds);font-size:1.05cqw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.spark{flex:1;width:100%;min-height:3cqw;margin-top:.8cqw}
.spark .ar{fill:color-mix(in srgb,var(--da) 22%,transparent)}
.spark .ln{fill:none;stroke:var(--da);stroke-width:1.6;vector-effect:non-scaling-stroke}
.scr[data-s=aurore]{--dbg:radial-gradient(55% 75% at 12% 8%,#1f6470 0,transparent 62%),radial-gradient(50% 70% at 92% 95%,#4d2c74 0,transparent 62%),radial-gradient(40% 50% at 60% 40%,#173049 0,transparent 70%),#0a0f17;--dbgs:#0f1722;--dc:rgba(255,255,255,.065);--dbd:1px solid rgba(255,255,255,.13);--dsh:0 .5cqw 1.6cqw rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.08);--dt:rgba(255,255,255,.05);--dtb:1px solid rgba(255,255,255,.07);--dts:none;--dk:#eef5f8;--ds:rgba(238,245,248,.6);--dr:1.6cqw;--df:Outfit,sans-serif;--dtw:300;--dglow:0 0 1.6cqw color-mix(in srgb,var(--da) 55%,transparent)}
.scr[data-s=galet]{--dbg:#e2e6ec;--dbgs:#e2e6ec;--dc:#e2e6ec;--dbd:0;--dsh:.55cqw .55cqw 1.3cqw #bcc3cd,-.55cqw -.55cqw 1.3cqw #fff;--dt:#e2e6ec;--dtb:0;--dts:.35cqw .35cqw .8cqw #c3c9d2,-.35cqw -.35cqw .8cqw #fff;--dk:#2a3039;--ds:#6c7481;--dr:2cqw;--df:Outfit,sans-serif;--dtw:500;--dglow:inset .35cqw .35cqw .8cqw #c3c9d2,inset -.35cqw -.35cqw .8cqw #fff}
.scr[data-s=galet] .t.on,.scr[data-s=galet] .scn .on{background:#e2e6ec;color:var(--dk)}
.scr[data-s=galet] .t.on .ib{background:var(--da);color:var(--dai)}
.scr[data-s=galet] .t.on span{color:var(--ds)}
.scr[data-s=galet] .t.on .lv{background:#cdd3db}.scr[data-s=galet] .t.on .lv i{background:var(--da)}
.scr[data-s=galet] .scn .on{color:var(--da)}
.scr[data-s=brume]{--dbg:radial-gradient(45% 55% at 85% 15%,#f3b58f99 0,transparent 70%),radial-gradient(50% 60% at 10% 90%,#7d93d699 0,transparent 70%),linear-gradient(160deg,#3f4b6e 0%,#7f6a92 55%,#d79a83 100%);--dbgs:#6f6488;--dc:rgba(255,255,255,.17);--dbd:1px solid rgba(255,255,255,.32);--dsh:0 .6cqw 2cqw rgba(35,25,60,.22),inset 0 1px 0 rgba(255,255,255,.35);--dt:rgba(255,255,255,.13);--dtb:1px solid rgba(255,255,255,.2);--dts:none;--dk:#fff;--ds:rgba(255,255,255,.74);--dr:2.2cqw;--df:Inter,sans-serif;--dtw:300;--dglow:0 .4cqw 1.4cqw rgba(30,20,60,.25)}
.scr[data-s=carbone]{--dbg:#0a0b0d;--dbgs:#0a0b0d;--dc:#121316;--dbd:1px solid #23252a;--dsh:none;--dt:#16171b;--dtb:1px solid #202227;--dts:none;--dk:#e8e9eb;--ds:#83868d;--dr:.8cqw;--df:Inter,sans-serif;--dtw:500;--dglow:none}
.scr[data-s=sable]{--dbg:#eee5d8;--dbgs:#fbf6ee;--dc:#fbf6ee;--dbd:1px solid #e2d4c0;--dsh:0 .3cqw .9cqw rgba(90,60,30,.08);--dt:#f3eadc;--dtb:0;--dts:none;--dk:#2c231b;--ds:#7b6a59;--dr:1.8cqw;--df:Outfit,sans-serif;--dtw:400;--dglow:0 .3cqw 1cqw color-mix(in srgb,var(--da) 35%,transparent)}
.scr[data-s=circuit]{--dbg:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px) 0 0/2.6cqw 2.6cqw,linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px) 0 0/2.6cqw 2.6cqw,radial-gradient(80% 70% at 50% 0,#1c1034,#05060b 70%);--dbgs:#070810;--dc:rgba(8,10,20,.82);--dbd:1px solid color-mix(in srgb,var(--da) 38%,transparent);--dsh:0 0 1.3cqw color-mix(in srgb,var(--da) 16%,transparent);--dt:rgba(255,255,255,.025);--dtb:1px solid rgba(255,255,255,.07);--dts:none;--dk:#e7f0ff;--ds:#8796b4;--dr:.9cqw;--df:Inter,sans-serif;--dtw:500;--dglow:0 0 1.3cqw color-mix(in srgb,var(--da) 60%,transparent),inset 0 0 1cqw color-mix(in srgb,var(--da) 30%,transparent)}
.scr[data-s=circuit] .time{font-family:Orbitron,sans-serif;font-size:5cqw;color:var(--da);text-shadow:0 0 1.2cqw var(--da)}
.scr[data-s=circuit] .t.on,.scr[data-s=circuit] .scn .on{background:color-mix(in srgb,var(--da) 12%,transparent);color:var(--da);border:1px solid var(--da);text-shadow:0 0 .8cqw var(--da)}
.scr[data-s=circuit] .t.on span{color:color-mix(in srgb,var(--da) 75%,#fff)}
`;
const P = {
 home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
 therm:'<path d="M14 14.8V5a2 2 0 1 0-4 0v9.8a4 4 0 1 0 4 0z"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
 wifi:'<path d="M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0M12 19h.01"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
 cloud:'<path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z"/>',
 rain:'<path d="M7 14h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 5.5 4.3 4.3 0 0 0 7 14z"/><path d="M9 17l-1 3M13 17l-1 3M17 17l-1 3"/>',
 part:'<path d="M8 4v1M3.5 6.5l.7.7M2 11h1M12.5 6.5l-.7.7"/><path d="M5.3 12.6A3.5 3.5 0 1 1 11.6 9"/><path d="M9 20h9a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.6 1.3A3 3 0 0 0 9 20z"/>',
 sofa:'<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M3 13a2 2 0 1 1 4 0v2h10v-2a2 2 0 1 1 4 0v4H3zM6 17v2M18 17v2"/>',
 pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 6V4M15 6V4M12 6V3"/>',
 bed:'<path d="M3 19V6M3 15h18v4M21 15v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="12" r="1.6"/>',
 desk:'<rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M9 20h6M12 15v5"/>',
 drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
 tree:'<path d="M12 22v-6M12 2l-6 9h4l-4 6h12l-4-6h4z"/>',
 bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
 bell:'<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"/>',
 blind:'<path d="M4 3h16M5 3v14M19 3v14M5 7h14M5 11h14M5 15h14M12 17v4"/>',
 spot:'<path d="M9 3h6l2 7H7zM12 10v4M5 21l7-7 7 7"/>',
 play:'<path d="M8 5l11 7-11 7z"/>', pause:'<path d="M7 5h3v14H7zM14 5h3v14h-3z"/>',
 prev:'<path d="M18 6l-8 6 8 6zM6 6v12"/>', next:'<path d="M6 6l8 6-8 6zM18 6v12"/>'
};
const SYM = '<svg width="0" height="0" style="position:absolute">' + Object.entries(P).map(([k,v])=>`<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('') + '</svg>';
const ACC = {aurore:[["#2ee6c9","#062a25"],["#ff8a4c","#2b1206"],["#b197ff","#170c33"],["#4cb8ff","#06203a"]],galet:[["#ff6b4a","#fff"],["#3f9d74","#fff"],["#6c63ff","#fff"],["#2f86d6","#fff"]],brume:[["#ffffff","#3d3f63"],["#ffd28a","#3a2a10"],["#a8e6ff","#0d3340"],["#ffb8cb","#4a1626"]],carbone:[["#3d8bff","#fff"],["#22c55e","#04210e"],["#f97316","#fff"],["#e5e7eb","#0b0c0e"]],sable:[["#c8553d","#fff"],["#4f7d57","#fff"],["#33698c","#fff"],["#d39b2a","#2d1d05"]],circuit:[["#ff3df2","#fff"],["#29f0ff","#001a1f"],["#b6ff3d","#0e1a00"],["#ffb13d","#1f1200"]]};
const WX = {sunny:["sun","Ensoleillé"],"clear-night":["moon","Nuit claire"],partlycloudy:["part","Éclaircies"],cloudy:["cloud","Nuageux"],fog:["cloud","Brouillard"],rainy:["rain","Pluie"],pouring:["rain","Averses"],"lightning-rainy":["rain","Orage"],lightning:["rain","Orage"],snowy:["rain","Neige"],"snowy-rainy":["rain","Neige fondue"],hail:["rain","Grêle"],windy:["cloud","Venteux"],"windy-variant":["cloud","Venteux"],exceptional:["cloud","Exceptionnel"]};
const ICN = [[/salon|séjour|living/i, 'sofa'], [/cuisine|kitchen/i, 'pot'], [/chambre|bed/i, 'bed'], [/bureau|office/i, 'desk'], [/bain|sdb|toilet|wc|douche|bath/i, 'drop'], [/ext|jardin|porche|terrasse|garden|garage|porch/i, 'tree']];
const AL = {disarmed: 'désactivée', armed_home: 'armée (maison)', armed_away: 'armée', armed_night: 'armée (nuit)', armed_vacation: 'armée (vacances)', armed_custom_bypass: 'armée', arming: 'activation…', pending: 'en attente', triggered: 'déclenchée'};
const NAMES = {aurore: 'Aurore', galet: 'Galet', brume: 'Brume', carbone: 'Carbone', sable: 'Sable', circuit: 'Circuit'};
const GR = [["#f59e8b","#d9467a"],["#7cc6fe","#5b6cfa"],["#ffd36e","#f08a0b"],["#8ee6b7","#1f9d68"]];
/* Licence : Aurore est gratuit ; les autres styles demandent une clé LaboHA (signature RSA vérifiée localement). */
const FREE = ['aurore'];
const LIC_N = BigInt('0xafc4c94402c66f6fb82c67f841d491b0b6b877a031bd87e0e22aaa6e3674621bf6d79c9f8e6337bacd593006df83e5b866276c07c1b357bba5c13e97ed338edb0010f4ff91f64bea9509416f7f497f4c195abae9db048523c345b83a27454cac6f4d2509b998fa070f0d76704a11ae57d44270260e7f7df24a5a4ea5a45c015d');
const sha256 = msg => {
  const rr = (v, a) => (v >>> a) | (v << (32 - a)), H = [], K = [];
  for (let c = 2; K.length < 64; c++) { let p = true; for (let i = 2; i * i <= c; i++) if (c % i === 0) { p = false; break; } if (p) { if (H.length < 8) H.push((Math.pow(c, .5) * 4294967296) | 0); K.push((Math.pow(c, 1 / 3) * 4294967296) | 0); } }
  const b = [...new TextEncoder().encode(msg)], l = b.length * 8; b.push(0x80); while (b.length % 64 !== 56) b.push(0);
  for (let i = 7; i >= 0; i--) b.push(i > 3 ? 0 : (l >>> (i * 8)) & 255);
  let h = H.slice(); const w = [];
  for (let j = 0; j < b.length; j += 64) {
    for (let i = 0; i < 64; i++) { if (i < 16) w[i] = (b[j + 4 * i] << 24) | (b[j + 4 * i + 1] << 16) | (b[j + 4 * i + 2] << 8) | b[j + 4 * i + 3]; else { const a = w[i - 15], d = w[i - 2]; w[i] = (w[i - 16] + (rr(a, 7) ^ rr(a, 18) ^ (a >>> 3)) + w[i - 7] + (rr(d, 17) ^ rr(d, 19) ^ (d >>> 10))) | 0; } }
    let [A, B, C, D, E, F, G, X] = h;
    for (let i = 0; i < 64; i++) { const t1 = (X + (rr(E, 6) ^ rr(E, 11) ^ rr(E, 25)) + ((E & F) ^ (~E & G)) + K[i] + w[i]) | 0, t2 = ((rr(A, 2) ^ rr(A, 13) ^ rr(A, 22)) + ((A & B) ^ (A & C) ^ (B & C))) | 0; X = G; G = F; F = E; E = (D + t1) | 0; D = C; C = B; B = A; A = (t1 + t2) | 0; }
    h = [A, B, C, D, E, F, G, X].map((v, i) => (v + h[i]) | 0);
  }
  return h.map(v => (v >>> 0).toString(16).padStart(8, '0')).join('');
};
const checkKey = k => {
  try {
    const m = /^LHA-([A-Z0-9]{8})-([A-Za-z0-9_-]{100,})$/.exec(String(k || '').trim()); if (!m) return false;
    const bin = atob(m[2].replace(/-/g, '+').replace(/_/g, '/')); let hx = ''; for (const ch of bin) hx += ch.charCodeAt(0).toString(16).padStart(2, '0');
    let r = 1n, b = BigInt('0x' + hx) % LIC_N, e = 65537n; while (e > 0n) { if (e & 1n) r = r * b % LIC_N; b = b * b % LIC_N; e >>= 1n; }
    const di = '3031300d060960864801650304020105000420' + sha256('LaboHA:' + m[1]);
    return r.toString(16).padStart(256, '0') === '0001' + 'ff'.repeat(128 - 3 - di.length / 2) + '00' + di;
  } catch (e) { return false; }
};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic = n => `<svg class="ic"><use href="#i-${n}"/></svg>`;
const num = (v, d = 1) => { const n = parseFloat(v); return isNaN(n) ? '–' : n.toLocaleString('fr-FR', {maximumFractionDigits: d}); };

class LabohaCard extends HTMLElement {
  setConfig(c) { if (!c) throw new Error('Configuration manquante'); this.c = c; this._sig = null; if (this._root) this._render(); }
  getCardSize() { return 12; }
  static getConfigElement() { return document.createElement('laboha-card-editor'); }
  static getStubConfig() { return {style: 'aurore', accent: 0}; }
  _auto() {
    const h = this._h; if (!h) return {};
    if (this._autoC && this._autoKey === h.entities) return this._autoC;
    const E = h.entities || {}, D = h.devices || {}, A = h.areas || {}, S = h.states;
    const ok = id => { const e = E[id]; return S[id] && S[id].state !== 'unavailable' && !(e && (e.hidden || e.hidden_by || e.entity_category)); };
    const area = id => { const e = E[id]; if (!e) return null; return e.area_id || (e.device_id && D[e.device_id] ? D[e.device_id].area_id : null); };
    const fn = id => String(S[id].attributes.friendly_name || id);
    const an = Object.values(A).map(a => a.name).filter(Boolean);
    const short = n => { let t = n.replace(/^(lumi[eè]res?|sc[eè]ne|script)\s+/i, ''); for (const a of an) if (t.toLowerCase().startsWith(a.toLowerCase() + ' ')) { t = t.slice(a.length + 1); break; } return t.charAt(0).toUpperCase() + t.slice(1); };
    const all = Object.keys(S).filter(ok), dom = d => all.filter(id => id.startsWith(d + '.'));
    const isGroup = id => Array.isArray(S[id].attributes.entity_id);
    const numOf = (dc) => dom('sensor').filter(id => S[id].attributes.device_class === dc && !isNaN(parseFloat(S[id].state)));
    const temps = numOf('temperature');
    const powers = numOf('power').sort((a, b) => parseFloat(S[b].state) - parseFloat(S[a].state));
    const lightsAll = dom('light');
    const rooms = Object.values(A).map(a => {
      const t = temps.find(id => area(id) === a.area_id), ls = lightsAll.filter(id => area(id) === a.area_id), l = ls.find(isGroup) || ls[0];
      return {name: a.name, icon: (ICN.find(([r]) => r.test(a.name)) || [0, 'home'])[1], temp: t, light: l, sc: (t ? 1 : 0) + (l ? 2 : 0)};
    }).filter(r => r.sc).sort((x, y) => y.sc - x.sc).slice(0, 6).map(({sc, ...r}) => r);
    const lights = lightsAll.filter(id => !isGroup(id)).sort((x, y) => (S[y].state === 'on') - (S[x].state === 'on')).slice(0, 6).map(id => ({entity: id, area: (A[area(id)] || {}).name || ''}));
    const mp = dom('media_player'), media = mp.find(id => S[id].state === 'playing') || mp.find(id => !isGroup(id)) || mp[0];
    const alarm = dom('alarm_control_panel')[0] || dom('input_select').find(id => /alarm/i.test(id + ' ' + fn(id)));
    const pw = powers.find(id => /total|maison|home|house|compteur|linky|grid|réseau/i.test(id + ' ' + fn(id))) || powers[0];
    const sec = []; if (alarm) sec.push({entity: alarm, icon: 'lock', name: 'Alarme'});
    const lock = dom('lock')[0]; if (lock) sec.push({entity: lock, icon: 'lock'});
    const cov = dom('cover')[0]; if (cov) sec.push({entity: cov, icon: 'blind'});
    const doors = dom('binary_sensor').filter(id => ['door', 'garage_door', 'window'].includes(S[id].attributes.device_class) && area(id) && !/voiture|v[eé]hicule|coffre|\bcar\b|[A-Z0-9]{12,}/i.test(fn(id)));
    const door = doors.find(id => /entr[eé]e|front|principal|main/i.test(fn(id))) || doors.find(id => !ICN[5][0].test(String(area(id)))); if (door) sec.push({entity: door, icon: 'lock'});
    const ext = lightsAll.find(id => /porche|ext|jardin|terrasse|garden|porch|outdoor/i.test(id + ' ' + fn(id))); if (ext) sec.push({entity: ext, icon: 'spot'});
    this._autoC = {weather: dom('weather')[0], people: dom('person'), rooms, lights, camera: dom('camera')[0], media, power: pw,
      power_items: powers.filter(id => id !== pw).slice(0, 2).map(id => ({entity: id})), alarm, indoor_temp: (rooms.find(r => r.temp) || {}).temp,
      security: sec.slice(0, 3), scenes: [...dom('scene'), ...dom('script')].slice(0, 4).map(id => ({entity: id, name: short(fn(id))}))};
    this._autoKey = h.entities; return this._autoC;
  }
  _licOk() { const k = this.c && this.c.licence; if (this._lk !== k) { this._lk = k; this._lv = checkKey(k); } return this._lv; }
  _cfg() { const r = {...this._auto()}, c = this.c || {}; for (const k in c) if (c[k] !== undefined && c[k] !== null) r[k] = c[k]; return r; }
  connectedCallback() {
    if (!document.getElementById('laboha-fonts')) {
      const l = document.createElement('link'); l.id = 'laboha-fonts'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&family=Inter:wght@300;400;500;600&family=Orbitron:wght@500;700&display=swap';
      document.head.appendChild(l);
    }
    if (!this._root) {
      this._root = this.attachShadow({mode: 'open'});
      this._root.innerHTML = `<style>${CSS}</style>${SYM}<div class="wrap"><div class="cv"><div class="scr"></div></div></div>`;
      this._wrap = this._root.querySelector('.wrap'); this._cv = this._root.querySelector('.cv'); this._scr = this._root.querySelector('.scr');
      this._ro = new ResizeObserver(() => this._fit()); this._ro.observe(this._wrap);
      this._root.addEventListener('click', e => this._click(e));
      this._root.addEventListener('contextmenu', e => { const t = e.target.closest('[data-e]'); if (t && t.dataset.e) { e.preventDefault(); this._more(t.dataset.e); } });
    }
    this._clock = setInterval(() => this._tick(), 10000);
    this._slow = setInterval(() => this._fetch(), 600000);
    this._cam = setInterval(() => this._camRefresh(), 10000);
    this._fetch(); this._subNotif(); this._render();
  }
  disconnectedCallback() {
    clearInterval(this._clock); clearInterval(this._slow); clearInterval(this._cam);
    if (this._unsub) { this._unsub.then(u => u()).catch(() => {}); this._unsub = null; }
  }
  set hass(h) {
    const first = !this._h; this._h = h;
    if (first && this._root) { this._fetch(); this._subNotif(); }
    const sig = this._ids().map(id => { const s = h.states[id]; return s ? s.state + s.last_updated : ''; }).join('|');
    if (sig !== this._sig) { this._sig = sig; this._render(); }
  }
  _ids() {
    const c = this._cfg(), a = [c.weather, c.camera, c.media, c.power, c.alarm, c.indoor_temp];
    (c.rooms || []).forEach(r => a.push(r.temp, r.light)); (c.people || []).forEach(p => a.push(p));
    (c.lights || []).forEach(l => a.push(l.entity)); (c.security || []).forEach(s => a.push(s.entity));
    (c.power_items || []).forEach(p => a.push(p.entity));
    return a.filter(Boolean);
  }
  _fit() {
    if (!this._wrap) return;
    const W = this._wrap.clientWidth, H = this._wrap.clientHeight; if (!W || !H) return;
    const k = Math.min(W / 1600, H / 1000);
    this._cv.style.transform = `translate(${(W - 1600 * k) / 2}px,${(H - 1000 * k) / 2}px) scale(${k})`;
  }
  _st(id) { return id && this._h ? this._h.states[id] : undefined; }
  _name(id, fb) { const s = this._st(id); return fb || (s ? s.attributes.friendly_name : id) || ''; }
  _call(d, s, data) { if (this._h) this._h.callService(d, s, data); }
  _more(id) { this.dispatchEvent(new CustomEvent('hass-more-info', {detail: {entityId: id}, bubbles: true, composed: true})); }
  _click(e) {
    const t = e.target.closest('[data-a]'); if (!t || !t.dataset.e) return;
    const id = t.dataset.e, a = t.dataset.a;
    if (a === 'more') return this._more(id);
    if (a === 'toggle') return this._call('homeassistant', 'toggle', {entity_id: id});
    if (a === 'scene') { const d = id.split('.')[0]; this._lastScene = id; this._render(); return this._call(d, 'turn_on', {entity_id: id}); }
    if (a === 'cover') { const s = this._st(id); return this._call('cover', s && s.state === 'open' ? 'close_cover' : 'open_cover', {entity_id: id}); }
    if (a === 'media') return this._call('media_player', t.dataset.s, {entity_id: id});
  }
  async _fetch() {
    const h = this._h; if (!h) return; const c = this._cfg();
    if (c.weather) try {
      const r = await h.connection.sendMessagePromise({type: 'call_service', domain: 'weather', service: 'get_forecasts', target: {entity_id: c.weather}, service_data: {type: 'daily'}, return_response: true});
      this._fc = ((r.response || {})[c.weather] || {}).forecast || [];
    } catch (e) { this._fc = []; }
    if (c.power) try {
      const r = await h.callWS({type: 'history/history_during_period', start_time: new Date(Date.now() - 864e5).toISOString(), entity_ids: [c.power], minimal_response: true, no_attributes: true});
      const pts = (r[c.power] || []).map(p => [(p.lu || p.lc || 0) * 1000, parseFloat(p.s)]).filter(p => !isNaN(p[1]));
      const t0 = Date.now() - 864e5, b = Array(48).fill(0);
      let last = pts.length ? pts[0][1] : 0, j = 0;
      for (let i = 0; i < 48; i++) { const te = t0 + (i + 1) * 18e5; let mx = null; while (j < pts.length && pts[j][0] <= te) { last = pts[j][1]; mx = Math.max(mx ?? -1e9, last); j++; } b[i] = mx ?? last; }
      this._hist = b;
    } catch (e) { this._hist = null; }
    this._render();
  }
  _subNotif() {
    const h = this._h; if (!h || this._unsub) return; this._notifs = this._notifs || {};
    try {
      this._unsub = h.connection.subscribeMessage(m => {
        if (m.type === 'removed') Object.keys(m.notifications || {}).forEach(k => delete this._notifs[k]);
        else Object.assign(this._notifs, m.notifications || {});
        this._render();
      }, {type: 'persistent_notification/subscribe'});
      this._unsub.catch(() => { this._unsub = null; });
    } catch (e) { this._unsub = null; }
  }
  _tick() { const [h, d] = this._now(); const a = this._root.querySelector('.time'), b = this._root.querySelector('.date'); if (a) a.textContent = h; if (b) b.textContent = d; }
  _now() { const d = new Date(); return [d.toLocaleTimeString('fr-FR', {hour: '2-digit', minute: '2-digit'}), d.toLocaleDateString('fr-FR', {weekday: 'long', day: 'numeric', month: 'long'})]; }
  _camRefresh() { const i = this._root && this._root.querySelector('.feed img'), s = this._st(this._cfg().camera); if (i && s && s.attributes.entity_picture) i.src = s.attributes.entity_picture + '&t=' + Date.now(); }
  _render() {
    if (!this._root || !this._h || !this.c) return;
    const c = this._cfg(), st = c.style || 'aurore', A = (ACC[st] || ACC.aurore)[c.accent || 0] || ACC.aurore[0];
    this._scr.dataset.s = ACC[st] ? st : 'aurore'; this._scr.style.setProperty('--da', A[0]); this._scr.style.setProperty('--dai', A[1]); this._wrap.style.background = getComputedStyle(this._scr).getPropertyValue('--dbg');
    const [hh, dd] = this._now();
    const locked = !FREE.includes(this._scr.dataset.s) && !this._licOk();
    const lightIds = [...(c.lights || []).map(l => l.entity), ...(c.rooms || []).map(r => r.light)].filter(Boolean);
    const lon = [...new Set(lightIds)].filter(id => (this._st(id) || {}).state === 'on').length;
    const it = this._st(c.indoor_temp), al = this._st(c.alarm);
    const w = this._st(c.weather), wx = w ? (WX[w.state] || ['cloud', w.state]) : ['cloud', '–'];
    const sun = this._st('sun.sun'), sset = sun && sun.attributes.next_setting ? new Date(sun.attributes.next_setting).toLocaleTimeString('fr-FR', {hour: '2-digit', minute: '2-digit'}) : '';
    const fc = (this._fc || []).slice(0, 5).map(f => { const d = new Date(f.datetime); return `<div><span>${esc(d.toLocaleDateString('fr-FR', {weekday: 'short'}).replace('.', ''))}</span>${ic((WX[f.condition] || ['cloud'])[0])}<b>${num(f.temperature, 0)}°</b><span>${num(f.templow, 0)}°</span></div>`; }).join('') || '<div><span>Prévisions</span><span>en attente</span></div>';
    const tval = id => { const s = this._st(id); if (!s) return '–'; const v = id.startsWith('climate.') ? s.attributes.current_temperature : s.state; return num(v) + '°'; };
    const rooms = (c.rooms || []).slice(0, 6).map(r => { const l = this._st(r.light), on = l && l.state === 'on'; return `<div class="t ${on ? 'on' : ''} ${!l && r.light ? 'na' : ''}" data-a="${r.light ? 'toggle' : 'more'}" data-e="${esc(r.light || r.temp)}"><div class="ib">${ic(r.icon || 'home')}</div><div><b>${esc(r.name)}</b><span>${r.temp ? tval(r.temp) : ''}${r.temp && r.light ? ' · ' : ''}${r.light ? (on ? 'Allumé' : 'Éteint') : ''}</span></div></div>`; }).join('');
    const ppl = (c.people || []).map((id, i) => { const s = this._st(id), home = s && s.state === 'home', nm = this._name(id), pic = s && s.attributes.entity_picture, g = GR[i % 4]; return `<div class="p ${home ? '' : 'away'}" data-a="more" data-e="${esc(id)}"><div class="av" style="--a1:${g[0]};--a2:${g[1]};${pic ? `background-image:url('${esc(pic)}')` : ''}">${pic ? '' : esc(nm.charAt(0))}</div><b>${esc(nm)}</b><span>${home ? 'Maison' : s && !['not_home', 'unknown', 'unavailable'].includes(s.state) ? esc(s.state) : 'Absent'}</span></div>`; }).join('');
    const nl = Object.values(this._notifs || {}).sort((a, b) => String(b.created_at || '').localeCompare(String(a.created_at || ''))).slice(0, 2);
    const notifs = nl.length ? nl.map(n => `<div class="al"><div class="ib">${ic('bell')}</div><div><b>${esc(n.title || 'Notification')}</b><span>${esc(String(n.message || '').replace(/[#*_`>]/g, '').slice(0, 90))}</span></div></div>`).join('') : `<div class="al"><div class="ib">${ic('bell')}</div><div><b>Tout est calme</b><span>Aucune notification en attente</span></div></div>`;
    const scenes = (c.scenes || []).slice(0, 4).map(s => `<div class="${this._lastScene === s.entity ? 'on' : ''}" data-a="scene" data-e="${esc(s.entity)}">${esc(s.name)}</div>`).join('');
    const lights = (c.lights || []).slice(0, 6).map(l => { const s = this._st(l.entity), on = s && s.state === 'on', pct = on ? Math.round(((s.attributes.brightness ?? 255) / 255) * 100) : 0; return `<div class="t ${on ? 'on' : ''} ${s ? '' : 'na'}" data-a="toggle" data-e="${esc(l.entity)}"><div class="ib">${ic('bulb')}</div><div><b>${esc(l.name || this._name(l.entity))}</b><span>${esc(l.area || '')}${l.area ? ' · ' : ''}${on ? pct + ' %' : 'Éteinte'}</span></div><div class="lv"><i style="width:${pct}%"></i></div></div>`; }).join('');
    const cam = this._st(c.camera), campic = cam && cam.attributes.entity_picture;
    const m = this._st(c.media), ma = m ? m.attributes : {}, playing = m && m.state === 'playing';
    const mpos = ma.media_duration ? Math.min(100, Math.round((ma.media_position || 0) / ma.media_duration * 100)) : 0;
    const pw = this._st(c.power), pitems = (c.power_items || []).slice(0, 2);
    const hs = this._hist; let spark = '';
    if (hs && hs.length) { const mx = Math.max(...hs, 1), pts = hs.map((v, i) => `${(i / (hs.length - 1) * 100).toFixed(1)} ${(30 - v / mx * 26).toFixed(1)}`); const ln = 'M' + pts.join(' L'); spark = `<svg class="spark" viewBox="0 0 100 30" preserveAspectRatio="none"><path class="ar" d="${ln} L100 30 L0 30 Z"/><path class="ln" d="${ln}"/></svg>`; }
    const sec = (c.security || []).slice(0, 3).map(s => { const e = this._st(s.entity), d = s.entity.split('.')[0], v = e ? e.state : 'indisponible'; const on = ['on', 'open', 'unlocked'].includes(v) || (d === 'input_select' && !/désactiv|off/i.test(v)) || (d === 'alarm_control_panel' && v !== 'disarmed'); const lab = d === 'binary_sensor' ? (v === 'on' ? 'Ouvert' : 'Fermé') : {on: 'Allumé', off: 'Éteint', open: 'Ouvert', closed: 'Fermé', locked: 'Verrouillé', unlocked: 'Déverrouillé'}[v] || (AL[v] ? AL[v][0].toUpperCase() + AL[v].slice(1) : v); const act = d === 'cover' ? 'cover' : (d === 'light' || d === 'switch') ? 'toggle' : 'more'; return `<div class="t ${on ? 'on' : ''}" data-a="${act}" data-e="${esc(s.entity)}"><div class="ib">${ic(s.icon || 'lock')}</div><div><b>${esc(s.name || this._name(s.entity))}</b><span>${esc(lab)}</span></div></div>`; }).join('');
    const me = esc(c.media || '');
    this._scr.innerHTML = `<div class="d">
<div class="top"><span class="chip">${ic('home')}${esc(c.title || 'Maison')}</span><span class="chip">${ic('bulb')}${lon} lumière${lon > 1 ? 's' : ''}</span>${it ? `<span class="chip" data-a="more" data-e="${esc(c.indoor_temp)}">${ic('therm')}${num(it.state)} °C</span>` : ''}${al ? `<span class="chip" data-a="more" data-e="${esc(c.alarm)}">${ic('lock')}Alarme ${esc(AL[al.state] || String(al.state).toLowerCase())}</span>` : ''}${locked ? `<span class="chip sp lock" title="Style ${esc(NAMES[st] || st)} en aperçu : ajoutez votre clé de licence LaboHA dans la configuration de la carte">${ic('lock')}Aperçu ${esc(NAMES[st] || st)} · licence requise</span>` : `<span class="chip sp">${ic('wifi')}En ligne</span>`}</div>
<div class="col">
 <div class="c"><div class="time">${hh}</div><div class="date">${dd}</div><div class="sub">${sset ? 'Coucher du soleil ' + sset : ''}</div></div>
 <div class="c" data-a="more" data-e="${esc(c.weather || '')}"><div class="now">${ic(wx[0])}<div><b>${w ? num(w.attributes.temperature) + '°' : '–'}</b><span class="sub">${esc(wx[1])}${w && w.attributes.humidity != null ? ' · humidité ' + num(w.attributes.humidity, 0) + ' %' : ''}</span></div></div><div class="fc">${fc}</div></div>
 <div class="c fill"><div class="h">Pièces<span>${(c.rooms || []).length}</span></div><div class="g2">${rooms}</div></div>
</div>
<div class="col">
 <div class="c"><div class="h">Présence<span>${(c.people || []).filter(id => (this._st(id) || {}).state === 'home').length} à la maison</span></div><div class="ppl">${ppl}</div></div>
 <div class="c"><div class="h">Notifications<span>${Object.keys(this._notifs || {}).length}</span></div>${notifs}</div>
 <div class="scn">${scenes}</div>
 <div class="c fill"><div class="h">Lumières<span>${(c.lights || []).filter(l => (this._st(l.entity) || {}).state === 'on').length > 1 ? (c.lights || []).filter(l => (this._st(l.entity) || {}).state === 'on').length + ' allumées' : (c.lights || []).filter(l => (this._st(l.entity) || {}).state === 'on').length + ' allumée'}</span></div><div class="g3 lt">${lights}</div></div>
</div>
<div class="col">
 <div class="c"><div class="feed" data-a="more" data-e="${esc(c.camera || '')}">${campic ? `<img src="${esc(campic)}" alt="">` : ''}<span class="live">${esc(c.camera_name || this._name(c.camera))}</span></div></div>
 <div class="c media"><div class="cover" style="${ma.entity_picture ? `background-image:url('${esc(ma.entity_picture)}')` : ''}"></div><div><b>${esc(ma.media_title || (m ? 'Rien en lecture' : 'Lecteur indisponible'))}</b><span class="sub">${esc([ma.media_artist, this._name(c.media)].filter(Boolean).join(' · '))}</span><div class="mc"><span data-a="media" data-s="media_previous_track" data-e="${me}">${ic('prev')}</span><div class="pl" data-a="media" data-s="media_play_pause" data-e="${me}">${ic(playing ? 'pause' : 'play')}</div><span data-a="media" data-s="media_next_track" data-e="${me}">${ic('next')}</span><div class="lv"><i style="width:${mpos}%"></i></div></div></div></div>
 <div class="c fill"><div class="h">Énergie<span>24 h</span></div><div class="nums"><div data-a="more" data-e="${esc(c.power || '')}"><b>${pw ? num(pw.state, 0) + ' W' : '–'}</b><span>Maison</span></div>${pitems.map(p => { const s = this._st(p.entity); return `<div data-a="more" data-e="${esc(p.entity)}"><b>${s ? num(s.state, 0) + ' W' : '–'}</b><span>${esc(p.name || this._name(p.entity))}</span></div>`; }).join('')}</div>${spark}</div>
 <div class="g3" style="flex:none">${sec}</div>
</div></div>`;
    this._fit();
  }
}
class LabohaEditor extends HTMLElement {
  setConfig(c) { this._c = {...c}; this._draw(); }
  set hass(h) { this._h = h; }
  _draw() {
    if (!this._r) {
      this._r = this.attachShadow({mode: 'open'});
      this._r.addEventListener('change', e => {
        const t = e.target; if (!t.name) return;
        const c = {...this._c, [t.name]: t.name === 'accent' ? +t.value : t.value.trim()};
        if (t.name === 'licence' && !c.licence) delete c.licence;
        if (t.name === 'style') c.accent = 0;
        this._c = c; this._draw();
        this.dispatchEvent(new CustomEvent('config-changed', {detail: {config: c}, bubbles: true, composed: true}));
      });
    }
    const st = ACC[this._c.style] ? this._c.style : 'aurore', ac = this._c.accent || 0, lic = this._c.licence || '', lok = checkKey(lic);
    this._r.innerHTML = `<style>label{display:block;margin:12px 0 4px;font-weight:500}select{width:100%;padding:8px;border-radius:8px;font:inherit;background:var(--card-background-color);color:var(--primary-text-color);border:1px solid var(--divider-color)}.sw{display:flex;gap:8px;margin-top:8px}.sw i{width:22px;height:22px;border-radius:50%}input{box-sizing:border-box;width:100%;padding:8px;border-radius:8px;font:12px monospace;background:var(--card-background-color);color:var(--primary-text-color);border:1px solid var(--divider-color)}.ok{color:var(--success-color,#2e9e5b)}.ko{color:var(--warning-color,#d98a00)}p{opacity:.7;font-size:13px;line-height:1.4}</style><label>Style</label><select name="style">${Object.keys(ACC).map(k => `<option value="${k}" ${k === st ? 'selected' : ''}>${NAMES[k]}</option>`).join('')}</select><label>Couleur d'accent</label><select name="accent">${ACC[st].map((a, i) => `<option value="${i}" ${i === ac ? 'selected' : ''}>Accent ${i + 1}</option>`).join('')}</select><div class="sw">${ACC[st].map(a => `<i style="background:${a[0]}"></i>`).join('')}</div><label>Clé de licence</label><input name="licence" value="${esc(lic)}" placeholder="LHA-XXXXXXXX-…" spellcheck="false"><p class="${lok ? 'ok' : 'ko'}">${lok ? 'Licence valide : tous les styles sont débloqués.' : FREE.includes(st) ? (lic ? 'Clé non reconnue. Aurore reste gratuit.' : 'Aurore est gratuit. Les 5 autres styles demandent une licence.') : (lic ? 'Clé non reconnue : ce style reste en aperçu.' : 'Ce style est en aperçu : une licence LaboHA le débloque.')}</p><p>Pièces, lumières, capteurs, caméra, lecteur et scènes sont détectés automatiquement. Pour remplacer un bloc, ajoutez sa clé en YAML (rooms, lights, scenes, security…).</p>`;
  }
}
if (!customElements.get('laboha-card-editor')) customElements.define('laboha-card-editor', LabohaEditor);
if (!customElements.get('laboha-card')) customElements.define('laboha-card', LabohaCard);
window.customCards = window.customCards || [];
window.customCards.push({type: 'laboha-card', name: 'LaboHA', description: 'Dashboard tablette LaboHA (6 matières)'});
})();
