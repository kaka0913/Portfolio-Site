/*
  https://reactbits.dev/ts/default/ の DecryptedText を、このサイトで使う
  「画面に入ったら一度だけ文字をシャッフルして表示する」機能に絞ったもの
*/

import { useEffect, useRef, useState } from "react";

const CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+";

const srOnly = {
  position: "absolute",
  width: 1,
  height: 1,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0,0,0,0)",
} as const;

const shuffle = (text: string) =>
  Array.from(text, (char) =>
    char === " " ? " " : CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)],
  ).join("");

interface DecryptedTextProps {
  text: string;
  speed?: number;
  maxIterations?: number;
}

export default function DecryptedText({ text, speed = 50, maxIterations = 10 }: DecryptedTextProps) {
  // null の間は元の文字をそのまま表示する
  const [scrambled, setScrambled] = useState<string | null>(null);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let interval: ReturnType<typeof setInterval> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        let count = 0;
        interval = setInterval(() => {
          count += 1;
          if (count < maxIterations) {
            setScrambled(shuffle(text));
            return;
          }
          clearInterval(interval);
          setScrambled(null);
        }, speed);
      },
      { threshold: 0.1 },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      clearInterval(interval);
    };
  }, [text, speed, maxIterations]);

  return (
    <span ref={ref} style={{ display: "inline-block", whiteSpace: "pre-wrap" }}>
      <span style={srOnly}>{text}</span>
      <span aria-hidden="true">{scrambled ?? text}</span>
    </span>
  );
}
