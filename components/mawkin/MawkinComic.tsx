/**
 * Three-panel plain-English explainer strip for /mawkin.
 * Pure inline SVG (no client JS, no image assets) so it stays crisp at any width.
 */

const INK = '#1B1F1E';
const IVORY = '#F6EFDD';
const HILL = '#93A074';
const GROUND = '#C4BF84';
const GRASS = '#5E7448';
const FOREST_DEEP = '#0F231C';
const PINE_A = '#203E35';
const PINE_B = '#18332B';
const BARN = '#B23A2B';
const BARN_DARK = '#8C2B21';
const SOIL = '#7C5A3C';
const SOIL_DARK = '#684A30';
const CORN = '#5F8A3A';
const CORN_EAR = '#E9C24A';
const PUMPKIN = '#E27B25';
const PUMPKIN_DARK = '#B85A14';
const DEER = '#B98248';
const DEER_DARK = '#8A5C30';
const BRASS = '#C5A260';
const RED = '#D23B2A';
const TUBE = '#F2C230';
const DROOL = '#8CC4E0';
const STEEL = '#3A403E';

type Pt = [number, number];
type PanelId = 1 | 2 | 3;
type DeerPose = 'stand' | 'walk' | 'bound';
type RobotState = 'asleep' | 'alert' | 'deployed';

/* Shared stage coordinates (viewBox 480 x 400) */
const ROBOT_HOME: Pt = [222, 391];
const INTERCEPT: Pt = [270, 293];

/* ---------- primitives ---------- */

function Limb({ pts, w, fill, outline = 3 }: { pts: Pt[]; w: number; fill: string; outline?: number }) {
  const points = pts.map((p) => p.join(',')).join(' ');
  return (
    <>
      <polyline points={points} fill="none" stroke={INK} strokeWidth={w + outline} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={points} fill="none" stroke={fill} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function Tube({ d, w, fill, outline = 4 }: { d: string; w: number; fill: string; outline?: number }) {
  return (
    <>
      <path d={d} fill="none" stroke={INK} strokeWidth={w + outline} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={fill} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

/** Red exclamation point with little burst ticks. Origin = bottom centre of the dot. */
function Bang({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-6,-32 L6,-32 L3.2,-11 L-3.2,-11 Z" fill={RED} stroke={INK} strokeWidth="2.2" />
      <circle cx="0" cy="-3.5" r="4" fill={RED} stroke={INK} strokeWidth="2.2" />
      <g stroke={RED} strokeWidth="2.4" fill="none">
        <path d="M-13,-27 L-19,-31" />
        <path d="M13,-27 L19,-31" />
        <path d="M-14,-15 L-21,-14" />
        <path d="M14,-15 L21,-14" />
      </g>
    </g>
  );
}

function Pine({ x, y, s = 1, fill = PINE_A }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={2 / s} strokeLinejoin="round">
      <rect x="-3.5" y="-10" width="7" height="10" fill="#3B2A1E" />
      <path d="M-30,-8 L30,-8 L0,-50 Z" fill={fill} />
      <path d="M-24,-34 L24,-34 L0,-72 Z" fill={fill} />
      <path d="M-17,-58 L17,-58 L0,-92 Z" fill={fill} />
    </g>
  );
}

function Tuft({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={GRASS} strokeWidth="2" strokeLinecap="round" fill="none">
      <path d="M0,0 Q-2,-6 -5,-10" />
      <path d="M0,0 L0,-13" />
      <path d="M0,0 Q2,-6 6,-9" />
    </g>
  );
}

function Corn({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} strokeLinecap="round" strokeLinejoin="round">
      <path d="M0,0 L0,-44" stroke={INK} strokeWidth="5" />
      <path d="M0,0 L0,-44" stroke={CORN} strokeWidth="2.6" />
      <g fill={CORN} stroke={INK} strokeWidth="1.3">
        <path d="M0,-12 C-8,-20 -13,-18 -16,-10 C-10,-14 -5,-12 0,-8 Z" />
        <path d="M0,-20 C8,-29 14,-27 16,-19 C10,-23 5,-21 0,-16 Z" />
        <path d="M0,-30 C-7,-38 -12,-37 -14,-30 C-9,-33 -4,-31 0,-27 Z" />
      </g>
      <ellipse cx="4.5" cy="-25" rx="3.2" ry="7" fill={CORN_EAR} stroke={INK} strokeWidth="1.3" transform="rotate(18 4.5 -25)" />
      <path d="M0,-44 L-4,-51 M0,-44 L0,-53 M0,-44 L4,-51" stroke={BRASS} strokeWidth="1.8" fill="none" />
    </g>
  );
}

function Pumpkin({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round">
      <path d="M-1,-11 C-2,-16 1,-18 4,-18" stroke={INK} strokeWidth="5.5" fill="none" />
      <path d="M-1,-11 C-2,-16 1,-18 4,-18" stroke={CORN} strokeWidth="2.6" fill="none" />
      <ellipse cx="0" cy="0" rx="15" ry="11.5" fill={PUMPKIN} stroke={INK} strokeWidth="2" />
      <path d="M-5,-10.5 C-10,-4 -10,5 -5,10.5 M5,-10.5 C10,-4 10,5 5,10.5" stroke={PUMPKIN_DARK} strokeWidth="1.6" fill="none" />
      <path d="M-9,-6 C-11,-3 -11,0 -10,2" stroke="#F6B26B" strokeWidth="1.6" fill="none" />
    </g>
  );
}

/* ---------- the buck ---------- */

const DEER_LEGS: Record<DeerPose, { farFront: Pt[]; nearFront: Pt[]; farHind: Pt[]; nearHind: Pt[] }> = {
  stand: {
    farFront: [[24, -36], [25, -18], [25, 0]],
    nearFront: [[18, -36], [18, -18], [17, 0]],
    farHind: [[-17, -36], [-13, -22], [-20, -12], [-18, 0]],
    nearHind: [[-24, -36], [-20, -22], [-27, -12], [-25, 0]],
  },
  walk: {
    farFront: [[24, -36], [22, -18], [15, -1]],
    nearFront: [[18, -36], [24, -20], [28, 0]],
    farHind: [[-17, -36], [-10, -22], [-14, -11], [-9, 0]],
    nearHind: [[-24, -36], [-24, -22], [-33, -12], [-34, 0]],
  },
  bound: {
    farFront: [[24, -36], [38, -34], [50, -27]],
    nearFront: [[18, -36], [32, -30], [44, -20]],
    farHind: [[-17, -36], [-32, -24], [-44, -16]],
    nearHind: [[-24, -36], [-36, -30], [-50, -24]],
  },
};

function Antler({ fill, dx = 0, dy = 0 }: { fill: string; dx?: number; dy?: number }) {
  const d =
    'M28,-92 C23,-103 28,-114 43,-117 M26,-102 L20,-114 M30,-110 L29,-123 M37,-115 L41,-125';
  return (
    <g transform={`translate(${dx} ${dy})`}>
      <path d={d} fill="none" stroke={INK} strokeWidth="5.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={fill} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Deer({
  x,
  y,
  s = 0.9,
  pose,
  flip = false,
  drool = false,
  alarmed = false,
}: {
  x: number;
  y: number;
  s?: number;
  pose: DeerPose;
  flip?: boolean;
  drool?: boolean;
  alarmed?: boolean;
}) {
  const legs = DEER_LEGS[pose];
  const airborne = pose === 'bound';
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="2" cy="1" rx={airborne ? 34 : 30} ry="4" fill={INK} opacity={airborne ? 0.16 : 0.2} />
      {airborne && (
        <g stroke={INK} strokeWidth="2.4" fill="none">
          <path d="M-60,-64 L-80,-62" />
          <path d="M-62,-52 L-88,-51" />
          <path d="M-60,-40 L-78,-40" />
        </g>
      )}
      <g transform={airborne ? 'translate(0 -16) rotate(-9 0 -40)' : undefined}>
        <Limb pts={legs.farFront} w={4.6} fill={DEER_DARK} />
        <Limb pts={legs.farHind} w={5} fill={DEER_DARK} />
        <Antler fill="#D9CDAE" dx={5} dy={1} />
        <Limb pts={legs.nearFront} w={4.6} fill={DEER} />
        <Limb pts={legs.nearHind} w={5} fill={DEER} />
        {[legs.farFront, legs.nearFront, legs.farHind, legs.nearHind].map((leg, i) => {
          const hoof = leg[leg.length - 1];
          return <circle key={i} cx={hoof[0]} cy={hoof[1]} r="2.7" fill={INK} />;
        })}

        {/* tail: tucked when calm, white flag up when fleeing */}
        {airborne ? (
          <path d="M-28,-48 C-41,-52 -46,-68 -37,-78 C-32,-68 -27,-58 -26,-50 Z" fill={IVORY} stroke={INK} strokeWidth="2.4" />
        ) : (
          <path d="M-29,-50 C-37,-48 -39,-40 -35,-36 C-32,-40 -30,-44 -28,-46 Z" fill={IVORY} stroke={INK} strokeWidth="2.2" />
        )}

        {/* body + neck */}
        <path
          d="M-30,-46 C-30,-58 -14,-58 0,-55 C6,-54 10,-56 13,-58 C17,-66 20,-74 23,-83 L36,-75 C33,-62 32,-50 30,-40 C28,-30 16,-28 4,-29 C-8,-30 -20,-28 -28,-32 C-33,-36 -32,-42 -30,-46 Z"
          fill={DEER}
          stroke={INK}
          strokeWidth="2.4"
        />
        <path d="M-22,-31.5 C-8,-29.5 12,-29 26,-34 C14,-34.5 -6,-34 -22,-31.5 Z" fill={IVORY} />
        <path d="M28,-70 C31,-64 31,-56 29,-48 C33,-56 35,-64 35,-73 Z" fill={IVORY} />

        {/* ear, head, near antler */}
        <path d="M24,-89 C18,-99 11,-100 9,-96 C13,-91 18,-88 23,-86 Z" fill={DEER} stroke={INK} strokeWidth="2.2" />
        <path
          d="M21,-86 C23,-92 31,-93 36,-89 L50,-80 C53,-78 52,-74 49,-73 L38,-72 C32,-72 27,-74 24,-78 C21,-81 20,-83 21,-86 Z"
          fill={DEER}
          stroke={INK}
          strokeWidth="2.4"
        />
        <path d="M44,-76 L50,-79 C52,-77.5 51.5,-74.5 49,-74 L42,-73.4 Z" fill={IVORY} />
        <circle cx="50" cy="-77.2" r="2.3" fill={INK} />
        <Antler fill={IVORY} />
        {alarmed ? (
          <>
            <circle cx="35.5" cy="-85" r="3.6" fill={IVORY} stroke={INK} strokeWidth="1.4" />
            <circle cx="36.4" cy="-85" r="1.5" fill={INK} />
            <path d="M44,-72.5 L47,-69 L41,-70.5 Z" fill={INK} />
          </>
        ) : (
          <>
            <circle cx="35.5" cy="-85" r="2" fill={INK} />
            <circle cx="36.2" cy="-85.7" r="0.7" fill={IVORY} />
          </>
        )}

        {drool && (
          <g fill={DROOL} stroke={INK} strokeWidth="1.2">
            <path d="M44,-73 C42.5,-63 42.5,-56 45.5,-51 C48.5,-56 48.5,-63 47.5,-73 Z" />
            <path d="M45.5,-46 C42,-40 42.4,-35.5 45.5,-34 C48.6,-35.5 49,-40 45.5,-46 Z" />
            <path d="M38.5,-72 C37.4,-66 37.6,-62.5 39.4,-60.5 C41.2,-62.5 41.2,-66 40.6,-72 Z" />
          </g>
        )}

        {alarmed && (
          <>
            <g stroke={INK} strokeWidth="2.2" fill="none">
              <path d="M58,-90 L66,-93" />
              <path d="M59,-81 L68,-81" />
              <path d="M57,-72 L65,-68" />
            </g>
            <g fill={DROOL} stroke={INK} strokeWidth="1.2">
              <path d="M12,-108 C8,-104 8,-100 11,-99 C14,-100 14,-104 12,-108 Z" />
              <path d="M3,-98 C0,-95 0,-92 2.5,-91 C5,-92 5,-95 3,-98 Z" />
            </g>
          </>
        )}
      </g>
    </g>
  );
}

/* ---------- the robot + inflatable scarecrow ---------- */

function Scarecrow() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* arms */}
      <Tube d="M0,-86 C-14,-92 -20,-110 -36,-104" w={7} fill={TUBE} />
      <Tube d="M6,-88 C20,-84 26,-104 41,-110" w={7} fill={TUBE} />
      <g stroke={BRASS} strokeWidth="2" fill="none">
        <path d="M-38,-104 L-45,-108 M-38,-103 L-46,-101 M-38,-102 L-43,-96" />
        <path d="M43,-110 L50,-115 M43,-110 L51,-109 M43,-109 L48,-103" />
      </g>
      {/* body tube */}
      <Tube d="M0,-26 C-10,-52 12,-68 2,-94 C-1,-104 3,-112 5,-120" w={18} fill={TUBE} />
      <rect x="-3" y="-64" width="9" height="9" fill={BARN} stroke={INK} strokeWidth="1.4" transform="rotate(-12 1 -60)" />
      <path d="M-6,-40 L4,-36" stroke={INK} strokeWidth="1.4" strokeDasharray="2 2.5" />
      {/* face */}
      <circle cx="0.5" cy="-113" r="1.9" fill={INK} />
      <circle cx="8.5" cy="-114" r="1.9" fill={INK} />
      <path d="M-3,-105 l2.6,2.4 2.6,-2.4 2.6,2.4 2.6,-2.4 2.6,2.4" stroke={INK} strokeWidth="1.6" fill="none" />
      {/* straw hat */}
      <g transform="rotate(-8 5 -124)">
        <path d="M-4,-124 C-4,-138 15,-138 15,-124 Z" fill={BRASS} stroke={INK} strokeWidth="2" />
        <path d="M-3.4,-127.5 L14.4,-127.5" stroke={BARN} strokeWidth="2.6" />
        <ellipse cx="5.5" cy="-124" rx="17" ry="4" fill={BRASS} stroke={INK} strokeWidth="2" />
      </g>
      {/* wobble marks */}
      <g stroke={INK} strokeWidth="1.8" fill="none">
        <path d="M-22,-74 Q-27,-68 -22,-62" />
        <path d="M24,-70 Q29,-64 24,-58" />
        <path d="M-30,-124 Q-24,-130 -18,-126" />
        <path d="M30,-128 Q36,-134 42,-129" />
      </g>
    </g>
  );
}

function Robot({ x, y, s = 1, state }: { x: number; y: number; s?: number; state: RobotState }) {
  const awake = state !== 'asleep';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="0" cy="1" rx="30" ry="4" fill={INK} opacity="0.2" />
      {state === 'deployed' && <Scarecrow />}

      {/* antenna */}
      {awake ? (
        <>
          <path d="M19,-25 L22,-42" stroke={INK} strokeWidth="2.2" fill="none" />
          <circle cx="22.3" cy="-43.5" r="3" fill={RED} stroke={INK} strokeWidth="1.6" />
          {state === 'alert' && (
            <g stroke={INK} strokeWidth="1.6" fill="none">
              <path d="M28,-49 Q32,-44 29,-38" />
              <path d="M33,-53 Q39,-44 34,-35" />
            </g>
          )}
        </>
      ) : (
        <>
          <path d="M19,-25 C20,-36 27,-37 29,-30" stroke={INK} strokeWidth="2.2" fill="none" />
          <circle cx="29.2" cy="-28.6" r="2.8" fill="#9A988A" stroke={INK} strokeWidth="1.6" />
        </>
      )}

      {/* deck hatch, chassis, wheels */}
      <rect x="-13" y="-31" width="26" height="8" rx="2" fill={BRASS} stroke={INK} strokeWidth="2.2" />
      <rect x="-27" y="-25" width="54" height="16" rx="5" fill={IVORY} stroke={INK} strokeWidth="2.4" />
      <path d="M-1,-25 L-1,-9" stroke={INK} strokeWidth="1.3" opacity="0.55" />
      <rect x="5" y="-20.5" width="16" height="5" rx="1.5" fill={BRASS} stroke={INK} strokeWidth="1.3" />
      {[-18, 0, 18].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy="-6.5" r="7.6" fill={STEEL} stroke={INK} strokeWidth="2.2" />
          <circle cx={wx} cy="-6.5" r="2.6" fill={IVORY} stroke={INK} strokeWidth="1.2" />
        </g>
      ))}

      {/* face */}
      {awake ? (
        <>
          <circle cx="-18.5" cy="-18" r="3.3" fill={INK} />
          <circle cx="-9" cy="-18" r="3.3" fill={INK} />
          <circle cx="-19.4" cy="-18.9" r="1.1" fill={IVORY} />
          <circle cx="-9.9" cy="-18.9" r="1.1" fill={IVORY} />
          {state === 'deployed' && (
            <path d="M-22.5,-23 L-15.5,-21.2 M-5,-23 L-12,-21.2" stroke={INK} strokeWidth="1.8" fill="none" />
          )}
        </>
      ) : (
        <path d="M-22,-18.5 q3.5,3.4 7,0 M-12.5,-18.5 q3.5,3.4 7,0" stroke={INK} strokeWidth="1.9" fill="none" />
      )}

      {state === 'asleep' && (
        <g stroke={INK} strokeWidth="2.2" fill="none">
          <path d="M32,-42 h7 l-7,8 h7" />
          <path d="M39,-59 h9 l-9,10.5 h9" />
          <path d="M45,-80 h12 l-12,14 h12" />
        </g>
      )}
    </g>
  );
}

/* ---------- stage ---------- */

function Camera({ alert }: { alert: boolean }) {
  return (
    <g strokeLinejoin="round" strokeLinecap="round" transform="translate(402 64) scale(1.2) translate(-402 -64)">
      <path d="M402,74 L402,62" stroke={INK} strokeWidth="4" />
      <path d="M374,43 L420,43" stroke={INK} strokeWidth="4.5" />
      <rect x="378" y="44" width="40" height="19" rx="5" fill={IVORY} stroke={INK} strokeWidth="2.2" />
      {[389, 404].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="53.5" r="6.4" fill={INK} />
          <circle cx={cx} cy="53.5" r="3.6" fill={alert ? RED : '#3E767E'} />
          <circle cx={cx - 2.2} cy="52.2" r="1.5" fill={IVORY} />
        </g>
      ))}
      <circle cx="414" cy="48.5" r="1.5" fill={alert ? RED : '#9A988A'} />
    </g>
  );
}

function Barn() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M352,208 L352,128 L362,100 L402,74 L442,100 L452,128 L452,208 Z" fill={BARN} stroke={INK} strokeWidth="2.4" />
      <g stroke={BARN_DARK} strokeWidth="1.3">
        <path d="M366,112 L366,208 M380,96 L380,208 M424,96 L424,208 M438,112 L438,208" />
      </g>
      <path d="M346,131 L359,98 L402,70 L445,98 L458,131" fill="none" stroke={INK} strokeWidth="7" />
      <path d="M346,131 L359,98 L402,70 L445,98 L458,131" fill="none" stroke={IVORY} strokeWidth="2.6" />
      <rect x="393" y="102" width="18" height="18" fill={INK} stroke={IVORY} strokeWidth="2.4" />
      <rect x="384" y="158" width="36" height="50" fill={BARN_DARK} stroke={IVORY} strokeWidth="2.6" />
      <path d="M384,158 L420,208 M420,158 L384,208" stroke={IVORY} strokeWidth="2.2" />
      <path d="M344,208 L460,208" stroke={INK} strokeWidth="2.4" />
    </g>
  );
}

function Garden() {
  const backRow = [338, 362, 386, 410, 434, 458];
  const frontRow = [326, 350, 374, 398, 422, 446, 470];
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M318,262 L480,262 L480,392 L296,392 Z" fill={SOIL} stroke={INK} strokeWidth="2.4" />
      <g stroke={SOIL_DARK} strokeWidth="2">
        <path d="M314,286 L480,286 M309,312 L480,312 M304,346 L480,346" />
      </g>
      {backRow.map((cx) => (
        <Corn key={cx} x={cx} y={271} />
      ))}
      {frontRow.map((cx) => (
        <Corn key={cx} x={cx} y={290} />
      ))}
      <g stroke={INK} strokeWidth="4.6" fill="none">
        <path d="M318,344 C344,334 360,350 386,340 S432,350 474,338" />
        <path d="M326,384 C360,370 400,388 452,374" />
      </g>
      <g stroke={CORN} strokeWidth="2.2" fill="none">
        <path d="M318,344 C344,334 360,350 386,340 S432,350 474,338" />
        <path d="M326,384 C360,370 400,388 452,374" />
      </g>
      <Pumpkin x={338} y={329} s={1} />
      <Pumpkin x={379} y={322} s={0.9} />
      <Pumpkin x={420} y={328} s={1.05} />
      <Pumpkin x={459} y={320} s={0.9} />
      <Pumpkin x={324} y={374} s={0.9} />
      <Pumpkin x={358} y={363} s={1.15} />
      <Pumpkin x={402} y={370} s={1} />
      <Pumpkin x={444} y={361} s={1.2} />
    </g>
  );
}

function Forest() {
  return (
    <g>
      <path
        d="M0,62 L40,56 L80,74 L112,100 L126,152 L118,204 L110,262 L114,330 L106,400 L0,400 Z"
        fill={FOREST_DEEP}
      />
      <Pine x={18} y={152} s={0.92} fill={PINE_B} />
      <Pine x={54} y={156} s={1} />
      <Pine x={92} y={162} s={1} fill={PINE_B} />
      <Pine x={120} y={168} s={0.8} />
      <Pine x={8} y={216} s={1.2} />
      <Pine x={48} y={228} s={1.25} fill={PINE_B} />
      <Pine x={90} y={240} s={1.15} />
      <Pine x={2} y={300} s={1.5} fill={PINE_B} />
      <Pine x={50} y={318} s={1.55} />
      <Pine x={92} y={332} s={1.35} fill={PINE_B} />
      <Pine x={18} y={402} s={1.8} />
      <Pine x={76} y={414} s={1.7} fill={PINE_B} />
      {/* things watching from the dark */}
      <g fill="#E9D98A">
        <ellipse cx="27" cy="190" rx="2.2" ry="1.4" />
        <ellipse cx="34" cy="190" rx="2.2" ry="1.4" />
        <ellipse cx="68" cy="276" rx="2.4" ry="1.5" />
        <ellipse cx="76" cy="276" rx="2.4" ry="1.5" />
        <ellipse cx="24" cy="352" rx="2.6" ry="1.6" />
        <ellipse cx="33" cy="352" rx="2.6" ry="1.6" />
      </g>
    </g>
  );
}

const TUFTS: Array<[number, number, number]> = [
  [150, 172, 0.7],
  [196, 166, 0.65],
  [250, 172, 0.7],
  [306, 168, 0.65],
  [332, 190, 0.75],
  [140, 206, 0.9],
  [226, 204, 0.9],
  [284, 214, 0.95],
  [302, 244, 1],
  [248, 236, 1],
  [128, 300, 1.2],
  [176, 316, 1.2],
  [150, 352, 1.4],
  [288, 356, 1.3],
  [132, 388, 1.5],
  [282, 392, 1.3],
  [228, 318, 1.1],
];

function Scene({ panel }: { panel: PanelId }) {
  const skyId = `mawkin-sky-${panel}`;
  const clipId = `mawkin-clip-${panel}`;
  const [hx, hy] = ROBOT_HOME;
  const [ix, iy] = INTERCEPT;

  return (
    <>
      <defs>
        <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E3D3AC" />
          <stop offset="1" stopColor="#F3EBD3" />
        </linearGradient>
        <clipPath id={clipId}>
          <rect width="480" height="400" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {/* sky, moon, far hills, ground */}
        <rect width="480" height="160" fill={`url(#${skyId})`} />
        <circle cx="214" cy="58" r="25" fill="#FBF6E6" stroke={INK} strokeWidth="1.6" opacity="0.9" />
        <path d="M0,150 Q110,112 230,138 T480,122 L480,170 L0,170 Z" fill={HILL} stroke={INK} strokeWidth="1.6" />
        <rect y="156" width="480" height="244" fill={GROUND} />
        <path d="M0,156 L480,156" stroke={INK} strokeWidth="1.6" />

        <Forest />
        <Barn />
        <Camera alert={panel !== 3} />

        {/* camera's view of the buck */}
        {panel === 1 && (
          <g>
            <path d="M382,54 L102,168 L196,280 Z" fill={TUBE} opacity="0.22" />
            <path d="M382,54 L102,168 M382,54 L196,280" stroke={INK} strokeWidth="1.3" strokeDasharray="5 6" opacity="0.55" fill="none" />
          </g>
        )}

        {TUFTS.map(([tx, ty, ts]) => (
          <Tuft key={`${tx}-${ty}`} x={tx} y={ty} s={ts} />
        ))}

        <Garden />

        {/* charging pad at the robot's home spot */}
        <g strokeLinejoin="round">
          <rect x={hx - 40} y={hy - 5} width="80" height="10" rx="4" fill="#8E8A68" stroke={INK} strokeWidth="2" />
          <circle cx={hx - 30} cy={hy} r="1.8" fill={BRASS} />
          <circle cx={hx + 30} cy={hy} r="1.8" fill={BRASS} />
        </g>

        {panel === 1 && (
          <>
            {/* detection brackets around the buck */}
            <g stroke={RED} strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M104,172 V159 H117" />
              <path d="M186,159 H199 V172" />
              <path d="M199,264 V277 H186" />
              <path d="M117,277 H104 V264" />
            </g>
            <Deer x={144} y={270} pose="stand" drool />
            <Robot x={hx} y={hy} s={1.3} state="asleep" />
            <Bang x={398} y={32} s={0.85} />
          </>
        )}

        {panel === 2 && (
          <>
            {/* walked path (solid) */}
            <path d="M112,264 C136,276 158,268 186,274" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
            <circle cx="112" cy="264" r="4" fill={INK} />
            {/* predicted path (dotted) */}
            <path d="M240,277 Q266,281 308,330" fill="none" stroke={INK} strokeWidth="4.4" strokeLinecap="round" strokeDasharray="0.1 9.5" />
            <path d="M0,0 L-11,-5.5 L-11,5.5 Z" fill={INK} transform="translate(316 339) rotate(49)" />
            {/* robot's planned dash to the intercept */}
            <path d={`M${hx + 26},${hy - 44} L${ix - 4},${iy + 15}`} fill="none" stroke={INK} strokeWidth="1.8" strokeDasharray="5 5" strokeLinecap="round" opacity="0.75" />
            {/* intercept X */}
            <g strokeLinecap="round">
              <path d={`M${ix - 9},${iy - 9} L${ix + 9},${iy + 9} M${ix + 9},${iy - 9} L${ix - 9},${iy + 9}`} stroke={INK} strokeWidth="9" />
              <path d={`M${ix - 9},${iy - 9} L${ix + 9},${iy + 9} M${ix + 9},${iy - 9} L${ix - 9},${iy + 9}`} stroke={RED} strokeWidth="5" />
            </g>
            <Deer x={186} y={274} pose="walk" />
            <Robot x={hx} y={hy} s={1.3} state="alert" />
            <Bang x={hx - 4} y={hy - 62} s={0.9} />
          </>
        )}

        {panel === 3 && (
          <>
            {/* where the buck had got to */}
            <path d="M112,264 C136,276 158,268 186,274 S222,276 232,277" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" opacity="0.3" />
            <Deer x={168} y={271} pose="bound" flip alarmed />
            {/* speed lines from the pad toward the intercept */}
            <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" fill="none">
              <path d="M234,368 L247,341" />
              <path d="M249,366 L260,343" />
              <path d="M224,352 L233,333" />
            </g>
            <Robot x={ix} y={iy + 5} s={1.25} state="deployed" />
          </>
        )}
      </g>
    </>
  );
}

const PANELS: Array<{ id: PanelId; title: string; caption: string; alt: string }> = [
  {
    id: 1,
    title: 'Spotted',
    caption:
      'A buck steps out of the woods with his eye on the pumpkins. The camera on the barn already has its eye on him.',
    alt: 'A farm at dusk: red barn, a small garden of corn and orange pumpkins, tall grass, and a dark forest. A drooling whitetail buck has just stepped out of the forest. A two-lens camera on the barn roof has spotted him, with a red exclamation point above it. A small wheeled robot sleeps on its dock.',
  },
  {
    id: 2,
    title: 'Predicted',
    caption:
      'Mawkin traces where he has walked, works out where he is headed, and picks the spot to cut him off. The robot wakes up.',
    alt: 'The buck is halfway across the grass. A solid line shows the path he has walked, a dotted line shows his predicted path to the garden, and a red X marks the planned interception point. The robot is now awake with a red exclamation point overhead.',
  },
  {
    id: 3,
    title: 'Sent packing',
    caption:
      'The robot races to that spot and up pops an inflatable scarecrow. The buck decides the pumpkins are not worth it.',
    alt: 'The robot has sped to the interception point and an inflatable scarecrow in a straw hat has risen from it, arms flailing. The alarmed buck is bounding back toward the forest with his white tail up.',
  },
];

export default function MawkinComic() {
  return (
    <ol className="grid list-none gap-4 p-0 md:grid-cols-3">
      {PANELS.map((panel) => (
        <li key={panel.id} className="flex flex-col border-2 border-ink bg-surface">
          <div className="relative border-b-2 border-ink">
            <svg
              viewBox="0 0 480 400"
              role="img"
              aria-label={panel.alt}
              className="block h-auto w-full"
              xmlns="http://www.w3.org/2000/svg"
            >
              <Scene panel={panel.id} />
            </svg>
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 border-b-2 border-r-2 border-ink bg-surface px-2 py-0.5 font-mono text-xs font-bold text-ink"
            >
              {panel.id}
            </span>
          </div>
          <div className="p-4">
            <h3 className="font-heading text-base font-bold uppercase tracking-tight text-ink">
              {panel.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-ink-muted">{panel.caption}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
