"use client";
import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard, Pagination } from "swiper/modules";
import { blogUrl, posts } from "@/data/crimson-home";

function PostImage({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span className="cr-post__fallback" aria-hidden="true">The Crimson PR</span>;
  return <Image src={src} alt="" fill sizes="(max-width: 767px) 88vw, (max-width: 991px) 46vw, 400px" onError={() => setFailed(true)} />;
}

export default function Insights() {
  return (
    <section className="cr-section cr-insights" aria-labelledby="cr-insights-title">
      <div className="container">
        <div className="cr-carousel-head">
          <div className="cr-head mb-0">
            <span className="cr-kicker cr-reveal">PR, immigration &amp; business</span>
            <h2 id="cr-insights-title" className="cr-h2 cr-reveal">Our latest news and blogs</h2>
          </div>
          <a href={blogUrl} className="cr-btn cr-btn--link cr-reveal">All articles <span aria-hidden="true">→</span></a>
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
                  <a href={p.href} className="cr-post__img" tabIndex={-1} aria-hidden="true">
                    <PostImage src={p.img} />
                  </a>
                  <time className="cr-mono">{p.date}</time>
                  <h3><a href={p.href}>{p.title}</a></h3>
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
