import { useState } from "react";
import {
  ComposedChart, Area, Line, XAxis, YAxis, Tooltip,
  ReferenceLine, ResponsiveContainer,
} from "recharts";
import {
  Activity, Heart, Droplet, Wind, ChevronLeft, Zap, Target,
} from "lucide-react";

/* ─────────────────────────────────────────────────────────────────────────────
   VELOCITY · Basketball Intelligence
   Coach & Trainer facing · NCAA to NBA pipeline
   Real roster concept: fictional NCAA program (demonstration)
   All physiological data synthetic
   ───────────────────────────────────────────────────────────────────────────── */

// ── Palette: deep court-side dark, electric blue + gold accent ────────────────
const C = {
  ground:    "#080C14",
  surface:   "#0F1520",
  surfaceHi: "#161E2E",
  line:      "#1E2A40",
  lineHi:    "#263348",
  text:      "#E8EDF8",
  muted:     "#AABEDD",
  faint:     "#7A90B0",
  brand:     "#3B82F6",
  brandLo:   "#0A1428",
  jade:      "#10B981",
  amber:     "#F59E0B",
  coral:     "#EF4444",
  gold:      "#EAB308",
  purple:    "#8B5CF6",
};

const sc = v => v >= 80 ? C.jade : v >= 65 ? C.amber : C.coral;

// ── Roster — fictional NCAA basketball program ────────────────────────────────
// Positional structure: PG / SG / SF / PF / C
const ROSTER = {
  PG: [
    {
      id:1, name:"Marcus Ellison", no:3, yr:"Jr.", age:21, ht:"6′4″", wt:"195 lb",
      initials:"ME", pos:"PG", nbaProspect: true, draftRange:"Projected 1st Round",
      readiness:88, rhr:47, hrv:52, vo2:61.2, spo2:99,
      minutes:34.2, load:82, acwr:1.08, sprints:42,
      concern:"Cumulative minute load elevated over 6-game stretch. Manage high-intensity possessions this practice — prioritize walk-through over live 5-on-5.",
      green:"Full green. Explosive first-step metrics and court vision data at season peak. High-leverage minute allocation available.",
      dexa:{ bf:"7.8", fm:"15.2", lm:"172.0", ag:"0.82" },
      domains:[{k:"Metabolic",p:91},{k:"Inflammatory",p:87},{k:"Hormonal",p:84},{k:"Cardiovascular",p:90},{k:"Endocrine",p:85}],
    },
    {
      id:2, name:"Devon Briggs", no:11, yr:"So.", age:20, ht:"6′1″", wt:"180 lb",
      initials:"DB", pos:"PG",
      readiness:76, rhr:51, hrv:39, vo2:58.4, spo2:98,
      minutes:22.4, load:64, acwr:0.94, sprints:31,
      concern:"HRV suppression entering second consecutive day. Managing ankle monitoring. Keep practice minutes under 18 today.",
      green:"HRV and ankle markers clear. Ready for extended backup minutes.",
      dexa:{ bf:"8.4", fm:"15.1", lm:"157.9", ag:"0.83" },
      domains:[{k:"Metabolic",p:77},{k:"Inflammatory",p:71},{k:"Hormonal",p:74},{k:"Cardiovascular",p:79},{k:"Endocrine",p:73}],
    },
  ],
  SG: [
    {
      id:3, name:"Jaylen Cross", no:2, yr:"Sr.", age:23, ht:"6′5″", wt:"205 lb",
      initials:"JC", pos:"SG", nbaProspect:true, draftRange:"2nd Round projection",
      readiness:91, rhr:44, hrv:61, vo2:60.8, spo2:99,
      minutes:36.1, load:88, acwr:1.02, sprints:48,
      concern:"Minor shoulder load flag. Three-point attempt volume at peak — protect shooting shoulder in contact drills.",
      green:"Full green. Three-point efficiency and off-ball movement metrics at season high. Carry intensity into game.",
      dexa:{ bf:"7.4", fm:"15.2", lm:"182.5", ag:"0.81" },
      domains:[{k:"Metabolic",p:93},{k:"Inflammatory",p:90},{k:"Hormonal",p:87},{k:"Cardiovascular",p:92},{k:"Endocrine",p:89}],
    },
    {
      id:4, name:"Trey Williams", no:24, yr:"Fr.", age:19, ht:"6′3″", wt:"188 lb",
      initials:"TW", pos:"SG",
      readiness:72, rhr:54, hrv:34, vo2:56.1, spo2:98,
      minutes:16.8, load:52, acwr:1.21, sprints:26,
      concern:"Acute-to-chronic workload ratio elevated at 1.21 — freshman handling jump in college intensity. Limit to 14 practice minutes. No extended 5-on-5.",
      green:"Workload ratio normalised. Freshman load ceiling increased — clearance for standard rotation minutes.",
      dexa:{ bf:"9.1", fm:"17.1", lm:"163.8", ag:"0.85" },
      domains:[{k:"Metabolic",p:70},{k:"Inflammatory",p:65},{k:"Hormonal",p:68},{k:"Cardiovascular",p:74},{k:"Endocrine",p:69}],
    },
  ],
  SF: [
    {
      id:5, name:"Isaiah Grant", no:13, yr:"R-Jr.", age:22, ht:"6′7″", wt:"215 lb",
      initials:"IG", pos:"SF", nbaProspect:true, draftRange:"Lottery projection",
      readiness:85, rhr:46, hrv:50, vo2:59.4, spo2:99,
      minutes:33.8, load:80, acwr:0.98, sprints:38,
      concern:"Zone 4-5 accumulation slightly elevated this week. Protect explosive capacity — reduce conditioning drills. Live minutes fine.",
      green:"Full green. Switchability and transition output metrics at block best. Deploy across all defensive assignments.",
      dexa:{ bf:"7.1", fm:"15.3", lm:"192.9", ag:"0.80" },
      domains:[{k:"Metabolic",p:88},{k:"Inflammatory",p:84},{k:"Hormonal",p:82},{k:"Cardiovascular",p:87},{k:"Endocrine",p:83}],
    },
    {
      id:6, name:"Kendall Ross", no:31, yr:"Sr.", age:24, ht:"6′8″", wt:"222 lb",
      initials:"KR", pos:"SF/PF",
      readiness:79, rhr:50, hrv:42, vo2:57.8, spo2:98,
      minutes:24.6, load:68, acwr:0.96, sprints:29,
      concern:"Sleep quality decline from travel schedule. Cognitive load compounding physical fatigue. Reduce film session demand today.",
      green:"Sleep and cognitive markers normalised. Versatile-position energy and motor engagement available.",
      dexa:{ bf:"8.8", fm:"19.5", lm:"195.3", ag:"0.84" },
      domains:[{k:"Metabolic",p:80},{k:"Inflammatory",p:76},{k:"Hormonal",p:75},{k:"Cardiovascular",p:81},{k:"Endocrine",p:78}],
    },
  ],
  PF: [
    {
      id:7, name:"Darius Thomas", no:21, yr:"Sr.", age:23, ht:"6′9″", wt:"238 lb",
      initials:"DT", pos:"PF",
      readiness:83, rhr:48, hrv:46, vo2:56.4, spo2:99,
      minutes:28.4, load:74, acwr:0.99, sprints:22,
      concern:"Mild inflammatory signal. Back-to-back minutes ceiling at 28 this week. Post-game recovery window needs extension.",
      green:"Inflammatory signal cleared. Stretch-four intensity and screen-setting aggression available without restriction.",
      dexa:{ bf:"9.2", fm:"21.9", lm:"209.5", ag:"0.86" },
      domains:[{k:"Metabolic",p:84},{k:"Inflammatory",p:78},{k:"Hormonal",p:80},{k:"Cardiovascular",p:83},{k:"Endocrine",p:81}],
    },
    {
      id:8, name:"Jordan Hayes", no:5, yr:"R-So.", age:21, ht:"6′8″", wt:"228 lb",
      initials:"JH", pos:"PF/C",
      readiness:68, rhr:57, hrv:27, vo2:54.2, spo2:97,
      minutes:18.2, load:48, acwr:1.18, sprints:14,
      concern:"Elevated resting HR — autonomic stress signature active. Possible knee irritation from Tuesday. Flag for athletic trainer review before contact today.",
      green:"Autonomic signature and knee markers cleared. Paint presence and interior defense available.",
      dexa:{ bf:"10.4", fm:"23.7", lm:"197.8", ag:"0.87" },
      domains:[{k:"Metabolic",p:66},{k:"Inflammatory",p:60},{k:"Hormonal",p:63},{k:"Cardiovascular",p:71},{k:"Endocrine",p:66}],
    },
  ],
  C: [
    {
      id:9, name:"Malik Johnson", no:42, yr:"R-Jr.", age:22, ht:"7′0″", wt:"258 lb",
      initials:"MJ", pos:"C", nbaProspect:true, draftRange:"1st Round projection",
      readiness:86, rhr:47, hrv:53, vo2:55.1, spo2:99,
      minutes:30.2, load:78, acwr:1.01, sprints:16,
      concern:"Foot soreness flag from wearable asymmetry. Reduce jump training and full-court sprints. Half-court work fully available.",
      green:"Foot markers clear. Rim protection, post scoring, and pick-and-roll efficiency all at season benchmarks.",
      dexa:{ bf:"9.6", fm:"24.8", lm:"226.4", ag:"0.88" },
      domains:[{k:"Metabolic",p:88},{k:"Inflammatory",p:85},{k:"Hormonal",p:83},{k:"Cardiovascular",p:86},{k:"Endocrine",p:84}],
    },
    {
      id:10, name:"Andre Powell", no:35, yr:"Jr.", age:21, ht:"6′11″", wt:"244 lb",
      initials:"AP", pos:"C",
      readiness:74, rhr:52, hrv:37, vo2:52.8, spo2:98,
      minutes:16.8, load:56, acwr:0.93, sprints:10,
      concern:"HRV suppression from altitude travel. Backup center load ceiling at 14 minutes. Prioritize walk-through preparation.",
      green:"Altitude adaptation complete. Backup center energy and shot-blocking instincts available.",
      dexa:{ bf:"11.2", fm:"27.3", lm:"210.1", ag:"0.89" },
      domains:[{k:"Metabolic",p:75},{k:"Inflammatory",p:71},{k:"Hormonal",p:70},{k:"Cardiovascular",p:76},{k:"Endocrine",p:73}],
    },
  ],
};

const ALL_PLAYERS = Object.values(ROSTER).flat();
const POSITIONS = ["PG","SG","SF","PF","C"];
const POS_LABELS = { PG:"Point Guards", SG:"Shooting Guards", SF:"Small Forwards", PF:"Power Forwards", C:"Centers" };

function makeTraj(base, mode, seed) {
  const pts = ["Apr 25","May 2","May 9","May 16","May 23","May 30","Jun 6","Jun 13","Jun 20","Jun 27","Jul 4","Jul 11","Jul 18"];
  const s = n => ((seed * 9301 + n * 49297) % 233280) / 233280;
  return pts.map((d,i) => {
    const actual   = i<=9 ? Math.round(base + Math.sin(i*.8+seed)*6 + s(i*7)*4-2) : null;
    const forecast = i>=8 ? Math.round(mode==="concern" ? base-7+i*.45 : base+3+i*.65) : null;
    const bandRange = forecast ? (mode==="concern" ? 14:10) : 0;
    const bandLow   = forecast ? Math.max(40,forecast-bandRange/2) : 0;
    return {d,actual,forecast,bandLow,bandRange};
  });
}

function getZones(rhr, age) {
  const maxHR = Math.round(208 - 0.7 * age);
  const hrr   = maxHR - rhr;
  const bpm   = pct => Math.round(rhr + pct * hrr);
  return [
    {id:1,label:"Z1",name:"Recovery",  lo:bpm(0.50),hi:bpm(0.60),color:C.jade  },
    {id:2,label:"Z2",name:"Aerobic",   lo:bpm(0.60),hi:bpm(0.70),color:C.brand },
    {id:3,label:"Z3",name:"Tempo",     lo:bpm(0.70),hi:bpm(0.80),color:C.amber },
    {id:4,label:"Z4",name:"Threshold", lo:bpm(0.80),hi:bpm(0.90),color:"#F97316"},
    {id:5,label:"Z5",name:"Max",       lo:bpm(0.90),hi:maxHR,    color:C.coral },
  ];
}

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
  *,*::before,*::after { box-sizing:border-box; margin:0; padding:0; }
  html,body { background:${C.ground}; font-family:'Space Grotesk',sans-serif;
              color:${C.text}; min-height:100vh; -webkit-tap-highlight-color:transparent; }
  button { font-family:inherit; cursor:pointer; border:none; background:none; }
  ::-webkit-scrollbar { width:4px; }
  ::-webkit-scrollbar-thumb { background:${C.line}; border-radius:2px; }
`;

const Mono = ({children,style={}}) => (
  <span style={{fontFamily:"'IBM Plex Mono',monospace",...style}}>{children}</span>
);

function Ring({value,size=80}) {
  const r=size*.38, circ=2*Math.PI*r, cx=size/2, cy=size/2;
  const color=sc(value);
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{flexShrink:0}}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.surfaceHi} strokeWidth={7}/>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={7}
        strokeDasharray={circ} strokeDashoffset={circ*(1-value/100)}
        strokeLinecap="round" transform={`rotate(-90 ${cx} ${cy})`}
        style={{transition:"stroke-dashoffset .6s ease"}}/>
      <text x={cx} y={cy-2} textAnchor="middle" fill={color}
        style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:size*.22,fontWeight:700}}>
        {value}
      </text>
      <text x={cx} y={cy+12} textAnchor="middle" fill={C.faint}
        style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:7,letterSpacing:".1em"}}>
        READINESS
      </text>
    </svg>
  );
}

function DomainBar({label,p}) {
  const color = sc(p);
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
        <Mono style={{fontSize:11,color:C.muted}}>{label}</Mono>
        <Mono style={{fontSize:11,color}}>{p}th</Mono>
      </div>
      <div style={{background:C.surfaceHi,borderRadius:2,height:4}}>
        <div style={{width:`${p}%`,background:color,borderRadius:2,height:4,transition:"width .5s ease"}}/>
      </div>
    </div>
  );
}

function RosterScreen({week,setWeek,onSelect,activeFilter,setActiveFilter}) {
  const all = ALL_PLAYERS;
  const rCount = all.filter(p=>p.readiness>=80).length;
  const wCount = all.filter(p=>p.readiness>=65&&p.readiness<80).length;
  const fCount = all.filter(p=>p.readiness<65).length;

  const filterFn = p => {
    if(!activeFilter) return true;
    if(activeFilter==="ready")   return p.readiness>=80;
    if(activeFilter==="monitor") return p.readiness>=65&&p.readiness<80;
    if(activeFilter==="reduced") return p.readiness<65;
    return true;
  };

  const filteredGroups = POSITIONS
    .map(pos => ({pos, label:POS_LABELS[pos], players:(ROSTER[pos]||[]).filter(filterFn)}))
    .filter(g => g.players.length > 0);

  return (
    <div style={{maxWidth:520,margin:"0 auto",paddingBottom:40}}>

      {/* Header */}
      <div style={{
        padding:"26px 20px 18px",
        background:`linear-gradient(180deg,${C.brandLo} 0%,${C.ground} 100%)`,
        borderBottom:`1px solid ${C.line}`,
      }}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
          <div>
            <div style={{display:"flex",alignItems:"baseline",gap:8,marginBottom:5}}>
              <span style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:22,
                            fontWeight:700,color:C.text}}>Velocity</span>
              <Mono style={{fontSize:10,color:C.brand,letterSpacing:".1em",
                            textTransform:"uppercase",fontWeight:600}}>Basketball</Mono>
            </div>
            <Mono style={{fontSize:11.5,color:C.muted,display:"block"}}>
              Digital Twin · NCAA Program · Coach & Trainer View
            </Mono>
          </div>
          <div style={{
            width:40,height:40,borderRadius:10,
            background:`${C.brand}18`,border:`1px solid ${C.brand}40`,
            display:"flex",alignItems:"center",justifyContent:"center",
          }}>
            <Target size={20} color={C.brand}/>
          </div>
        </div>

        {/* Filter chips */}
        <div style={{display:"flex",gap:7,flexWrap:"wrap",marginBottom:14}}>
          {[
            {id:"ready",  label:"Ready",   count:rCount, color:C.jade },
            {id:"monitor",label:"Monitor", count:wCount, color:C.amber},
            {id:"reduced",label:"Reduced", count:fCount, color:C.coral},
          ].map(({id,label,count,color}) => {
            const active = activeFilter===id;
            return (
              <button key={id} onClick={()=>setActiveFilter(active?null:id)} style={{
                display:"flex",alignItems:"center",gap:6,padding:"6px 12px",
                background:active?`${color}22`:`${color}0f`,
                border:`1.5px solid ${active?color:color+"44"}`,
                borderRadius:99,transition:"all .15s",outline:"none",
              }}>
                <div style={{width:7,height:7,borderRadius:"50%",background:color,
                             boxShadow:active?`0 0 6px ${color}`:"none"}}/>
                <Mono style={{fontSize:11,color,fontWeight:active?600:400}}>
                  {count} {label}
                </Mono>
                {active && <Mono style={{fontSize:9,color,opacity:.7}}>✕</Mono>}
              </button>
            );
          })}
          {activeFilter && (
            <button onClick={()=>setActiveFilter(null)} style={{
              padding:"6px 12px",background:"transparent",
              border:`1px solid ${C.line}`,borderRadius:99,
            }}>
              <Mono style={{fontSize:11,color:C.muted}}>All players</Mono>
            </button>
          )}
        </div>

        {/* Week toggle */}
        <div style={{display:"flex",gap:5,padding:4,background:C.surfaceHi,
                     border:`1px solid ${C.line}`,borderRadius:8}}>
          {[["concern","Concern"],["positive","Green-light"]].map(([id,label])=>{
            const on=week===id;
            const oc=id==="positive"?C.jade:C.amber;
            return (
              <button key={id} onClick={()=>setWeek(id)} style={{
                flex:1,padding:"8px 6px",borderRadius:6,
                fontFamily:"'IBM Plex Mono',monospace",fontSize:11,
                background:on?`${oc}1C`:"transparent",
                color:on?oc:C.faint,transition:"all .16s",
              }}>
                {label} week
              </button>
            );
          })}
        </div>
      </div>

      {/* Roster by position */}
      {filteredGroups.map(({pos,label,players}) => (
        <div key={pos}>
          <div style={{padding:"12px 20px 8px",display:"flex",alignItems:"center",gap:10}}>
            <Mono style={{fontSize:10.5,color:C.brand,letterSpacing:".1em",
                          textTransform:"uppercase",fontWeight:600}}>
              {label}
            </Mono>
            <div style={{flex:1,height:1,background:`${C.brand}22`}}/>
            <Mono style={{fontSize:9.5,color:C.faint}}>{players.length}</Mono>
          </div>

          <div style={{padding:"0 16px",display:"flex",flexDirection:"column",gap:7}}>
            {players.map(p => {
              const color=sc(p.readiness);
              return (
                <button key={p.id} onClick={()=>onSelect(p.id)} style={{
                  width:"100%",textAlign:"left",
                  background:C.surface,border:`1px solid ${C.line}`,
                  borderRadius:12,padding:"13px 15px",
                  display:"flex",alignItems:"center",gap:13,
                  transition:"border-color .15s",
                }}>
                  {/* Jersey number */}
                  <div style={{
                    width:34,height:34,borderRadius:8,flexShrink:0,
                    background:`${C.brand}14`,border:`1px solid ${C.brand}35`,
                    display:"flex",alignItems:"center",justifyContent:"center",
                  }}>
                    <Mono style={{fontSize:12,color:C.brand,fontWeight:600}}>#{p.no}</Mono>
                  </div>

                  <div style={{flex:1,minWidth:0}}>
                    <div style={{
                      display:"flex",alignItems:"center",gap:8,
                      whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",
                    }}>
                      <span style={{fontSize:16,fontWeight:600,color:C.text}}>{p.name}</span>
                      {p.nbaProspect && (
                        <span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:8.5,
                                      color:C.gold,border:`1px solid ${C.gold}44`,
                                      background:`${C.gold}12`,borderRadius:3,
                                      padding:"1px 5px",flexShrink:0}}>
                          NBA
                        </span>
                      )}
                    </div>
                    <div style={{display:"flex",gap:8,marginTop:2}}>
                      <Mono style={{fontSize:11,color:C.muted}}>{p.pos} · {p.yr}</Mono>
                      <Mono style={{fontSize:11,color:C.faint}}>{p.ht} · {p.wt}</Mono>
                    </div>
                  </div>

                  <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:2,flexShrink:0}}>
                    <div style={{fontSize:24,fontWeight:700,color,lineHeight:1}}>{p.readiness}</div>
                    {week==="concern"&&p.readiness<70&&(
                      <Mono style={{fontSize:8.5,color:C.coral,letterSpacing:".04em"}}>REDUCED</Mono>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <div style={{padding:"20px 20px 0",textAlign:"center"}}>
        <Mono style={{fontSize:8.5,color:C.faint,display:"block",lineHeight:1.6}}>
          Synthetic physiological data · Demonstration only · Velocity Health
        </Mono>
      </div>
    </div>
  );
}

function PlayerScreen({playerId,week,onBack}) {
  const A = ALL_PLAYERS.find(p=>p.id===playerId);
  const traj = makeTraj(A.readiness,week,A.id*17);
  const isConcern = week==="concern";
  const color = sc(A.readiness);
  const zones = getZones(A.rhr,A.age);

  return (
    <div style={{maxWidth:520,margin:"0 auto",paddingBottom:48}}>

      {/* Nav */}
      <div style={{
        display:"flex",alignItems:"center",justifyContent:"space-between",
        padding:"18px 16px 14px",
        borderBottom:`1px solid ${C.line}`,
        background:C.ground,position:"sticky",top:0,zIndex:10,
      }}>
        <button onClick={onBack} style={{
          display:"flex",alignItems:"center",gap:5,
          color:C.brand,padding:"5px 10px 5px 7px",
          background:`${C.brand}12`,border:`1px solid ${C.brand}33`,
          borderRadius:99,fontSize:13,fontWeight:600,
        }}>
          <ChevronLeft size={15} color={C.brand}/> Roster
        </button>
        <Mono style={{fontSize:10,color:C.muted,letterSpacing:".06em"}}>
          {isConcern?"CONCERN WEEK":"GREEN-LIGHT WEEK"}
        </Mono>
      </div>

      <div style={{padding:"14px 16px 0",display:"flex",flexDirection:"column",gap:12}}>

        {/* Identity */}
        <div style={{background:C.surface,border:`1px solid ${C.line}`,
                     borderRadius:16,padding:"18px 18px"}}>
          <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between"}}>
            <div style={{flex:1,minWidth:0}}>
              <Mono style={{fontSize:8.5,color:C.brand,letterSpacing:".12em",
                            textTransform:"uppercase",display:"block",marginBottom:5}}>
                Velocity Basketball · Digital Twin
              </Mono>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                <span style={{fontSize:20,fontWeight:700,color:C.text}}>{A.name}</span>
                {A.nbaProspect && (
                  <span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:9,
                                color:C.gold,border:`1px solid ${C.gold}44`,
                                background:`${C.gold}12`,borderRadius:4,padding:"2px 7px"}}>
                    {A.draftRange}
                  </span>
                )}
              </div>
              <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                <Mono style={{fontSize:12,color:C.muted}}>#{A.no} · {A.pos} · {A.yr}</Mono>
                <Mono style={{fontSize:12,color:C.faint}}>{A.ht} · {A.wt} · Age {A.age}</Mono>
              </div>
            </div>
            <Ring value={A.readiness} size={84}/>
          </div>
        </div>

        {/* Engine call */}
        <div style={{
          background:isConcern?`${C.amber}0D`:`${C.jade}0D`,
          border:`1px solid ${isConcern?C.amber:C.jade}40`,
          borderRadius:14,padding:"15px 17px",
        }}>
          <Mono style={{fontSize:9,letterSpacing:".1em",textTransform:"uppercase",
                        color:isConcern?C.amber:C.jade,display:"block",marginBottom:7}}>
            Engine call · {isConcern?"Concern week":"Green-light week"}
          </Mono>
          <div style={{fontSize:15,fontWeight:600,color:C.text,marginBottom:7,lineHeight:1.3}}>
            {isConcern
              ?"Reduce practice intensity. Manage minutes before next game."
              :"Full intensity available. Max-effort deployment cleared."}
          </div>
          <div style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:13.5,color:C.muted,lineHeight:1.65}}>
            {isConcern?A.concern:A.green}
          </div>
        </div>

        {/* Vitals */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}>
          {[
            {label:"Resting HR",value:A.rhr, unit:"bpm",       icon:<Heart size={13} color={C.coral}/>},
            {label:"HRV",       value:A.hrv, unit:"ms",        icon:<Activity size={13} color={C.brand}/>},
            {label:"VO₂ Max",   value:A.vo2, unit:"ml/kg/min", icon:<Wind size={13} color={C.jade}/>},
            {label:"SpO₂",      value:A.spo2,unit:"%",         icon:<Droplet size={13} color={C.brand}/>},
          ].map(v=>(
            <div key={v.label} style={{background:C.surface,border:`1px solid ${C.line}`,
                                       borderRadius:12,padding:"13px 14px"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:7}}>
                <Mono style={{fontSize:11,color:C.muted}}>{v.label}</Mono>
                {v.icon}
              </div>
              <div style={{fontSize:24,fontWeight:700,color:C.text,lineHeight:1}}>
                {v.value}
                <span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:10,
                              color:C.faint,marginLeft:3,fontWeight:400}}>{v.unit}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Basketball-specific metrics */}
        <div style={{background:C.surface,border:`1px solid ${C.line}`,borderRadius:14,padding:"16px 16px"}}>
          <Mono style={{fontSize:9.5,color:C.brand,letterSpacing:".1em",
                        textTransform:"uppercase",display:"block",marginBottom:12}}>
            Game performance metrics · this week
          </Mono>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
            {[
              {label:"Avg MIN",  value:A.minutes, unit:"mpg",  icon:<Target size={12} color={C.brand}/>},
              {label:"Load",     value:A.load,    unit:"AU",   icon:<Zap size={12} color={C.amber}/>},
              {label:"ACWR",     value:A.acwr,    unit:"ratio",
               icon:<Activity size={12} color={A.acwr>1.1?C.coral:C.jade}/>,
               flag: A.acwr>1.1},
            ].map(m=>(
              <div key={m.label} style={{
                background:C.surfaceHi,
                border:`1px solid ${m.flag?C.coral+"44":C.line}`,
                borderRadius:10,padding:"10px 12px",
              }}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:5}}>
                  <Mono style={{fontSize:9,color:C.muted}}>{m.label}</Mono>
                  {m.icon}
                </div>
                <div style={{fontSize:20,fontWeight:700,
                             color:m.flag?C.coral:C.text,lineHeight:1}}>
                  {m.value}
                  <span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:9,
                                color:C.faint,marginLeft:2,fontWeight:400}}>{m.unit}</span>
                </div>
              </div>
            ))}
          </div>
          {A.acwr>1.1&&(
            <div style={{marginTop:10,padding:"8px 12px",background:`${C.coral}10`,
                         border:`1px solid ${C.coral}40`,borderRadius:8}}>
              <Mono style={{fontSize:10,color:C.coral}}>
                ACWR elevated at {A.acwr} — acute workload exceeding chronic baseline. Injury risk window open.
              </Mono>
            </div>
          )}
        </div>

        {/* Trajectory */}
        <div style={{background:C.surface,border:`1px solid ${C.line}`,borderRadius:14,padding:"16px 14px"}}>
          <Mono style={{fontSize:9.5,color:C.brand,letterSpacing:".1em",
                        textTransform:"uppercase",display:"block",marginBottom:12}}>
            Readiness trajectory · 21-day window
          </Mono>
          <div style={{height:170}}>
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={traj} margin={{top:4,right:4,bottom:0,left:-26}}>
                <XAxis dataKey="d" interval={2}
                  tick={{fill:C.faint,fontSize:9,fontFamily:"'IBM Plex Mono',monospace"}}
                  axisLine={false} tickLine={false}/>
                <YAxis domain={[40,100]}
                  tick={{fill:C.faint,fontSize:9,fontFamily:"'IBM Plex Mono',monospace"}}
                  axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{background:C.surface,border:`1px solid ${C.lineHi}`,
                  borderRadius:6,fontSize:11}} labelStyle={{color:C.muted}}/>
                <Area type="monotone" dataKey="bandLow" stackId="b" stroke="none" fill="transparent"/>
                <Area type="monotone" dataKey="bandRange" stackId="b" stroke="none"
                  fill={isConcern?`${C.coral}16`:`${C.jade}16`}/>
                <Line type="monotone" dataKey="actual" stroke={C.brand} strokeWidth={2.5}
                  dot={{fill:C.brand,r:3}} connectNulls={false}/>
                <Line type="monotone" dataKey="forecast"
                  stroke={isConcern?C.coral:C.jade}
                  strokeWidth={2} strokeDasharray="5 4" dot={false} connectNulls={false}/>
                <ReferenceLine x="Jul 4" stroke={C.lineHi} strokeDasharray="3 3"
                  label={{value:"Today",fill:C.faint,fontSize:9,
                          fontFamily:"'IBM Plex Mono',monospace",position:"insideTopRight"}}/>
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* HR Zones */}
        <div style={{background:C.surface,border:`1px solid ${C.line}`,borderRadius:14,padding:"16px 16px"}}>
          <Mono style={{fontSize:9.5,color:C.brand,letterSpacing:".1em",
                        textTransform:"uppercase",display:"block",marginBottom:6}}>
            HR zones · Karvonen HRR · Seiler 5-zone
          </Mono>
          <Mono style={{fontSize:9,color:C.faint,display:"block",marginBottom:12,lineHeight:1.5}}>
            MaxHR {Math.round(208-0.7*A.age)} bpm · HRR {Math.round(208-0.7*A.age)-A.rhr} bpm
          </Mono>
          <div style={{display:"flex",flexWrap:"wrap",gap:5,marginBottom:14}}>
            {zones.map(z=>(
              <span key={z.id} style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:9.5,
                padding:"3px 8px",borderRadius:4,color:z.color,
                border:`1px solid ${z.color}44`,background:`${z.color}10`}}>
                {z.label} {z.lo}–{z.hi}
              </span>
            ))}
          </div>
          {[
            {day:"Mon",label:"Practice",    z:[16,24,26,18,6],debt:true },
            {day:"Wed",label:"Shootaround", z:[24,32,20,10,4],debt:false},
            {day:"Fri",label:"Game day",    z:[18,20,22,16,4],debt:false},
          ].map((sess,i)=>{
            const total=sess.z.reduce((a,b)=>a+b,0);
            return (
              <div key={i} style={{marginBottom:10}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                  <Mono style={{fontSize:10,color:C.muted}}>{sess.day} · {sess.label}</Mono>
                  <Mono style={{fontSize:10,color:sess.debt?C.amber:C.jade}}>
                    {sess.debt?"debt":"clear"}
                  </Mono>
                </div>
                <div style={{display:"flex",height:8,borderRadius:2,overflow:"hidden",gap:1}}>
                  {sess.z.map((m,zi)=>(
                    <div key={zi} style={{
                      width:`${(m/total)*100}%`,
                      background:zones[zi].color,opacity:.9,
                    }}/>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* DEXA */}
        <div style={{background:C.surface,border:`1px solid ${C.line}`,borderRadius:14,padding:"16px 16px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <Mono style={{fontSize:9.5,color:C.brand,letterSpacing:".1em",textTransform:"uppercase"}}>
              Body composition · DEXA
            </Mono>
            <Mono style={{fontSize:9,padding:"3px 8px",borderRadius:4,
                          color:C.jade,border:`1px solid ${C.jade}44`,background:`${C.jade}10`}}>
              ATHLETE PROFILE
            </Mono>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}>
            {[
              {l:"Body fat", v:A.dexa.bf, u:"%"},
              {l:"Fat mass", v:A.dexa.fm, u:"lb"},
              {l:"Lean mass",v:A.dexa.lm, u:"lb"},
              {l:"A/G ratio",v:A.dexa.ag, u:""},
            ].map(t=>(
              <div key={t.l} style={{background:C.surfaceHi,border:`1px solid ${C.line}`,
                                     borderRadius:9,padding:"10px 12px"}}>
                <Mono style={{fontSize:10,color:C.muted,display:"block",marginBottom:4}}>{t.l}</Mono>
                <div style={{fontSize:21,fontWeight:700,color:C.text,lineHeight:1}}>
                  {t.v}
                  <span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:9,
                                color:C.faint,marginLeft:2,fontWeight:400}}>{t.u}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Biomarker domains */}
        <div style={{background:C.surface,border:`1px solid ${C.line}`,borderRadius:14,padding:"16px 16px"}}>
          <Mono style={{fontSize:9.5,color:C.brand,letterSpacing:".1em",
                        textTransform:"uppercase",display:"block",marginBottom:12}}>
            Biomarker domains · current panel
          </Mono>
          <div style={{display:"flex",flexDirection:"column",gap:11}}>
            {A.domains.map(d=><DomainBar key={d.k} label={d.k} p={d.p}/>)}
          </div>
        </div>

        <div style={{textAlign:"center",paddingTop:6}}>
          <Mono style={{fontSize:8.5,color:C.faint,display:"block",lineHeight:1.6}}>
            Synthetic physiological data · Demonstration only · Velocity Health
          </Mono>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [selectedId, setSelectedId] = useState(null);
  const [week, setWeek] = useState("concern");
  const [activeFilter, setActiveFilter] = useState(null);

  return (
    <>
      <style>{CSS}</style>
      <div style={{minHeight:"100vh",background:C.ground}}>
        {selectedId
          ? <PlayerScreen playerId={selectedId} week={week} onBack={()=>setSelectedId(null)}/>
          : <RosterScreen week={week} setWeek={setWeek} onSelect={setSelectedId}
                          activeFilter={activeFilter} setActiveFilter={setActiveFilter}/>
        }
      </div>
    </>
  );
}