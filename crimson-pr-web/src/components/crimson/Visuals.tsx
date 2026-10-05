// Decorative, typographic visuals drawn in HTML/CSS. They stand in for photography until real
// campaign and portrait images are supplied, and are hidden from assistive tech.
// TODO(client): replace or pair with real photography (founder portraits, campaign and studio imagery).

const Lines = ({ n = 3 }: { n?: number }) => (
  <span className="cr-v-lines">{Array.from({ length: n }, (_, i) => <span key={i} />)}</span>
);

const Wave = ({ n = 18 }: { n?: number }) => (
  <span className="cr-v-wave">{Array.from({ length: n }, (_, i) => <span key={i} style={{ ["--i" as string]: i }} />)}</span>
);

/** Hero: magazine cover, headline, profile, reel, podcast and network, layered as an editorial collage. */
export function HeroCollage() {
  return (
    <div className="cr-collage" aria-hidden="true">
      <div className="cr-collage__item cr-collage__cover" style={{ ["--i" as string]: 0 }}>
        <span className="cr-v-mast">The Crimson Edit</span>
        <span className="cr-v-issue">The visibility issue</span>
        <span className="cr-v-coverline">The people shaping what comes next</span>
        <span className="cr-v-foot">PR · Media · Influence · Growth</span>
      </div>
      <div className="cr-collage__item cr-collage__clip" style={{ ["--i" as string]: 1 }}>
        <span className="cr-v-tag">Founder feature</span>
        <span className="cr-v-head">The founder turning expertise into attention</span>
        <Lines />
      </div>
      <div className="cr-collage__item cr-collage__profile" style={{ ["--i" as string]: 2 }}>
        <span className="cr-v-avatar" />
        <span className="cr-v-profile">
          <span className="cr-v-name" />
          <span className="cr-v-role" />
        </span>
        <span className="cr-v-chip">Thought leadership</span>
        <Lines n={2} />
      </div>
      <div className="cr-collage__item cr-collage__phone" style={{ ["--i" as string]: 3 }}>
        <span className="cr-v-screen"><i className="fas fa-play" /></span>
        <span className="cr-v-tag">Reel</span>
      </div>
      <div className="cr-collage__item cr-collage__pod" style={{ ["--i" as string]: 4 }}>
        <i className="fas fa-microphone" />
        <Wave />
        <span className="cr-v-tag">On air</span>
      </div>
      <div className="cr-collage__item cr-collage__net" style={{ ["--i" as string]: 5 }}>
        <i className="fas fa-globe" />
        <span><strong>3,000+</strong> media outlets</span>
      </div>
    </div>
  );
}

/** Influence: three creator screens. */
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
