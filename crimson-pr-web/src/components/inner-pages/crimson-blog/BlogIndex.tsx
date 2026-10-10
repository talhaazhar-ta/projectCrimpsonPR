"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "@/components/crimson/SiteLink";
import PostImage from "@/components/crimson/PostImage";
import { blogCategories, postHref, sortedPosts, type BlogPost } from "@/data/crimson-blog";
import PostCard from "./PostCard";

const ALL = "all";

function matches(p: BlogPost, q: string) {
  if (!q) return true;
  const hay = `${p.title} ${p.excerpt} ${p.category}`.toLowerCase();
  return q.split(/\s+/).every((word) => hay.includes(word));
}

function Featured({ post }: { post: BlogPost }) {
  return (
    <article className="cr-feature">
      <Link href={postHref(post.slug)} className="cr-feature__img" tabIndex={-1} aria-hidden="true">
        <PostImage src={post.img} sizes="(max-width: 991px) 92vw, 620px" priority />
      </Link>
      <div className="cr-feature__body">
        <p className="cr-post__meta">
          <span className="cr-mono cr-post__cat">Latest story</span>
          <time className="cr-mono" dateTime={post.date}>{post.displayDate}</time>
        </p>
        <h2 className="cr-h2"><Link href={postHref(post.slug)}>{post.title}</Link></h2>
        <p className="cr-feature__excerpt">{post.excerpt}</p>
        <Link href={postHref(post.slug)} className="cr-btn cr-btn--link">
          Read the story <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

export default function BlogIndex() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL);
  const [hydrated, setHydrated] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const showCats = blogCategories.length > 1;

  // Deep links: /insights?q=... and /insights?category=... (read once, then kept in sync).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q") ?? "";
    const c = params.get("category") ?? ALL;
    // Query values only exist in the browser, so they can only be applied after mount.
    /* eslint-disable react-hooks/set-state-in-effect */
    if (q) setQuery(q.slice(0, 100));
    // Without category pills a category filter could never be cleared, so ignore it then.
    if (showCats && blogCategories.includes(c)) setCategory(c);
    setHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [showCats]);

  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (category !== ALL) params.set("category", category);
    const qs = params.toString();
    const url = `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
    window.history.replaceState(window.history.state, "", url);
  }, [query, category, hydrated]);

  const q = query.trim().toLowerCase();
  const filtering = q !== "" || category !== ALL;
  const results = useMemo(
    () => sortedPosts.filter((p) => (category === ALL || p.category === category) && matches(p, q)),
    [q, category],
  );

  // With no filter the newest story is featured and the rest fill the grid.
  const [featured, ...rest] = sortedPosts;
  const grid = filtering ? results : rest;

  const reset = () => {
    setQuery("");
    setCategory(ALL);
    inputRef.current?.focus();
  };

  return (
    <section className="cr-section cr-blogpage" id="stories" aria-label="Stories">
      <div className="container">
        <div className="cr-blog-tools">
          <div className="cr-search">
            <i className="fas fa-search" aria-hidden="true" />
            <label htmlFor="cr-blog-search" className="visually-hidden">Search stories</label>
            <input
              id="cr-blog-search"
              ref={inputRef}
              type="search"
              value={query}
              maxLength={100}
              autoComplete="off"
              placeholder="Search stories"
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Escape" && query) setQuery(""); }}
            />
            {query && (
              <button type="button" className="cr-search__clear" onClick={() => { setQuery(""); inputRef.current?.focus(); }} aria-label="Clear search">
                <i className="fas fa-times" aria-hidden="true" />
              </button>
            )}
          </div>

          {showCats && (
            <ul className="cr-blog-cats" aria-label="Filter by category">
              {[ALL, ...blogCategories].map((c) => (
                <li key={c}>
                  <button type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>
                    {c === ALL ? "All stories" : c}
                  </button>
                </li>
              ))}
            </ul>
          )}

          <p className="cr-faq-tools__count" role="status" aria-live="polite">
            {filtering ? `${results.length} of ${sortedPosts.length} stories` : `${sortedPosts.length} stories`}
          </p>
        </div>

        {/* The reveal wrappers stay mounted; cards that appear later (after a search is cleared)
            would never be seen by the scroll-reveal observer, so they fade in with CSS instead. */}
        <div className="cr-reveal">{!filtering && <Featured post={featured} />}</div>

        <div className="cr-reveal">
          {grid.length > 0 ? (
            <div className="cr-blog-grid cr-blog-grid--live">
              {grid.map((p) => (
                <div key={p.slug}>
                  <PostCard post={p} />
                </div>
              ))}
            </div>
          ) : (
            <div className="cr-faq-empty">
              <p>No stories match “{query.trim()}”. Try a different word, or see every story.</p>
              <button type="button" className="cr-btn cr-btn--outline" onClick={reset}>Show all stories</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
