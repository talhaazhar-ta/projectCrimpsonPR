import CrimsonShell from "@/components/crimson/CrimsonShell";
import PageHero from "@/components/crimson/PageHero";
import CtaBand from "@/components/crimson/CtaBand";
import { blogCta, blogHero, sortedPosts } from "@/data/crimson-blog";
import BlogIndex from "./BlogIndex";

const outlets = Array.from(new Set(sortedPosts.map((p) => p.source.name)));
const latest = sortedPosts[0].displayDate.replace(/ \d+,/, "");

const glance = [
  { value: String(sortedPosts.length), label: "Client stories published" },
  { value: outlets.join(", "), label: outlets.length > 1 ? "Featured outlets" : "Featured outlet" },
  { value: latest, label: "Latest story" },
];

function HeroVisual() {
  return (
    <aside className="cr-faq-glance" aria-labelledby="cr-blog-glance-title">
      <h2 id="cr-blog-glance-title" className="cr-faq-glance__title">In the press</h2>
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
      <PageHero crumb="Blog" kicker={blogHero.kicker} title={blogHero.title} lead={blogHero.lead} visual={<HeroVisual />} />
      <BlogIndex />
      <CtaBand kicker={blogCta.kicker} title={blogCta.title} text={blogCta.text} />
    </CrimsonShell>
  );
}
