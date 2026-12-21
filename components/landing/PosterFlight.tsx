import type { CSSProperties } from "react";
export default function PosterFlight() {
  return (
    <>
      <section
        className="poster-flight"
        id="film-collection"
        aria-labelledby="poster-flight-title"
      >
        <div className="poster-flight__stage">
          <div className="poster-flight__scene" aria-hidden="true">
            <div
              className="flight-poster"
              style={
                {
                  "--art": "var(--stars)",
                  "--paper": "#95acc8",
                } as CSSProperties
              }
            >
              <strong>Orbit</strong>
            </div>
            <div
              className="flight-poster"
              style={
                {
                  "--art": "var(--city)",
                  "--paper": "#e69979",
                } as CSSProperties
              }
            >
              <strong>Metro</strong>
            </div>
            <div
              className="flight-poster"
              style={
                {
                  "--art": "var(--mesa)",
                  "--paper": "#f5ae7c",
                } as CSSProperties
              }
            >
              <strong>Afterglow</strong>
            </div>
            <div
              className="flight-poster"
              style={
                {
                  "--art": "var(--signal)",
                  "--paper": "#adc9bd",
                } as CSSProperties
              }
            >
              <strong>Alpine</strong>
            </div>
            <div
              className="flight-poster"
              style={
                {
                  "--art": "var(--falls)",
                  "--paper": "#96b3ad",
                } as CSSProperties
              }
            >
              <strong>Cascade</strong>
            </div>
            <div
              className="flight-poster"
              style={
                {
                  "--art": "var(--grove)",
                  "--paper": "#c9af69",
                } as CSSProperties
              }
            >
              <strong>Canopy</strong>
            </div>
            <div
              className="flight-poster"
              style={
                {
                  "--art": "var(--city)",
                  "--paper": "#e69979",
                } as CSSProperties
              }
            >
              <strong>Metro</strong>
            </div>
            <div
              className="flight-poster"
              style={
                {
                  "--art": "var(--falls)",
                  "--paper": "#96b3ad",
                } as CSSProperties
              }
            >
              <strong>Cascade</strong>
            </div>
            <div
              className="flight-poster"
              style={
                {
                  "--art": "var(--stars)",
                  "--paper": "#95acc8",
                } as CSSProperties
              }
            >
              <strong>Orbit</strong>
            </div>
            <div
              className="flight-poster"
              style={
                {
                  "--art": "var(--mesa)",
                  "--paper": "#f5ae7c",
                } as CSSProperties
              }
            >
              <strong>Afterglow</strong>
            </div>
            <div
              className="flight-poster"
              style={
                {
                  "--art": "var(--grove)",
                  "--paper": "#c9af69",
                } as CSSProperties
              }
            >
              <strong>Canopy</strong>
            </div>
            <div
              className="flight-poster"
              style={
                {
                  "--art": "var(--signal)",
                  "--paper": "#adc9bd",
                } as CSSProperties
              }
            >
              <strong>Alpine</strong>
            </div>
            <div
              className="flight-poster"
              style={
                {
                  "--art": "var(--mesa)",
                  "--paper": "#f5ae7c",
                } as CSSProperties
              }
            >
              <strong>Afterglow</strong>
            </div>
            <div
              className="flight-poster"
              style={
                {
                  "--art": "var(--signal)",
                  "--paper": "#adc9bd",
                } as CSSProperties
              }
            >
              <strong>Alpine</strong>
            </div>
            <div
              className="flight-poster"
              style={
                {
                  "--art": "var(--grove)",
                  "--paper": "#c9af69",
                } as CSSProperties
              }
            >
              <strong>Canopy</strong>
            </div>
            <div
              className="flight-poster"
              style={
                {
                  "--art": "var(--stars)",
                  "--paper": "#95acc8",
                } as CSSProperties
              }
            >
              <strong>Orbit</strong>
            </div>
            <div
              className="flight-poster"
              style={
                {
                  "--art": "var(--falls)",
                  "--paper": "#96b3ad",
                } as CSSProperties
              }
            >
              <strong>Cascade</strong>
            </div>
            <div
              className="flight-poster"
              style={
                {
                  "--art": "var(--city)",
                  "--paper": "#e69979",
                } as CSSProperties
              }
            >
              <strong>Metro</strong>
            </div>
          </div>
          <div className="poster-flight__copy">
            <button
              className="poster-flight__replay"
              type="button"
              aria-label="Replay nullcuts logo animation"
            >
              <svg
                className="poster-flight__mark"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 680 600"
                aria-hidden="true"
                focusable="false"
              >
                <title>nullcuts - Frame by Frame</title>
                <g fill="#FF5000">
                  <path
                    id="poster-mark-frame-back"
                    d="M270 141 V87 C270 48 307 20 345 34 L588 125 C616 135 635 162 635 192 V379 C635 409 616 434 587 444 L451 481 Q466 465 466 437 V259 C466 230 449 207 421 196 Z"
                    opacity="1"
                  >
                    <animate
                      attributeName="d"
                      begin="0.58s"
                      dur="1.12s"
                      values="M 166.5 362.64 V 349.68 C 166.5 340.32 169.275 333.6 172.125 336.96 L 190.35 358.8 C 192.45 361.2 193.875 367.68 193.875 374.88 V 419.76 C 193.875 426.96 192.45 432.96 190.275 435.36 L 180.075 444.24 Q 181.2 440.4 181.2 433.68 V 390.96 C 181.2 384 179.925 378.48 177.825 375.84 Z;M 294.6 160.26 V 111.12 C 294.6 75.63 323.46 50.15 353.1 62.89 L 542.64 145.7 C 564.48 154.8 579.3 179.37 579.3 206.67 V 376.84 C 579.3 404.14 564.48 426.89 541.86 435.99 L 435.78 469.66 Q 447.48 455.1 447.48 429.62 V 267.64 C 447.48 241.25 434.22 220.32 412.38 210.31 Z;M 267.76 138.632 V 83.984 C 267.76 44.516 305.426 16.18 344.11 30.348 L 591.484 122.44 C 619.988 132.56 639.33 159.884 639.33 190.244 V 379.488 C 639.33 409.848 619.988 435.148 590.466 445.268 L 452.018 482.712 Q 467.288 466.52 467.288 438.184 V 258.048 C 467.288 228.7 449.982 205.424 421.478 194.292 Z;M270 141 V87 C270 48 307 20 345 34 L588 125 C616 135 635 162 635 192 V379 C635 409 616 434 587 444 L451 481 Q466 465 466 437 V259 C466 230 449 207 421 196 Z"
                      keyTimes="0;0.52;0.84;1"
                      calcMode="spline"
                      keySplines="0.20 0.70 0.25 1;0.18 0.72 0.30 1;0.30 0 0.25 1"
                      fill="freeze"
                    />
                    <animate
                      attributeName="opacity"
                      begin="0s"
                      dur="0.82s"
                      values="0;0;1"
                      keyTimes="0;0.707317;1"
                      fill="freeze"
                    />
                  </path>
                  <path
                    id="poster-mark-frame-middle"
                    d="M150 244 V197 C150 166 180 145 210 156 L395 227 C417 235 430 254 430 278 V433 C430 458 414 480 390 488 L274 527 Q282 514 282 492 V342 C282 318 267 297 245 288 Z"
                    opacity="1"
                  >
                    <animate
                      attributeName="d"
                      begin="0.3s"
                      dur="1.05s"
                      values="M 139.5 390.96 V 379.68 C 139.5 372.24 141.75 367.2 144 369.84 L 157.875 386.88 C 159.525 388.8 160.5 393.36 160.5 399.12 V 436.32 C 160.5 442.32 159.3 447.6 157.5 449.52 L 148.8 458.88 Q 149.4 455.76 149.4 450.48 V 414.48 C 149.4 408.72 148.275 403.68 146.625 401.52 Z;M 165.8 261.64 V 218.87 C 165.8 190.66 189.2 171.55 212.6 181.56 L 356.9 246.17 C 374.06 253.45 384.2 270.74 384.2 292.58 V 433.63 C 384.2 456.38 371.72 476.4 353 483.68 L 262.52 519.17 Q 268.76 507.34 268.76 487.32 V 350.82 C 268.76 328.98 257.06 309.87 239.9 301.68 Z;M 148.48 241.848 V 194.284 C 148.48 162.912 179.02 141.66 209.56 152.792 L 397.89 224.644 C 420.286 232.74 433.52 251.968 433.52 276.256 V 433.116 C 433.52 458.416 417.232 480.68 392.8 488.776 L 274.712 528.244 Q 282.856 515.088 282.856 492.824 V 341.024 C 282.856 316.736 267.586 295.484 245.19 286.376 Z;M150 244 V197 C150 166 180 145 210 156 L395 227 C417 235 430 254 430 278 V433 C430 458 414 480 390 488 L274 527 Q282 514 282 492 V342 C282 318 267 297 245 288 Z"
                      keyTimes="0;0.52;0.84;1"
                      calcMode="spline"
                      keySplines="0.20 0.70 0.25 1;0.18 0.72 0.30 1;0.30 0 0.25 1"
                      fill="freeze"
                    />
                    <animate
                      attributeName="opacity"
                      begin="0s"
                      dur="0.54s"
                      values="0;0;1"
                      keyTimes="0;0.555556;1"
                      fill="freeze"
                    />
                  </path>
                  <path
                    id="poster-mark-frame-front"
                    d="M44 330 C44 301 72 281 100 292 L216 338 C235 345 246 362 246 383 V503 C246 529 223 546 199 534 L75 474 C56 465 44 447 44 426 Z"
                    opacity="1"
                  >
                    <animate
                      attributeName="d"
                      begin="0.04s"
                      dur="0.9s"
                      values="M 137.425 393.84 C 137.425 386.88 139.525 382.08 141.625 384.72 L 150.325 395.76 C 151.75 397.44 152.575 401.52 152.575 406.56 V 435.36 C 152.575 441.6 150.85 445.68 149.05 442.8 L 139.75 428.4 C 138.325 426.24 137.425 421.92 137.425 416.88 Z;M 51.22 346.56 C 51.22 320.17 73.06 301.97 94.9 311.98 L 185.38 353.84 C 200.2 360.21 208.78 375.68 208.78 394.79 V 503.99 C 208.78 527.65 190.84 543.12 172.12 532.2 L 75.4 477.6 C 60.58 469.41 51.22 453.03 51.22 433.92 Z;M 43.182 327.992 C 43.182 298.644 71.686 278.404 100.19 289.536 L 218.278 336.088 C 237.62 343.172 248.818 360.376 248.818 381.628 V 503.068 C 248.818 529.38 225.404 546.584 200.972 534.44 L 74.74 473.72 C 55.398 464.612 43.182 446.396 43.182 425.144 Z;M44 330 C44 301 72 281 100 292 L216 338 C235 345 246 362 246 383 V503 C246 529 223 546 199 534 L75 474 C56 465 44 447 44 426 Z"
                      keyTimes="0;0.52;0.84;1"
                      calcMode="spline"
                      keySplines="0.20 0.70 0.25 1;0.18 0.72 0.30 1;0.30 0 0.25 1"
                      fill="freeze"
                    />
                    <animate
                      attributeName="opacity"
                      begin="0s"
                      dur="0.28s"
                      values="0;0;1"
                      keyTimes="0;0.142857;1"
                      fill="freeze"
                    />
                  </path>
                </g>
              </svg>
            </button>
            <h2 id="poster-flight-title">
              Every frame
              <br />
              sets a mood.
            </h2>
            <a href="#studio">
              Explore the studio <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
