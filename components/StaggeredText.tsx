"use client";

type StaggeredTextProps = {
  text: string;
  active: boolean;
  baseDelaySec: number;
  charDelaySec?: number;
  className?: string;
};

export function StaggeredText({
  text,
  active,
  baseDelaySec,
  charDelaySec = 0.065,
  className,
}: StaggeredTextProps) {
  return (
    <span
      className={`invite-stagger ${active ? "invite-stagger--active" : ""} ${className ?? ""}`}
      aria-label={text}
    >
      {text.split("").map((char, index) => (
        <span
          key={`${char}-${index}`}
          className="invite-char"
          style={{
            animationDelay: `${baseDelaySec + index * charDelaySec}s`,
          }}
          aria-hidden
        >
          {char === " " ? "\u00a0" : char}
        </span>
      ))}
    </span>
  );
}