"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { PauseIcon, PlayIcon } from "@radix-ui/react-icons";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

// three.js は大きく WebGL が必要なため、本文の表示を待たせないようにクライアントで後から読み込む
const Hyperspeed = dynamic(() => import("@Hyperspeed"), { ssr: false });

const effectOptions = {
  distortion: "mountainDistortion",
  length: 400,
  roadWidth: 9,
  islandWidth: 2,
  lanesPerRoad: 3,
  fov: 90,
  fovSpeedUp: 150,
  speedUp: 2,
  carLightsFade: 0.4,
  totalSideLightSticks: 50,
  lightPairsPerRoadWay: 50,
  shoulderLinesWidthPercentage: 0.05,
  brokenLinesWidthPercentage: 0.1,
  brokenLinesLengthPercentage: 0.5,
  lightStickWidth: [0.12, 0.5] as [number, number],
  lightStickHeight: [1.3, 1.7] as [number, number],
  movingAwaySpeed: [60, 80] as [number, number],
  movingCloserSpeed: [-120, -160] as [number, number],
  carLightsLength: [400 * 0.05, 400 * 0.15] as [number, number],
  carLightsRadius: [0.05, 0.14] as [number, number],
  carWidthPercentage: [0.3, 0.5] as [number, number],
  carShiftX: [-0.2, 0.2] as [number, number],
  carFloorSeparation: [0.05, 1] as [number, number],
  colors: {
    roadColor: 0x080808,
    islandColor: 0x0a0a0a,
    background: 0x000000,
    shoulderLines: 0x131318,
    brokenLines: 0x131318,
    leftCars: [0xff102a, 0xeb383e, 0xff102a],
    rightCars: [0xdadafa, 0xbebae3, 0x8f97e4],
    sticks: 0xdadafa,
  },
};

// 文字の表示を先に済ませてから、重い3D背景を読み込む
function useIdle() {
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    const start = () => setIdle(true);
    // Safari は requestIdleCallback に対応していない
    if (typeof window.requestIdleCallback !== "function") {
      const timer = setTimeout(start, 200);
      return () => clearTimeout(timer);
    }
    const handle = window.requestIdleCallback(start, { timeout: 2000 });
    return () => window.cancelIdleCallback(handle);
  }, []);

  return idle;
}

export default function Hero({ name, role }: { name: string; role: string }) {
  const reduceMotion = usePrefersReducedMotion();
  const idle = useIdle();
  // null の間は OS の「視差効果を減らす」設定に従う
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  const paused = userPaused ?? reduceMotion;

  return (
    <header className="hero">
      {idle && (
        <Hyperspeed
          effectOptions={effectOptions}
          paused={paused}
          onUnavailable={() => setUnavailable(true)}
        />
      )}
      <div className="hero-text">
        <h1 className="hero-name">{name}</h1>
        <p className="hero-role">{role}</p>
      </div>
      {!unavailable && (
        <button
          type="button"
          className="hero-pause"
          aria-label={paused ? "背景のアニメーションを再生" : "背景のアニメーションを停止"}
          onClick={() => setUserPaused(!paused)}
        >
          {paused ? <PlayIcon aria-hidden="true" /> : <PauseIcon aria-hidden="true" />}
        </button>
      )}
    </header>
  );
}
