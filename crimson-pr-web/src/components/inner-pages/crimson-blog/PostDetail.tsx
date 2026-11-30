import Link from "@/components/crimson/SiteLink";
import CrimsonShell from "@/components/crimson/CrimsonShell";
import CtaBand from "@/components/crimson/CtaBand";
import PostImage from "@/components/crimson/PostImage";
import { EXTERNAL, siteUrl } from "@/data/crimson-site";
import { blogCta, blogUrl, postHref, relatedPosts, sortedPosts, type BlogPost } from "@/data/crimson-blog";
import PostCard from "./PostCard";
import ShareLinks from "./ShareLinks";

export default function PostDetail({ post }: { post: BlogPost }) {
  const i = sortedPosts.findIndex((p) => p.slug === post.slug);
  const newer = i > 0 ? sortedPosts[i - 1] : null;
  const older = i < sortedPosts.length - 1 ? sortedPosts[i + 1] : null;
  const more = relatedPosts(post.slug, 3);
  const url = `${siteUrl}${postHref(post.slug)}`;

  return (
    <CrimsonShell>
      <article className="cr-article">
        <header className="cr-pagehero cr-article__head">
          <div className="container">
            <nav className="cr-crumbs" aria-label="Breadcrumb">
              <ol>
                <li><Link href="/">Home</Link></li>
                <li><Link href={blogUrl}>Insights</Link></li>
                <li aria-current="page">{post.category}</li>
              </ol>
            </nav>
            <div className="cr-article__titlebox">
              <p className="cr-post__meta cr-reveal">
                <span className="cr-mono cr-post__cat">{post.category}</span>
                <time className="cr-mono" dateTime={post.date}>{post.displayDate}</time>
              </p>
              <h1 className="cr-display cr-reveal">{post.title}</h1>
              {post.subtitle && <p className="cr-lead cr-reveal">{post.subtitle}</p>}
            </div>
          </div>
        </header>

        <div className="container">
          <figure className="cr-article__hero cr-reveal">
            <PostImage src={post.img} alt={post.imgAlt} sizes="(max-width: 1320px) 94vw, 1232px" priority />
          </figure>

          <div className="cr-article__layout">
            <div className="cr-article__prose cr-prose">
              {post.body.map((para, k) =>
                para.startsWith("## ") ? <h2 key={k}>{para.slice(3)}</h2> : <p key={k}>{para}</p>,
              )}

              {post.source && (
                <aside className="cr-source" aria-label="Full feature">
                  <span className="cr-mono">Original feature</span>
                  {post.source.url ? (
                    <>
                      <p>This is a summary. The complete article is published on {post.source.name}.</p>
                      <a href={post.source.url} {...EXTERNAL} className="cr-btn cr-btn--primary">
                        Read the full feature on {post.source.name} <i className="fas fa-arrow-up-right-from-square" aria-hidden="true" />
                        <span className="visually-hidden"> (opens in a new tab)</span>
                      </a>
                    </>
                  ) : (
                    <p>This story was published in full on {post.source.name}. Ask us for the link and we will send it over.</p>
                  )}
                </aside>
              )}
            </div>

            <aside className="cr-article__side" aria-label="Share this story">
              <ShareLinks url={url} title={post.title} />
            </aside>
          </div>

          <nav className="cr-postnav" aria-label="More stories">
            {older ? (
              <Link href={postHref(older.slug)} rel="prev" className="cr-postnav__prev">
                <span className="cr-mono">Older story</span>
                <strong>{older.title}</strong>
              </Link>
            ) : <span />}
            {newer ? (
              <Link href={postHref(newer.slug)} rel="next" className="cr-postnav__next">
                <span className="cr-mono">Newer story</span>
                <strong>{newer.title}</strong>
              </Link>
            ) : <span />}
          </nav>
        </div>
      </article>

      {more.length > 0 && (
        <section className="cr-section cr-more" aria-labelledby="cr-more-title">
          <div className="container">
            <div className="cr-carousel-head">
              <h2 id="cr-more-title" className="cr-h2 cr-reveal mb-0">More stories</h2>
              <Link href={blogUrl} className="cr-btn cr-btn--link cr-reveal">All stories <span aria-hidden="true">→</span></Link>
            </div>
            <div className="cr-blog-grid" data-reveal-stagger>
              {more.map((p) => (
                <div key={p.slug} className="cr-reveal"><PostCard post={p} /></div>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand kicker={blogCta.kicker} title={blogCta.title} text={blogCta.text} />
    </CrimsonShell>
  );
}
