import { Check, ChevronRight, Copy, Mail, Pencil, Pin, X } from "lucide-react";

const metrics = [
  ["Revenue this week", "$528K", "+9% vs last year"],
  ["Cash", "$2.1M", "14 months of runway"],
  ["Cafés", "+11%", "Same-café sales. Valencia weekends −8%."],
  ["Subscriptions", "4,200", "+38 this week. Churn 3.1%."],
  ["Wholesale", "$1.3M", "Renewing this spring. One account at risk."],
  [
    "Customers",
    "4.7 stars",
    "Top issues: wrong milk, late deliveries, skip requests.",
  ],
  ["Team", "85 people", "2 openings. Wholesale lead closes today."],
  ["Chicago location", "33 of 41", "Items on track for November 14."],
];

export function Payment({
  paid,
  pressed,
}: {
  paid: boolean;
  pressed: boolean;
}) {
  return (
    <div className="br-card br-pay">
      <div className="br-between">
        <b>$640.00</b>
        {paid ? (
          <small className="br-success">Paid</small>
        ) : (
          <small>Expires in 8 min</small>
        )}
      </div>
      <div className="br-pay-site">County health permit</div>
      <div className="br-between br-fee">
        Health permit fee <ChevronRight size={18} />
      </div>
      {!paid && (
        <div className="br-actions">
          <span className={pressed ? "br-pressed" : ""}>Approve</span>
          <span>Not now</span>
        </div>
      )}
    </div>
  );
}

export function Envelope({
  sent,
  pressed,
}: {
  sent: boolean;
  pressed: boolean;
}) {
  return (
    <div className="br-card br-letter">
      <div className="br-between">
        <b>
          <Mail size={19} /> Email
        </b>
        <small>
          <Copy size={14} /> <Pencil size={14} />
        </small>
      </div>
      <div className="br-field">To: Elena, Alder Ventures</div>
      <div className="br-field">Subject: Deck and data room</div>
      <p>Hi Elena,</p>
      <p>Here’s our deck for Thursday, with the link to the data room.</p>
      <p>Maya</p>
      <div className="br-mail-actions">
        {sent ? (
          <span className="br-success">
            <Check size={14} /> Sent
          </span>
        ) : (
          <>
            <span>Not now</span>
            <span className={pressed ? "br-pressed" : ""}>Send</span>
          </>
        )}
      </div>
    </div>
  );
}

export function Attachment({ kind }: { kind: "deck" | "memo" | "dashboard" }) {
  const deck = kind === "deck",
    memo = kind === "memo";
  return (
    <div className="br-attachment">
      <div className="br-thumbnail">
        <small>
          {deck
            ? "Series A · October 2026"
            : memo
              ? "Alder Ventures · Thursday at 10"
              : "Marlow Pulse"}
        </small>
        <strong>
          {deck
            ? "Marlow"
            : memo
              ? "Partner meeting prep"
              : "Healthy, with one leak: weekend delivery at Valencia."}
        </strong>
        {deck ? (
          <div className="br-bars">
            {[32, 39, 46, 54, 52, 67, 80, 96].map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
        ) : memo ? (
          <div className="br-lines">
            {[48, 92, 84, 88, 69].map((w) => (
              <i key={w} style={{ width: `${w}%` }} />
            ))}
          </div>
        ) : (
          <div className="br-mini-stats">
            {metrics.slice(0, 3).map(([name, value]) => (
              <div key={name}>
                <small>{name}</small>
                <b>{value}</b>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="br-attachment-foot">
        <div>
          <b>
            {deck
              ? "Series A deck"
              : memo
                ? "Partner meeting prep"
                : "Marlow Pulse"}
          </b>
          <small>
            Updated {deck ? "5:48 AM" : memo ? "5:52 AM" : "9:41 AM"}
          </small>
        </div>
        <Pin size={16} />
        <ChevronRight size={18} />
      </div>
    </div>
  );
}

export function ReportSheet({
  open,
  scrolled,
}: {
  open: boolean;
  scrolled: boolean;
}) {
  return (
    <>
      <div className="br-dimmer" data-open={open} />
      <div className="br-sheet" data-open={open}>
        <header>
          Marlow Pulse
          <span>
            <X size={17} />
          </span>
        </header>
        <div className="br-report" data-scrolled={scrolled}>
          <small>Monday, October 19 · Refreshes daily at 5:30 AM</small>
          <h4>Healthy, with one leak: weekend delivery at Valencia.</h4>
          <div className="br-metrics">
            {metrics.map(([label, value, hint]) => (
              <div key={label}>
                <small>{label}</small>
                <b>{value}</b>
                <p>{hint}</p>
              </div>
            ))}
          </div>
          <div className="br-look">
            <small>Where to look</small>
            {[
              "Valencia delivery errors",
              "Wholesale renewal terms",
              "East Bay subscription churn",
            ].map((v, i) => (
              <p key={v}>
                <span>{i + 1}</span>
                {v}
              </p>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
