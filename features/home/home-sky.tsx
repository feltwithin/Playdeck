/**
 * Homepage backdrop: a pale sky with soft clouds drifting on two layers,
 * and a music staff that curves across the page with notes bobbing on it.
 * Purely decorative; motion stops under prefers-reduced-motion.
 */

const CLOUD_PATH =
  "M46 78c-19 0-34-13-34-30 0-15 12-28 28-30C45 7 59 0 75 0c18 0 33 10 38 25 3-1 7-2 11-2 18 0 32 13 32 29 0 1 0 2-1 3 11 3 19 12 19 23H46z"

function Cloud({
  className,
  shade = false,
}: {
  className: string
  shade?: boolean
}) {
  return (
    <svg
      viewBox="0 0 175 80"
      className={className}
      aria-hidden
      focusable="false"
    >
      <path d={CLOUD_PATH} fill="white" />
      {shade ? (
        <path
          d="M12 50c4 16 18 28 34 28h129c0-6-2-11-6-15-40 8-110 8-157-13z"
          fill="var(--home-cloud-shade)"
        />
      ) : null}
    </svg>
  )
}

/** One staff line: a gentle wave across a 1440-wide viewBox. */
function staffLine(offset: number) {
  const y = 560 + offset
  return `M-40 ${y} C 260 ${y - 150}, 520 ${y + 120}, 760 ${y - 30} S 1220 ${y - 190}, 1480 ${y - 60}`
}

function Note({
  x,
  y,
  beamed = false,
  className,
}: {
  x: number
  y: number
  beamed?: boolean
  className: string
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={className}>
        <ellipse cx="0" cy="0" rx="9" ry="6.5" transform="rotate(-22)" />
        <rect x="7" y="-42" width="3" height="42" rx="1.5" />
        {beamed ? (
          <>
            <ellipse
              cx="34"
              cy="-6"
              rx="9"
              ry="6.5"
              transform="rotate(-22 34 -6)"
            />
            <rect x="41" y="-48" width="3" height="42" rx="1.5" />
            <path d="M7 -42 L44 -48 L44 -40 L7 -34 Z" />
          </>
        ) : (
          <path d="M10 -42 c 10 6 16 12 12 24 c -2 -8 -6 -12 -12 -14 Z" />
        )}
      </g>
    </g>
  )
}

export function HomeSky() {
  return (
    <div aria-hidden className="home-sky pointer-events-none absolute inset-0">
      <div className="home-sky-glow" />

      <div className="home-cloud-layer home-cloud-layer-far">
        <Cloud className="absolute top-[9%] left-[4%] w-40 opacity-80" />
        <Cloud className="absolute top-[22%] left-[58%] w-32 opacity-70" />
        <Cloud className="absolute top-[64%] left-[78%] w-36 opacity-75" />
      </div>

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
      >
        <g className="home-staff">
          {[0, 14, 28, 42, 56].map((offset) => (
            <path key={offset} d={staffLine(offset)} />
          ))}
        </g>
        <g className="home-notes">
          <Note x={740} y={520} beamed className="home-note home-note-b" />
          <Note x={1400} y={420} className="home-note home-note-a" />
          <Note x={1290} y={770} className="home-note home-note-c" />
        </g>
      </svg>

      <div className="home-cloud-layer home-cloud-layer-near">
        <Cloud
          shade
          className="absolute top-[3%] right-[-4%] w-[22rem] max-w-[60vw]"
        />
        <Cloud
          shade
          className="absolute bottom-[-6%] left-[-6%] w-[26rem] max-w-[70vw]"
        />
        <Cloud
          shade
          className="absolute right-[18%] bottom-[-10%] w-72 max-w-[50vw]"
        />
      </div>
    </div>
  )
}
