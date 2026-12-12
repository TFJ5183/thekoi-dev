export default function Flames() {
  return (
    <>
      <div className="hero-glow absolute inset-0" />
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="gBottom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.15" stopColor="var(--flame-deep)" stopOpacity="0" />
            <stop
              offset="0.45"
              stopColor="var(--flame-dark)"
              stopOpacity=".8"
            />
            <stop offset="0.65" stopColor="var(--flame-red)" />
            <stop offset="0.8" stopColor="var(--flame-orange)" />
            <stop offset="1" stopColor="var(--flame-warm)" />
          </linearGradient>
          <linearGradient id="gRight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--flame-deep)" stopOpacity="0" />
            <stop offset="0.3" stopColor="var(--flame-dark)" stopOpacity=".8" />
            <stop offset="0.52" stopColor="var(--flame-orange)" />
            <stop offset="0.69" stopColor="var(--flame-warm)" />
            <stop offset="1" stopColor="var(--flame-yellow)" />
          </linearGradient>
          <radialGradient id="gCorner" cx="1" cy="0" r="1">
            <stop offset="0" stopColor="var(--flame-highlight)" />
            <stop
              offset="0.35"
              stopColor="var(--flame-warm)"
              stopOpacity=".9"
            />
            <stop offset="1" stopColor="var(--flame-orange)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="mxBottom" x1="0" x2="1">
            <stop offset="0" stopColor="#fff" />
            <stop offset=".45" stopColor="#fff" stopOpacity=".9" />
            <stop offset="1" stopColor="#fff" stopOpacity=".25" />
          </linearGradient>
          <linearGradient id="myRight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" />
            <stop offset=".45" stopColor="#fff" stopOpacity=".95" />
            <stop offset="1" stopColor="#fff" stopOpacity=".3" />
          </linearGradient>
          <mask
            id="mBottom"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="100%"
            height="100%"
          >
            <rect width="100%" height="100%" fill="url(#mxBottom)" />
          </mask>
          <mask
            id="mRight"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="100%"
            height="100%"
          >
            <rect width="100%" height="100%" fill="url(#myRight)" />
          </mask>
        </defs>
        <g mask="url(#mBottom)">
          <rect
            x="-10%"
            y="45%"
            width="120%"
            height="75%"
            fill="url(#gBottom)"
          />
          <rect
            x="-10%"
            y="60%"
            width="120%"
            height="60%"
            fill="url(#gBottom)"
            opacity=".7"
            style={{ mixBlendMode: "screen" }}
          />
        </g>
        <g mask="url(#mRight)">
          <rect
            x="55%"
            y="-10%"
            width="65%"
            height="120%"
            fill="url(#gRight)"
          />
          <rect
            x="65%"
            y="-10%"
            width="55%"
            height="120%"
            fill="url(#gRight)"
            opacity=".7"
            style={{ mixBlendMode: "screen" }}
          />
        </g>
        <circle
          cx="100%"
          cy="0"
          r="34%"
          fill="url(#gCorner)"
          style={{ mixBlendMode: "screen" }}
        />
      </svg>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_30%_38%,#050505_30%,rgba(5,5,5,.85)_55%,transparent_100%)]" />
    </>
  )
}
