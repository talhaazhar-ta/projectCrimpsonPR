"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard, Navigation, Pagination } from "swiper/modules";
import { testimonials } from "@/data/crimson-work";

/** Real testimonials only. Renders nothing until crimson-work.ts has some. */
export default function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section className="cr-section cr-testimonials" aria-labelledby="cr-testi-title">
      <div className="container">
        <div className="cr-carousel-head">
          <div className="cr-head mb-0">
            <span className="cr-kicker cr-reveal">Testimonials</span>
            <h2 id="cr-testi-title" className="cr-h2 cr-reveal">What our clients say.</h2>
          </div>
          <div className="cr-carousel-nav cr-reveal">
            <button type="button" className="cr-round-btn cr-testi-prev" aria-label="Previous testimonial"><span aria-hidden="true">←</span></button>
            <button type="button" className="cr-round-btn cr-testi-next" aria-label="Next testimonial"><span aria-hidden="true">→</span></button>
          </div>
        </div>

        <div className="cr-reveal">
          <Swiper
            modules={[A11y, Autoplay, Keyboard, Navigation, Pagination]}
            slidesPerView={1}
            spaceBetween={16}
            rewind
            speed={600}
            autoplay={{ delay: 6000, pauseOnMouseEnter: true, disableOnInteraction: false }}
            keyboard={{ enabled: true, onlyInViewport: true }}
            navigation={{ prevEl: ".cr-testi-prev", nextEl: ".cr-testi-next" }}
            pagination={{ el: ".cr-testi-dots", clickable: true }}
            breakpoints={{ 768: { slidesPerView: 2, spaceBetween: 24 }, 1200: { slidesPerView: 3, spaceBetween: 24 } }}
            className="cr-testi-swiper"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.name}>
                <figure className="cr-quote">
                  <div className="cr-quote__top">
                    <span className="cr-quote__stars" role="img" aria-label="5 out of 5 stars">★★★★★</span>
                  </div>
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption>
                    {t.photo ? (
                      <Image src={t.photo} alt="" width={88} height={88} sizes="44px" className="cr-quote__avatar" />
                    ) : (
                      <span className="cr-quote__avatar" aria-hidden="true">{t.name.split(" ").map((n) => n[0]).join("")}</span>
                    )}
                    <span>
                      <strong>{t.name}</strong>
                      <span>{[t.position, t.company].filter(Boolean).join(", ")}</span>
                    </span>
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="cr-dots cr-testi-dots" />
        </div>
      </div>
    </section>
  );
}
