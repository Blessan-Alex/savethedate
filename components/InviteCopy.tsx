import { StaggeredText } from "@/components/StaggeredText";

function NameVineAccent() {
  return (
    <svg
      className="invite-vine shrink-0 opacity-80"
      width="28"
      height="48"
      viewBox="0 0 28 48"
      fill="none"
      aria-hidden
    >
      <path
        d="M14 46C14 32 6 28 6 18C6 10 10 6 14 4M14 46C14 30 22 26 22 14C22 6 18 2 14 2"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="8" cy="16" r="2" stroke="currentColor" strokeWidth="0.75" />
      <circle cx="20" cy="12" r="1.5" stroke="currentColor" strokeWidth="0.75" />
      <circle cx="12" cy="8" r="1.25" stroke="currentColor" strokeWidth="0.75" />
    </svg>
  );
}

type InviteCopyProps = {
  active: boolean;
};

export function InviteCopy({ active }: InviteCopyProps) {
  return (
    <div
      className={`invite-copy invite-text-glow pointer-events-none absolute inset-0 z-[3] text-white ${active ? "invite-copy--active" : ""}`}
    >
      <div className="invite-zone-top">
        <p className="invite-block invite-block-a">A union in His grace</p>
        <p className="invite-block invite-block-b1">With grateful hearts,</p>
        <p className="invite-block invite-block-b2">we begin a new chapter.</p>
      </div>

      <div className="invite-zone-bottom">
        <p className="invite-block invite-block-c invite-names-row">
          <NameVineAccent />
          <StaggeredText
            text="Anith & Blessy"
            active={active}
            baseDelaySec={5.8}
            charDelaySec={0.07}
            className="invite-names-text"
          />
        </p>
        <p className="invite-block invite-block-d">Mark your calendar</p>
        <p className="invite-block invite-block-e invite-hero">
          <span className="invite-date-short">
            <StaggeredText
              text="14.01.2027"
              active={active}
              baseDelaySec={9}
              charDelaySec={0.05}
            />
          </span>
          <span className="invite-date-long">
            <StaggeredText
              text="14 · 01 · 2027"
              active={active}
              baseDelaySec={9}
              charDelaySec={0.05}
            />
          </span>
        </p>
        <p className="invite-block invite-block-f invite-verse-panel">
          <span className="block max-w-md mx-auto">
            Though one may be overpowered, two can defend themselves. A cord of
            three strands is not quickly broken.
          </span>
          <span className="mt-1 block">Ecclesiastes 4:12 (NIV)</span>
        </p>
      </div>
    </div>
  );
}