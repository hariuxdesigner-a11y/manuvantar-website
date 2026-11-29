import { LogoMark } from "./Logo";

/**
 * Intro loader in the spirit of the reference: brand colour, the mark drawing
 * itself, circular rotating type. Pure CSS: it is server-rendered and removes
 * itself after ~1.9s, shown once per browser session, never under reduced motion.
 */
export function Loader() {
  const text = "manuvantar · technologies · connected ·";
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html:
            "try{if(sessionStorage.getItem('mv-intro'))document.documentElement.classList.add('no-intro');sessionStorage.setItem('mv-intro','1')}catch(e){}",
        }}
      />
      <div className="intro-loader" aria-hidden>
        <div className="relative grid size-56 place-items-center">
          <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 size-full">
            <defs>
              <path id="intro-circle" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
            </defs>
            <text fill="rgb(245 243 239 / .75)" style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, letterSpacing: "0.22em", textTransform: "uppercase" }}>
              <textPath href="#intro-circle" textLength="505" lengthAdjust="spacing">{text}</textPath>
            </text>
          </svg>
          <span className="logo-reveal"><LogoMark className="size-20" color="#f5f3ef" /></span>
        </div>
      </div>
    </>
  );
}
