"use client";
import Link from "@/components/crimson/SiteLink";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard, Pagination } from "swiper/modules";
import { posts } from "@/data/crimson-home";
import { blogUrl } from "@/data/crimson-blog";
import PostImage from "./PostImage";

export default function Insights() {
  return (
    <section className="cr-section cr-insights" aria-labelledby="cr-insights-title">
      <div className="container">
        <div className="cr-carousel-head">
          <div className="cr-head mb-0">
            <span className="cr-kicker cr-reveal">The Crimson Edit</span>
            <h2 id="cr-insights-title" className="cr-h2 cr-reveal">Latest insights</h2>
          </div>
          <Link href={blogUrl} className="cr-btn cr-btn--link cr-reveal">All articles <span aria-hidden="true">→</span></Link>
        </div>

        {/* Swipeable below 992px; all three cards fit (and swiping locks) on desktop. */}
        <div className="cr-reveal">
          <Swiper
            modules={[A11y, Keyboard, Pagination]}
            slidesPerView={1.12}
            spaceBetween={16}
            keyboard={{ enabled: true, onlyInViewport: true }}
            pagination={{ el: ".cr-insights-dots", clickable: true }}
            breakpoints={{ 576: { slidesPerView: 1.6, spaceBetween: 20 }, 768: { slidesPerView: 2.2, spaceBetween: 24 }, 992: { slidesPerView: 3, spaceBetween: 24 } }}
            className="cr-insights-swiper"
          >
            {posts.map((p) => (
              <SwiperSlide key={p.href}>
                <article className="cr-post">
                  <Link href={p.href} className="cr-post__img" tabIndex={-1} aria-hidden="true">
                    <PostImage src={p.img} sizes="(max-width: 767px) 88vw, (max-width: 991px) 46vw, 400px" />
                  </Link>
                  <time className="cr-mono">{p.date}</time>
                  <h3><Link href={p.href}>{p.title}</Link></h3>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="cr-dots cr-insights-dots" />
        </div>
      </div>
    </section>
  );
}
