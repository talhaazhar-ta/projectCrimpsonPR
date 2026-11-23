import CrimsonShell from "@/components/crimson/CrimsonShell";
import PageHero from "@/components/crimson/PageHero";
import CtaBand from "@/components/crimson/CtaBand";
import { blogCta, blogHero, editCategories, sortedPosts } from "@/data/crimson-blog";
import BlogIndex from "./BlogIndex";

const outlets = Array.from(new Set(sortedPosts.flatMap((p) => (p.source ? [p.source.name] : []))));
const latest = sortedPosts[0].displayDate.replace(/ \d+,/, "");

const glance = [
  { value: String(sortedPosts.length), label: "Stories published" },
  { value: outlets.join(", "), label: outlets.length > 1 ? "Featured outlets" : "Featured outlet" },
  { value: latest, label: "Latest story" },
];

function HeroVisual() {
  return (
    <aside className="cr-faq-glance" aria-labelledby="cr-blog-glance-title">
      <h2 id="cr-blog-glance-title" className="cr-faq-glance__title">In this edition</h2>
      <ul>
        {glance.map((g, i) => (
          <li key={g.label} style={{ ["--i" as string]: i }}>
            <a href="#stories">
              <strong>{g.value}</strong>
              <span>{g.label}</span>
              <i className="fas fa-arrow-right" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default function CrimsonBlog() {
  return (
    <CrimsonShell>
      <PageHero crumb="Insights" kicker={blogHero.kicker} title={blogHero.title} lead={blogHero.lead} visual={<HeroVisual />} />
      <BlogIndex />

      <section className="cr-section cr-edit" aria-labelledby="cr-edit-title">
        <div className="container">
          <div className="cr-head">
            <span className="cr-kicker cr-reveal">What we cover</span>
            <h2 id="cr-edit-title" className="cr-h2 cr-reveal">Seven sections, one subject: visibility</h2>
          </div>
          <ul className="cr-edit__grid" data-reveal-stagger>
            {editCategories.map((c) => {
              const count = sortedPosts.filter((p) => p.category === c.name).length;
              return (
                <li key={c.name} className="cr-reveal">
                  <h3 className="cr-h3">{c.name}</h3>
                  <p>{c.text}</p>
                  <span className="cr-mono">{count ? `${count} ${count === 1 ? "story" : "stories"}` : "Coming soon"}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <CtaBand kicker={blogCta.kicker} title={blogCta.title} text={blogCta.text} />
    </CrimsonShell>
  );
}
