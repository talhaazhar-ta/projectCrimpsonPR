// Decorative, typographic visuals drawn in HTML/CSS. They stand in for photography until real
// campaign and portrait images are supplied, and are hidden from assistive tech.
// TODO(client): replace or pair with real photography (founder portraits, campaign and studio imagery).

const Lines = ({ n = 3 }: { n?: number }) => (
  <span className="cr-v-lines">{Array.from({ length: n }, (_, i) => <span key={i} />)}</span>
);

const Wave = ({ n = 18 }: { n?: number }) => (
  <span className="cr-v-wave">{Array.from({ length: n }, (_, i) => <span key={i} style={{ ["--i" as string]: i }} />)}</span>
);

// Node positions on the arc, in the 100 x 132 viewBox. Each one points at its card (see .cr-arc in crimson.css).
const arcNodes: [number, number][] = [[8.5, 22.4], [29, 44.2], [34, 66], [29, 87.8], [8.5, 109.6]];

/** Hero: the five reasons to choose the studio, set along an arc. Real content, so it is not hidden from assistive tech. */
export function BenefitArc({ items, label }: { items: { title: string; text: string }[]; label: string }) {
  return (
    <div className="cr-arc-wrap">
      <div className="cr-arc">
        <svg className="cr-arc__line" viewBox="0 0 100 132" aria-hidden="true">
          <path d="M1.1 19 A50 50 0 0 1 1.1 113" pathLength={1} />
          <circle className="cr-arc__end" cx="1.1" cy="19" r="1" />
          <circle className="cr-arc__end" cx="1.1" cy="113" r="1" />
          {arcNodes.map(([x, y], i) => <circle key={i} className="cr-arc__node" cx={x} cy={y} r="1.9" style={{ ["--i" as string]: i }} />)}
        </svg>
        <p className="cr-arc__label" id="cr-arc-label">{label}</p>
        <ul aria-labelledby="cr-arc-label">
          {items.slice(0, arcNodes.length).map((b, i) => (
            <li key={b.title} style={{ ["--i" as string]: i }}>
              <strong>{b.title}</strong>
              <span>{b.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Three drawn creator screens. The Influence section uses VideoPhones, with real videos, instead. */
export function CreatorPhones({ labels }: { labels: string[] }) {
  return (
    <div className="cr-phones cr-reveal" aria-hidden="true">
      {labels.slice(0, 3).map((l, i) => (
        <div key={l} className="cr-phones__phone" style={{ ["--i" as string]: i }}>
          <span className="cr-v-screen"><i className="fas fa-play" /></span>
          <span className="cr-phones__meta">
            <span className="cr-v-avatar" />
            <Lines n={2} />
          </span>
          <span className="cr-v-tag">{l}</span>
        </div>
      ))}
    </div>
  );
}

/** Personal brand: a profile with the assets that sit behind it. */
export function ProfileCard({ assets }: { assets: string[] }) {
  return (
    <div className="cr-profilecard cr-reveal" aria-hidden="true">
      <div className="cr-profilecard__top">
        <span className="cr-v-avatar" />
        <span className="cr-v-profile">
          <span className="cr-v-name" />
          <span className="cr-v-role" />
        </span>
        <span className="cr-v-chip">Follow</span>
      </div>
      <Lines n={3} />
      <ul>
        {assets.map((a) => <li key={a}>{a}</li>)}
      </ul>
    </div>
  );
}

/** AI and technology: a stack of headlines, one per channel. */
export function HeadlineStack({ items }: { items: { tag: string; head: string }[] }) {
  return (
    <div className="cr-stack cr-reveal" aria-hidden="true">
      {items.map((it, i) => (
        <div key={it.tag} className="cr-stack__card" style={{ ["--i" as string]: i }}>
          <span className="cr-v-tag">{it.tag}</span>
          <span className="cr-v-head">{it.head}</span>
          <Lines n={2} />
        </div>
      ))}
    </div>
  );
}

/** Podcast and content studio: a recording in progress. */
export function StudioDeck() {
  return (
    <div className="cr-deck cr-reveal" aria-hidden="true">
      <div className="cr-deck__bar">
        <span className="cr-deck__rec" /> <span className="cr-v-tag">Recording</span>
        <span className="cr-deck__time">24:18</span>
      </div>
      <div className="cr-deck__body">
        <i className="fas fa-microphone" />
        <Wave n={36} />
        <i className="fas fa-video" />
      </div>
    </div>
  );
}

/** About: what the studio sits between. */
export function Equation({ terms }: { terms: string[] }) {
  return (
    <p className="cr-equation cr-reveal">
      <span className="visually-hidden">{terms.join(", ")}</span>
      {terms.map((t, i) => (
        <span key={t} aria-hidden="true">
          {i > 0 && <i>×</i>}
          <strong>{t}</strong>
        </span>
      ))}
    </p>
  );
}
