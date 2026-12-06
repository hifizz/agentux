import { useLayoutEffect, useRef } from "react";
import {
  AlignLeft,
  ArrowUp,
  AudioLines,
  Camera,
  Check,
  Flashlight,
  Hand,
  ListChecks,
  LoaderCircle,
  MessageCircleMore,
  Mic,
  Plus,
  SquarePen,
} from "lucide-react";
import { Attachment, Envelope, Payment, ReportSheet } from "./cards";
import { drafts, threads, touches, type Thread } from "./story";

const tabs = [
  { Icon: MessageCircleMore, caption: "Chat" },
  { Icon: ListChecks, caption: "Tasks" },
  { Icon: SquarePen, caption: "Make" },
];

function Signal({
  mode = "working",
  time = 0,
}: {
  mode?: "working" | "listening" | "waiting" | "rest";
  time?: number;
}) {
  const beat = Math.sin(time * 5);
  const split = mode === "listening" ? 10 * beat ** 2 : 0;
  const ribbon =
    mode === "rest"
      ? `M3 ${24 + beat * 2} C13 ${30 - beat * 3} 19 ${15 + beat * 2} 29 19 S44 ${31 + beat * 3} 53 22`
      : `M3 28 C16 ${29 + beat * 2} 34 25 34 ${16 - beat * 4} C34 ${4 - beat * 2} 22 7 23 17 C24 28 41 ${28 - beat * 2} 53 28`;
  return (
    <svg className="br-signal" viewBox="0 0 56 42" aria-hidden>
      <g fill="#dd7857">
        {[split, -split].map((x, i) => (
          <ellipse
            key={i}
            cx={28 + x}
            cy={21 + Math.sin(time * 4 + i) * split * 0.15}
            rx={12 - split * 0.33}
            ry={13 - split * 0.38}
            transform={`rotate(${beat * 12} 28 21)`}
          />
        ))}
      </g>
      <path
        className="br-ribbon"
        opacity={mode === "working" || mode === "rest" ? 1 : 0}
        d={ribbon}
        fill="none"
        strokeWidth="2.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LockScreen({ time }: { time: number }) {
  return (
    <div className="br-lock" data-open={time < 1.8}>
      <div className="br-date">Monday, October 19</div>
      <b className="br-time">9:41</b>
      <div className="br-notification" data-in={time >= 0.32}>
        <span className="br-app-icon">
          <Signal />
        </span>
        <div>
          <b>
            Daily briefing <small>now</small>
          </b>
          Morning, Maya. Five things in progress and two that need you.
        </div>
      </div>
      <span className="br-lock-key">
        <Flashlight size={24} />
      </span>
      <span className="br-lock-key br-camera">
        <Camera size={24} />
      </span>
      <i className="br-home" />
    </div>
  );
}

const digest = [
  [
    "Hiring",
    "Jen’s other offer expires at 6 p.m. All three finalists are booked today. Invites are ready.",
  ],
  [
    "Rivergate",
    "They revised the $410K renewal and asked for Net 60. The changes are summarized.",
  ],
  [
    "Chicago location",
    "Opens Nov 14. The permit needs your approval and $640.",
  ],
  [
    "Series A",
    "Alder meets Thursday at 10. The deck includes Q3; two slides need your eye.",
  ],
  [
    "Customers",
    "27 delivery orders were wrong over the weekend. 19 were from Valencia.",
  ],
];
function Digest() {
  return (
    <div className="br-bubble br-digest">
      {digest.map(([topic, detail], i) => (
        <p key={topic}>
          <span className="br-pill" data-wait={i === 2}>
            <i>{i === 2 ? <Hand /> : <LoaderCircle />}</i>
            {topic}
          </span>
          : {detail}
        </p>
      ))}
    </div>
  );
}

export function Phone({ name, time }: { name: Thread; time: number }) {
  const frame = useRef<HTMLDivElement>(null),
    list = useRef<HTMLDivElement>(null),
    view = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = frame.current,
      rows = list.current,
      area = view.current;
    if (!el || !rows || !area) return;
    const layout = () => {
      el.style.setProperty("--br-scale", String(el.clientWidth / 402));
      rows.style.transform = `translateY(-${Math.max(0, rows.offsetHeight - area.clientHeight)}px)`;
    };
    layout();
    const observer = new ResizeObserver(layout);
    for (const node of [el, rows, area]) observer.observe(node);
    return () => observer.disconnect();
  }, [name]);
  const script = threads[name],
    draft = drafts[name].find(([a, b]) => time >= a && time < b);
  const typed = draft
    ? draft[2].slice(
        0,
        Math.ceil(
          (draft[2].length * (time - draft[0])) / (draft[1] - draft[0]),
        ),
      )
    : "";
  const touch = touches[name].find(([at]) => time >= at && time < at + 0.462);
  const waiting =
    (name === "opening" && time >= 2.48 && time < 4.85) ||
    (name === "meeting" && time >= 20.4 && time < 23.05);
  const working =
    name === "opening"
      ? time < 2.48 || (time >= 5.4 && time < 7.95)
      : name === "meeting"
        ? time < 3.6 ||
          (time >= 5.45 && time < 10.5) ||
          (time >= 13.55 && time < 15.6) ||
          (time >= 17.5 && time < 20.4)
        : name === "pulse" &&
          ((time >= 1.7 && time < 5.6) || (time >= 12.75 && time < 15));
  const mode = typed
    ? "listening"
    : waiting
      ? "waiting"
      : working
        ? "working"
        : "rest";
  return (
    <div
      className="br-frame"
      ref={frame}
      role="img"
      aria-label={`Animated assistant on a phone: ${name}`}
    >
      <div className="br-device" aria-hidden>
        <div className="br-chat">
          <div className="br-view" ref={view}>
            <div className="br-thread" key={name} ref={list}>
              {script.map((r, i) => {
                if (time < r.at || time >= (r.until ?? Infinity)) return null;
                let content;
                switch (r.kind) {
                  case "reply":
                  case "user":
                    content = <div className="br-bubble">{r.text}</div>;
                    break;
                  case "label":
                    content = (
                      <div className="br-label">
                        <i>
                          {name === "brief" ? (
                            <Check />
                          ) : name === "pulse" ? (
                            <LoaderCircle />
                          ) : (
                            <Hand />
                          )}
                        </i>
                        {r.text}
                      </div>
                    );
                    break;
                  case "dots":
                    content = (
                      <div className="br-dots">
                        <i />
                        <i />
                        <i />
                      </div>
                    );
                    break;
                  case "digest":
                    content = <Digest />;
                    break;
                  case "payment":
                    content = (
                      <Payment paid={time >= 4.55} pressed={time >= 4.1} />
                    );
                    break;
                  case "email":
                    content = (
                      <Envelope sent={time >= 23.05} pressed={time >= 22.65} />
                    );
                    break;
                  case "deck":
                  case "memo":
                  case "dashboard":
                    content = <Attachment kind={r.kind} />;
                    break;
                  case "choices":
                    content = (
                      <div className="br-choices">
                        <span>Yes</span>
                        <span>No</span>
                        <span>Not now</span>
                      </div>
                    );
                }
                return (
                  <div
                    className="br-row"
                    data-kind={r.kind}
                    data-at={r.at}
                    data-quiet={r.at === 0 || time - r.at > 1.25}
                    key={i}
                    style={{ marginTop: r.gap ?? (i === 0 ? 0 : 8) }}
                  >
                    {content}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="br-composer">
            <Plus size={22} />
            <div className="br-words" data-empty={!typed}>
              {typed || "Message"}
            </div>
            {!typed && <Mic className="br-mic" size={21} />}
            <span className="br-talk">
              {typed ? <ArrowUp size={22} /> : <AudioLines size={20} />}
            </span>
          </div>
        </div>
        <div className="br-shade" />
        <div className="br-round br-menu">
          <AlignLeft size={21} />
        </div>
        <div className="br-round br-orb">
          <Signal mode={mode} time={time} />
        </div>
        <div className="br-round br-account">M</div>
        <div className="br-tabs">
          {tabs.map(({ Icon, caption }) => (
            <span key={caption}>
              <Icon size={23} />
              {caption}
            </span>
          ))}
        </div>
        {name === "brief" && <LockScreen time={time} />}
        {name === "pulse" && (
          <ReportSheet
            open={time >= 7.9 && time < 10.5}
            scrolled={time >= 8.6}
          />
        )}
        {touch && (
          <div
            key={touch[0]}
            className="br-touch"
            style={{ left: touch[1], top: touch[2] }}
          />
        )}
      </div>
    </div>
  );
}
