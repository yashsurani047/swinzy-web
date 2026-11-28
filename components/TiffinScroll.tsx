"use client";
import { useEffect, useRef, useState } from "react";
import { PlayStoreButton } from "./StoreButton";

/* ---------- tiny animation helpers ---------- */
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const eo = (t: number) => 1 - Math.pow(1 - t, 3);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/* ---------- scene constants (SVG user units) ---------- */
const CX = 400;
const RX = 130; // dabba radius
const RY = 30;
const H = 64; // dabba body height
const STACK = [250, 320, 390, 460]; // top-ellipse centre y of dabba 0 (top) … 3 (bottom) when stacked
const SPREAD = [140, 275, 410, 545]; // when exploded
const TH = { x: 400, y: 392, r: 262 }; // thali

// food order matches dabbas, top to bottom
const FOODS = [
  { key: "dal", slot: { x: 548, y: 327, sx: 0.55, sy: 0.55 } },
  { key: "sabji", slot: { x: 546, y: 472, sx: 0.57, sy: 0.57 } },
  { key: "rice", slot: { x: 380, y: 292, sx: 0.92, sy: 0.62 } },
  { key: "roti", slot: { x: 262, y: 440, sx: 0.78, sy: 0.78 } },
] as const;

const PHASES = [
  { from: 0, to: 0.24, k: "Step 1", h: "Your tiffin arrives, sealed fresh.", t: "Packed in a steel dabba set by a home kitchen near you." },
  { from: 0.24, to: 0.56, k: "Step 2", h: "Open it up. Every dabba, a different dish.", t: "Dal, sabji, rice and rotis. Cooked that morning, the ghar jaisa way." },
  { from: 0.56, to: 0.9, k: "Step 3", h: "Served on your thali, just like home.", t: "Everything lands exactly where it belongs." },
  { from: 0.9, to: 1.01, k: "Ready", h: "Ghar jaisa khana, at your doorstep.", t: "Order a single tiffin or subscribe from 1 day to 1 year." },
];

const RICE_GRAINS: readonly [cx: number, cy: number, rot: number][] = [
  [18, 0, 0], [-34.63, 31.78, 47], [6.5, -75.72, 94], [21.38, 27.71, 141],
  [-63.06, -10.9, 8], [19.35, -12.44, 55], [-13.21, 50.29, 102], [-37.82, -71.63, 149],
  [37.68, 13.43, 16], [-63.55, 26.88, 63], [11.62, -25.47, 110], [17.63, 54.2, 157],
  [-74.9, -42.26, 24], [43.83, -10.21, 71], [-41.74, 61.11, 118], [-4.71, -32.66, 165],
  [48.02, 39.22, 32], [-20.97, 1.21, 79], [34.82, -35.88, 126], [-2.2, 78.97, 173],
  [-24.9, -28.7, 40], [66.57, 7.59, 87], [-21.02, 15.3, 134], [10.88, -53.91, 1],
  [43.44, 71.9, 48], [-41.27, -12.08, 95], [64.58, -31.83, 142], [-11.22, 28.9, 9],
  [-21.82, -55.89, 56], [17.06, 8.37, 103], [-46.04, 13.57, 150], [39.69, -65.98, 17],
  [7.19, 35.28, 64], [-52.63, -38.15, 111],
];

function Food({ k }: { k: (typeof FOODS)[number]["key"] }) {
  switch (k) {
    case "dal":
      return (
        <g>
          <circle r="100" fill="url(#gDal)" />
          <path d="M-60 -10 C-30 -62 40 -62 62 -8 C80 38 10 70 -30 48 C-62 30 -38 4 -8 10" fill="none" stroke="#FFE08A" strokeWidth="9" strokeLinecap="round" opacity=".75" />
          {[[-40, 40], [30, -50], [55, 28], [-62, -22], [8, 62], [-6, -20]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5.500" fill="#3E9B4F" />)}
          {[[-20, 18], [44, -18], [-52, 6]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4.500" fill="#C21F1F" />)}
        </g>
      );
    case "sabji":
      return (
        <g>
          <circle r="100" fill="url(#gSabji)" />
          {[[-46, -30, 18], [10, -52, 4], [40, -6, -14], [-20, 28, 12], [28, 46, -8], [-62, 24, 20], [64, 38, 8]].map(([x, y, r], i) => (
            <rect key={i} x={x - 17} y={y - 17} width="34" height="34" rx="7" fill="#FFE9C2" stroke="#E8B97A" strokeWidth="3" transform={`rotate(${r} ${x} ${y})`} />
          ))}
          {[[-10, -8], [58, 8], [-44, 54], [18, 14], [-70, -8]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill="#3E9B4F" />)}
        </g>
      );
    case "rice":
      return (
        <g>
          <circle r="100" fill="url(#gRice)" stroke="#D8D3C2" strokeWidth="4" />
          {RICE_GRAINS.map(([cx, cy, rot], i) => (
            <ellipse
              key={i}
              cx={cx}
              cy={cy}
              rx="9"
              ry="3.6"
              fill="#fff"
              stroke="#E4E2DA"
              strokeWidth="1.5"
              transform={`rotate(${rot} ${cx} ${cy})`}
            />
          ))}
          {[[-30, -20], [34, 26], [6, 52], [-50, 30]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill="#77B85A" />)}
        </g>
      );
    default:
      return (
        <g>
          <circle r="100" fill="url(#gRoti)" stroke="#C99552" strokeWidth="3" />
          <circle r="82" fill="none" stroke="#E7BE80" strokeWidth="4" opacity=".6" />
          {[[-40, -30, 11], [32, -44, 9], [50, 18, 12], [-26, 38, 10], [8, -4, 8], [-62, 14, 8], [20, 60, 7]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#A8691F" opacity=".5" />)}
        </g>
      );
  }
}

function Dabba({ cy, i }: { cy: number; i: number }) {
  return (
    <g>
      {/* body */}
      <path d={`M${CX - RX} ${cy} V${cy + H} A${RX} ${RY} 0 0 0 ${CX + RX} ${cy + H} V${cy}`} fill="url(#gSteel)" />
      {/* ridges */}
      <path d={`M${CX - RX} ${cy + 22} A${RX} ${RY} 0 0 0 ${CX + RX} ${cy + 22}`} fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2" />
      <path d={`M${CX - RX} ${cy + 44} A${RX} ${RY} 0 0 0 ${CX + RX} ${cy + 44}`} fill="none" stroke="#7d868e" strokeOpacity=".35" strokeWidth="2" />
      {/* brand band */}
      <path d={`M${CX - RX} ${cy + 10} A${RX} ${RY} 0 0 0 ${CX + RX} ${cy + 10}`} fill="none" stroke="#E30B2C" strokeWidth="5" strokeOpacity={i === 3 ? 0.9 : 0.9} />
      {/* open top */}
      <ellipse cx={CX} cy={cy} rx={RX} ry={RY} fill="#EEF1F3" stroke="#A8B0B7" strokeWidth="2" />
      <ellipse cx={CX} cy={cy + 1} rx={RX - 11} ry={RY - 6} fill="url(#gInner)" />
    </g>
  );
}

export default function TiffinScroll() {
  const wrap = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => { setStill(mq.matches); if (mq.matches) setP(1); };
    apply();
    mq.addEventListener("change", apply);
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = wrap.current;
      if (!el || mq.matches) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      setP(total > 0 ? clamp(-r.top / total) : 0);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); mq.removeEventListener("change", apply); if (raf) cancelAnimationFrame(raf); };
  }, []);

  /* ----- derived animation state ----- */
  const handle = ease(seg(p, 0.0, 0.1));
  const lid = ease(seg(p, 0.1, 0.26));
  const explode = ease(seg(p, 0.28, 0.46));
  const dabbaFade = 1 - ease(seg(p, 0.56, 0.72));
  const thaliIn = ease(seg(p, 0.46, 0.6));
  const extras = ease(seg(p, 0.9, 1));
  const cys = STACK.map((s, i) => lerp(s, SPREAD[i], explode));
  const phase = still ? PHASES.length - 1 : PHASES.findIndex((ph) => p >= ph.from && p < ph.to);

  const foodState = FOODS.map((f, i) => {
    const appear = i === 0 ? seg(p, 0.16, 0.24) : seg(p, 0.32 + 0.02 * i, 0.4 + 0.02 * i);
    const st = 0.58 + 0.065 * i;
    const t = ease(seg(p, st, st + 0.16));
    const shape = eo(seg(p, st, st + 0.07));
    const x = lerp(CX, f.slot.x, t);
    const y = lerp(cys[i] + 2, f.slot.y, t) - Math.sin(Math.PI * t) * 70;
    const sx = lerp(1.1, f.slot.sx, shape);
    const sy = lerp(0.22, f.slot.sy, shape);
    return { f, appear, x, y, sx, sy, t };
  });

  return (
    <section
      ref={wrap}
      aria-label="Animation: a tiffin opens and its dishes are served onto a thali"
      className="relative bg-white"
      style={{ height: still ? "auto" : "min(480vh, 4600px)" }}
    >
      <div className={`${still ? "py-16" : "sticky top-0 h-[100svh] pt-[4.5rem]"} overflow-hidden`}>
        <div className="mx-auto flex h-full max-w-7xl flex-col px-4 sm:px-6 lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-6 lg:px-8">
          {/* copy */}
          <div className="relative z-10 shrink-0 text-center lg:text-left">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-brand sm:text-sm">From dabba to thali</p>
            <div className={`relative mt-3 ${still ? "" : "h-[8.5rem] sm:h-[9.5rem] lg:h-[17rem]"}`}>
              {PHASES.map((ph, i) => {
                const on = still ? i === PHASES.length - 1 : i === phase;
                return (
                  <div
                    key={ph.k}
                    aria-hidden={!on}
                    className={`${still ? "" : "absolute inset-x-0 top-0"} transition-all duration-500 ease-out ${on ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"} ${still && !on ? "hidden" : ""}`}
                  >
                    <h2 className="text-[1.65rem] font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-[3.2rem]">{ph.h}</h2>
                    <p className="mx-auto mt-3 max-w-md text-[15px] leading-7 text-muted sm:text-lg lg:mx-0">{ph.t}</p>
                    {i === PHASES.length - 1 && <div className="mt-5 flex justify-center lg:justify-start"><PlayStoreButton dark /></div>}
                  </div>
                );
              })}
            </div>
            {!still && (
              <div className="mt-2 hidden items-center gap-2 lg:flex" aria-hidden>
                {PHASES.map((ph, i) => <span key={ph.k} className={`h-1.5 rounded-full transition-all duration-500 ${i === phase ? "w-10 bg-brand" : "w-4 bg-brand/20"}`} />)}
                <span className="ml-3 text-xs font-bold uppercase tracking-widest text-muted">{p < 0.98 ? "Keep scrolling" : "Served"}</span>
              </div>
            )}
          </div>

          {/* scene */}
          <div className="relative min-h-0 flex-1 lg:h-full lg:max-h-[46rem]">
            <svg viewBox="100 80 600 600" className="relative mx-auto h-full w-full" role="img" aria-label="A steel tiffin opening and serving dal, sabji, rice and roti onto a thali">
              <defs>
                <linearGradient id="gSteel" x1="0" x2="1">
                  <stop offset="0" stopColor="#9aa3ab" /><stop offset=".22" stopColor="#eef1f3" /><stop offset=".5" stopColor="#c3cad0" /><stop offset=".78" stopColor="#f6f8f9" /><stop offset="1" stopColor="#8f98a0" />
                </linearGradient>
                <linearGradient id="gInner" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7c858c" /><stop offset="1" stopColor="#b6bdc3" /></linearGradient>
                <radialGradient id="gPlate" cx=".38" cy=".3" r=".9"><stop offset="0" stopColor="#ffffff" /><stop offset=".6" stopColor="#dde2e6" /><stop offset="1" stopColor="#b4bcc3" /></radialGradient>
                <radialGradient id="gPlateIn" cx=".4" cy=".32" r=".85"><stop offset="0" stopColor="#f7f9fa" /><stop offset="1" stopColor="#cfd5da" /></radialGradient>
                <radialGradient id="gKat" cx=".4" cy=".3" r=".9"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#aab2b9" /></radialGradient>
                <radialGradient id="gKatIn" cx=".5" cy=".6" r=".7"><stop offset="0" stopColor="#d4d9dd" /><stop offset="1" stopColor="#7e868d" /></radialGradient>
                <radialGradient id="gDal" cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#FFC93C" /><stop offset="1" stopColor="#E59A12" /></radialGradient>
                <radialGradient id="gSabji" cx=".4" cy=".35" r=".85"><stop offset="0" stopColor="#F26B2E" /><stop offset="1" stopColor="#B6320F" /></radialGradient>
                <radialGradient id="gRice" cx=".4" cy=".35" r=".85"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#ECE9DF" /></radialGradient>
                <radialGradient id="gRoti" cx=".4" cy=".35" r=".85"><stop offset="0" stopColor="#F4D49A" /><stop offset="1" stopColor="#D9A760" /></radialGradient>
                <filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9" /></filter>
              </defs>

              {/* ground shadow */}
              <ellipse cx={CX} cy={lerp(520, 640, explode)} rx={lerp(170, 120, thaliIn)} ry="22" fill="#6a1020" opacity={0.18 * (1 - thaliIn)} filter="url(#soft)" />

              {/* carrier frame + handle */}
              <g transform={`translate(0 ${-110 * handle})`} opacity={1 - handle}>
                <path d={`M${CX - RX - 6} ${STACK[3] + H} V${STACK[0] - 40}`} stroke="#9aa3ab" strokeWidth="6" strokeLinecap="round" />
                <path d={`M${CX + RX + 6} ${STACK[3] + H} V${STACK[0] - 40}`} stroke="#9aa3ab" strokeWidth="6" strokeLinecap="round" />
                <path d={`M${CX - RX - 6} ${STACK[0] - 40} C${CX - RX - 6} ${STACK[0] - 170} ${CX + RX + 6} ${STACK[0] - 170} ${CX + RX + 6} ${STACK[0] - 40}`} fill="none" stroke="#aeb6bd" strokeWidth="9" strokeLinecap="round" />
                <path d={`M${CX - 46} ${STACK[0] - 118} Q${CX} ${STACK[0] - 134} ${CX + 46} ${STACK[0] - 118}`} fill="none" stroke="#E30B2C" strokeWidth="15" strokeLinecap="round" />
              </g>

              {/* dabbas: bottom first */}
              <g opacity={dabbaFade} transform={`translate(0 ${40 * (1 - dabbaFade)})`}>
                {[3, 2, 1, 0].map((i) => <Dabba key={i} cy={cys[i]} i={i} />)}
                {/* lid on the top dabba */}
                <g
                  opacity={1 - seg(lid, 0.55, 1)}
                  transform={`translate(${lid * 250} ${-lid * 80 - eo(seg(lid, 0, 0.4)) * 20}) rotate(${lid * 24} ${CX} ${cys[0]})`}
                >
                  <path d={`M${CX - RX - 4} ${cys[0] - 12} V${cys[0] + 6} A${RX + 4} ${RY + 2} 0 0 0 ${CX + RX + 4} ${cys[0] + 6} V${cys[0] - 12}`} fill="url(#gSteel)" />
                  <ellipse cx={CX} cy={cys[0] - 12} rx={RX + 4} ry={RY + 2} fill="#F3F5F6" stroke="#A8B0B7" strokeWidth="2" />
                  <ellipse cx={CX} cy={cys[0] - 12} rx={RX - 30} ry={RY - 10} fill="none" stroke="#C5CBD0" strokeWidth="2" />
                  <rect x={CX - 14} y={cys[0] - 36} width="28" height="20" rx="8" fill="#E30B2C" />
                  <ellipse cx={CX} cy={cys[0] - 36} rx="14" ry="5" fill="#ff5f72" />
                </g>
              </g>

              {/* thali */}
              <g opacity={thaliIn} transform={`translate(${TH.x} ${TH.y}) scale(${lerp(0.82, 1, thaliIn)}) translate(${-TH.x} ${-TH.y})`}>
                <ellipse cx={TH.x} cy={TH.y + 26} rx={TH.r - 6} ry={TH.r - 40} fill="#4a0a14" opacity=".2" filter="url(#soft)" />
                <circle cx={TH.x} cy={TH.y} r={TH.r} fill="url(#gPlate)" stroke="#aab2b9" strokeWidth="2.500" />
                <circle cx={TH.x} cy={TH.y} r={TH.r - 18} fill="none" stroke="#E30B2C" strokeWidth="4" opacity=".75" />
                <circle cx={TH.x} cy={TH.y} r={TH.r - 36} fill="url(#gPlateIn)" stroke="#c0c7cd" strokeWidth="2" />
                <circle cx={TH.x} cy={TH.y} r={TH.r - 62} fill="none" stroke="#fff" strokeWidth="2" opacity=".7" />
                <path d={`M${TH.x - TH.r + 40} ${TH.y - 70} A${TH.r - 20} ${TH.r - 20} 0 0 1 ${TH.x - 40} ${TH.y - TH.r + 30}`} fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".7" />
                {/* katoris (bowls) */}
                {[FOODS[0].slot, FOODS[1].slot].map((s, i) => (
                  <g key={i} opacity={ease(seg(p, 0.54 + i * 0.03, 0.66 + i * 0.03))}>
                    <circle cx={s.x} cy={s.y + 6} r="66" fill="#4a0a14" opacity=".18" filter="url(#soft)" />
                    <circle cx={s.x} cy={s.y} r="66" fill="url(#gKat)" stroke="#9aa3ab" strokeWidth="2" />
                    <circle cx={s.x} cy={s.y} r="56" fill="url(#gKatIn)" />
                  </g>
                ))}
                {/* extras */}
                <g opacity={extras} transform={`translate(0 ${(1 - extras) * 16})`}>
                  <circle cx="404" cy="488" r="50" fill="#F1D9A6" stroke="#D3AE6C" strokeWidth="3" />
                  {[[-18, -10], [14, -18], [4, 16], [-24, 20], [28, 10]].map(([x, y], i) => <circle key={i} cx={404 + x} cy={488 + y} r="3.500" fill="#8a5a1c" opacity=".6" />)}
                  <path d="M318 548 a34 34 0 0 1 68 0 z" fill="#FFE86B" stroke="#E5C625" strokeWidth="3" />
                  <path d="M328 548 a24 24 0 0 1 48 0" fill="none" stroke="#FFF7B0" strokeWidth="3" />
                  <path d="M448 548 q30 -22 62 -6 q-26 6 -62 6z" fill="#3E9B4F" />
                </g>
              </g>

              {/* foods */}
              {foodState.map(({ f, appear, x, y, sx, sy, t }) => (
                <g key={f.key} opacity={appear} transform={`translate(${x} ${y}) scale(${sx} ${sy})`}>
                  {t > 0 && <circle r="100" cy="7" fill="#3a0a12" opacity={0.16 * t} />}
                  <Food k={f.key} />
                  {/* rim catches light inside katori */}
                  {t > 0.97 && (f.key === "dal" || f.key === "sabji") && <circle r="100" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="6" />}
                </g>
              ))}

              {/* katori rims above the food */}
              {[FOODS[0].slot, FOODS[1].slot].map((s, i) => (
                <circle key={i} cx={s.x} cy={s.y} r="66" fill="none" stroke="#c7cdd2" strokeWidth="5" opacity={foodState[i].t > 0.9 ? 1 : 0} />
              ))}

              {/* steam */}
              <g opacity={extras} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round">
                {[[548, 262], [586, 268], [546, 405], [584, 412]].map(([x, y], i) => (
                  <path key={i} className="steam" style={{ animationDelay: `${i * 0.5}s` }} d={`M${x} ${y} c-10 -14 10 -26 0 -40 s-10 -24 0 -36`} stroke="#8a7a70" strokeOpacity=".45" />
                ))}
              </g>
            </svg>
          </div>
        </div>

        {/* scroll hint */}
        {!still && p < 0.04 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-5 flex flex-col items-center gap-1 text-xs font-bold uppercase tracking-widest text-muted" aria-hidden>
            Scroll to open
            <span className="h-8 w-5 rounded-full border-2 border-brand/50 p-1"><span className="block h-2 w-full animate-bounce rounded-full bg-brand" /></span>
          </div>
        )}
      </div>
    </section>
  );
}
