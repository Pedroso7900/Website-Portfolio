import { useEffect, useState } from "react";
export function Greeting({ en, reduced }) {
  const end = en ? "HELLO, I’M" : "OLÁ, EU SOU";
  const wrong = en ? "HELLP" : "OLÁ, EY";
  const [text, write] = useState(reduced ? end : "");
  useEffect(() => {
    if (reduced) return;
    const frames = [...wrong].map((_, i) => wrong.slice(0, i + 1));
    frames.push(wrong, wrong, wrong.slice(0, -1));
    for (let i = wrong.length; i <= end.length; i++)
      frames.push(end.slice(0, i));
    const timers = frames.map((s, i) =>
      setTimeout(() => write(s), 200 + i * 95),
    );
    return () => timers.forEach(clearTimeout);
  }, [en, reduced]);
  return (
    <span aria-label={end}>
      <span aria-hidden="true" className={text === end ? "" : "typing"}>
        {text}
      </span>
    </span>
  );
}
