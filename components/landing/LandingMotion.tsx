"use client";

import Script from "next/script";
import { useState } from "react";

export default function LandingMotion() {
  const [playerReady, setPlayerReady] = useState(false);
  return (
    <>
      <Script src="/motion/app.js" onReady={() => setPlayerReady(true)} />
      <Script src="/motion/showcase.js" />
      {playerReady && <Script src="/motion/filmstrip.js" />}
    </>
  );
}
