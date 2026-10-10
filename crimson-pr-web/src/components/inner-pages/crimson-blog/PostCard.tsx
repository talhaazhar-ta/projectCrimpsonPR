import Link from "@/components/crimson/SiteLink";
import PostImage from "@/components/crimson/PostImage";
import { postHref, type BlogPost } from "@/data/crimson-blog";

const SIZES = "(max-width: 767px) 92vw, (max-width: 991px) 46vw, 400px";

/** Grid card; the image link is decorative, the title link is the accessible one. */
export default function PostCard({ post }: { post: BlogPost }) {
  return (
    <article className="cr-post cr-post--card">
      <Link href={postHref(post.slug)} className="cr-post__img" tabIndex={-1} aria-hidden="true">
        <PostImage src={post.img} sizes={SIZES} />
      </Link>
      <p className="cr-post__meta">
        <span className="cr-mono cr-post__cat">{post.category}</span>
        <time className="cr-mono" dateTime={post.date}>{post.displayDate}</time>
      </p>
      <h3><Link href={postHref(post.slug)}>{post.title}</Link></h3>
      <p className="cr-post__excerpt">{post.excerpt}</p>
    </article>
  );
}
