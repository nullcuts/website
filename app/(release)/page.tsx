import Snowfall from "./snowfall";

export const metadata = {
  title: "nullcuts \u2014 Rolling out soon",
  description: "nullcuts \u2014 Still in the cutroom, rolling out soon.",
  icons: { icon: "/assets/image-09.svg" },
};
export default function ReleasePage() {
  return (
    <>
      <Snowfall />
      <header className="topbar">
        <a className="brand" href="#top" aria-label="nullcuts home">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 680 600"
            aria-hidden="true"
          >
            <g fill="#FF5000">
              <path d="M270 141V87c0-39 37-67 75-53l243 91c28 10 47 37 47 67v187c0 30-19 55-48 65l-136 37q15-16 15-44V259c0-29-17-52-45-63Z" />
              <path d="M150 244v-47c0-31 30-52 60-41l185 71c22 8 35 27 35 51v155c0 25-16 47-40 55l-116 39q8-13 8-35V342c0-24-15-45-37-54Z" />
              <path d="M44 330c0-29 28-49 56-38l116 46c19 7 30 24 30 45v120c0 26-23 43-47 31L75 474c-19-9-31-27-31-48Z" />
            </g>
          </svg>
          <span>nullcuts</span>
        </a>
      </header>
      <main className="stage">
        <svg
          className="mark animated-mark"
          id="nullcuts-mark"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 680 600"
          role="img"
          aria-label="nullcuts logo"
        >
          <g fill="#FF5000">
            <path
              d="M270 141 V87 C270 48 307 20 345 34 L588 125 C616 135 635 162 635 192 V379 C635 409 616 434 587 444 L451 481 Q466 465 466 437 V259 C466 230 449 207 421 196 Z"
              opacity="1"
            >
              <animate
                className="mark-anim"
                attributeName="d"
                begin="0.48s"
                dur="1.05s"
                values="M 166.5 362.64 V 349.68 C 166.5 340.32 169.275 333.6 172.125 336.96 L 190.35 358.8 C 192.45 361.2 193.875 367.68 193.875 374.88 V 419.76 C 193.875 426.96 192.45 432.96 190.275 435.36 L 180.075 444.24 Q 181.2 440.4 181.2 433.68 V 390.96 C 181.2 384 179.925 378.48 177.825 375.84 Z;M 294.6 160.26 V 111.12 C 294.6 75.63 323.46 50.15 353.1 62.89 L 542.64 145.7 C 564.48 154.8 579.3 179.37 579.3 206.67 V 376.84 C 579.3 404.14 564.48 426.89 541.86 435.99 L 435.78 469.66 Q 447.48 455.1 447.48 429.62 V 267.64 C 447.48 241.25 434.22 220.32 412.38 210.31 Z;M 267.76 138.632 V 83.984 C 267.76 44.516 305.426 16.18 344.11 30.348 L 591.484 122.44 C 619.988 132.56 639.33 159.884 639.33 190.244 V 379.488 C 639.33 409.848 619.988 435.148 590.466 445.268 L 452.018 482.712 Q 467.288 466.52 467.288 438.184 V 258.048 C 467.288 228.7 449.982 205.424 421.478 194.292 Z;M270 141 V87 C270 48 307 20 345 34 L588 125 C616 135 635 162 635 192 V379 C635 409 616 434 587 444 L451 481 Q466 465 466 437 V259 C466 230 449 207 421 196 Z"
                keyTimes="0;0.52;0.84;1"
                calcMode="spline"
                keySplines="0.20 0.70 0.25 1;0.18 0.72 0.30 1;0.30 0 0.25 1"
                fill="freeze"
              />
              <animate
                className="mark-anim"
                attributeName="opacity"
                begin="0s"
                dur="0.72s"
                values="0;0;1"
                keyTimes="0;0.65;1"
                fill="freeze"
              />
            </path>
            <path
              d="M150 244 V197 C150 166 180 145 210 156 L395 227 C417 235 430 254 430 278 V433 C430 458 414 480 390 488 L274 527 Q282 514 282 492 V342 C282 318 267 297 245 288 Z"
              opacity="1"
            >
              <animate
                className="mark-anim"
                attributeName="d"
                begin="0.24s"
                dur="0.98s"
                values="M 139.5 390.96 V 379.68 C 139.5 372.24 141.75 367.2 144 369.84 L 157.875 386.88 C 159.525 388.8 160.5 393.36 160.5 399.12 V 436.32 C 160.5 442.32 159.3 447.6 157.5 449.52 L 148.8 458.88 Q 149.4 455.76 149.4 450.48 V 414.48 C 149.4 408.72 148.275 403.68 146.625 401.52 Z;M 165.8 261.64 V 218.87 C 165.8 190.66 189.2 171.55 212.6 181.56 L 356.9 246.17 C 374.06 253.45 384.2 270.74 384.2 292.58 V 433.63 C 384.2 456.38 371.72 476.4 353 483.68 L 262.52 519.17 Q 268.76 507.34 268.76 487.32 V 350.82 C 268.76 328.98 257.06 309.87 239.9 301.68 Z;M 148.48 241.848 V 194.284 C 148.48 162.912 179.02 141.66 209.56 152.792 L 397.89 224.644 C 420.286 232.74 433.52 251.968 433.52 276.256 V 433.116 C 433.52 458.416 417.232 480.68 392.8 488.776 L 274.712 528.244 Q 282.856 515.088 282.856 492.824 V 341.024 C 282.856 316.736 267.586 295.484 245.19 286.376 Z;M150 244 V197 C150 166 180 145 210 156 L395 227 C417 235 430 254 430 278 V433 C430 458 414 480 390 488 L274 527 Q282 514 282 492 V342 C282 318 267 297 245 288 Z"
                keyTimes="0;0.52;0.84;1"
                calcMode="spline"
                keySplines="0.20 0.70 0.25 1;0.18 0.72 0.30 1;0.30 0 0.25 1"
                fill="freeze"
              />
              <animate
                className="mark-anim"
                attributeName="opacity"
                begin="0s"
                dur="0.48s"
                values="0;0;1"
                keyTimes="0;0.5;1"
                fill="freeze"
              />
            </path>
            <path
              d="M44 330 C44 301 72 281 100 292 L216 338 C235 345 246 362 246 383 V503 C246 529 223 546 199 534 L75 474 C56 465 44 447 44 426 Z"
              opacity="1"
            >
              <animate
                className="mark-anim"
                attributeName="d"
                begin="0.04s"
                dur="0.86s"
                values="M 137.425 393.84 C 137.425 386.88 139.525 382.08 141.625 384.72 L 150.325 395.76 C 151.75 397.44 152.575 401.52 152.575 406.56 V 435.36 C 152.575 441.6 150.85 445.68 149.05 442.8 L 139.75 428.4 C 138.325 426.24 137.425 421.92 137.425 416.88 Z;M 51.22 346.56 C 51.22 320.17 73.06 301.97 94.9 311.98 L 185.38 353.84 C 200.2 360.21 208.78 375.68 208.78 394.79 V 503.99 C 208.78 527.65 190.84 543.12 172.12 532.2 L 75.4 477.6 C 60.58 469.41 51.22 453.03 51.22 433.92 Z;M 43.182 327.992 C 43.182 298.644 71.686 278.404 100.19 289.536 L 218.278 336.088 C 237.62 343.172 248.818 360.376 248.818 381.628 V 503.068 C 248.818 529.38 225.404 546.584 200.972 534.44 L 74.74 473.72 C 55.398 464.612 43.182 446.396 43.182 425.144 Z;M44 330 C44 301 72 281 100 292 L216 338 C235 345 246 362 246 383 V503 C246 529 223 546 199 534 L75 474 C56 465 44 447 44 426 Z"
                keyTimes="0;0.52;0.84;1"
                calcMode="spline"
                keySplines="0.20 0.70 0.25 1;0.18 0.72 0.30 1;0.30 0 0.25 1"
                fill="freeze"
              />
              <animate
                className="mark-anim"
                attributeName="opacity"
                begin="0s"
                dur="0.26s"
                values="0;0;1"
                keyTimes="0;0.14;1"
                fill="freeze"
              />
            </path>
          </g>
        </svg>
        <svg
          className="mark static-mark"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 680 600"
          role="img"
          aria-label="nullcuts logo"
        >
          <g fill="#FF5000">
            <path
              d="M270 141 V87 C270 48 307 20 345 34 L588 125 C616 135 635 162 635 192 V379 C635 409 616 434 587 444 L451 481 Q466 465 466 437 V259 C466 230 449 207 421 196 Z"
              opacity="1"
            ></path>
            <path
              d="M150 244 V197 C150 166 180 145 210 156 L395 227 C417 235 430 254 430 278 V433 C430 458 414 480 390 488 L274 527 Q282 514 282 492 V342 C282 318 267 297 245 288 Z"
              opacity="1"
            ></path>
            <path
              d="M44 330 C44 301 72 281 100 292 L216 338 C235 345 246 362 246 383 V503 C246 529 223 546 199 534 L75 474 C56 465 44 447 44 426 Z"
              opacity="1"
            ></path>
          </g>
        </svg>
        <h1>
          Still in the cutroom,
          <br />
          rolling out soon.
        </h1>
      </main>
      <footer className="foot" aria-label="Contact and social links">
        <a
          href="mailto:hello@nullcuts.com"
          aria-label="Email hello@nullcuts.com"
          title="hello@nullcuts.com"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
        </a>
        <a
          href="https://x.com/usenullcuts"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="nullcuts on X"
          title="X (@usenullcuts)"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </a>
        <a
          href="https://www.youtube.com/@nullcuts"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="nullcuts on YouTube"
          title="YouTube (@nullcuts)"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4L15.9 12z" />
          </svg>
        </a>
        <a
          href="https://www.linkedin.com/company/nullcuts"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="nullcuts on LinkedIn"
          title="LinkedIn (nullcuts)"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93zM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37z" />
          </svg>
        </a>
        <a
          href="https://www.instagram.com/usenullcuts"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="nullcuts on Instagram"
          title="Instagram (@usenullcuts)"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle
              cx="17.5"
              cy="6.5"
              r="1"
              fill="currentColor"
              stroke="none"
            />
          </svg>
        </a>
        <a
          href="https://github.com/nullcuts"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="nullcuts on GitHub"
          title="GitHub (nullcuts)"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.51.47-3.16-.63-3.36-1.2-.11-.3-.6-1.22-1.02-1.46-.35-.19-.85-.66-.01-.68.79-.01 1.35.74 1.54 1.05.9 1.55 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.55-1.14-4.55-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.08.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2z" />
          </svg>
        </a>
      </footer>
    </>
  );
}
