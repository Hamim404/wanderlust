"use client";

// src/app/page.jsx  (your file is page.js, same thing)
// Navbar and Footer come from your layout, so they are not included here.

import { useCallback, useEffect, useRef, useState } from "react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { getAllDestinations } from "@/lib/actions";

/* ---------- static content ---------- */

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80";
const CTA_IMAGE =
  "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2000&q=80";

const searchFields = [
  { name: "location", label: "Location", placeholder: "Address, City Or Zip" },
  { name: "date", label: "Date/Duration", placeholder: "Anytime/3 Days" },
  { name: "budget", label: "Budget", placeholder: "$0-$3000" },
  { name: "people", label: "People", placeholder: "5-10" },
];

const features = [
  {
    icon: "shield",
    title: "Safe & Secure",
    text: "Your safety is our priority with comprehensive travel insurance and 24/7 support.",
  },
  {
    icon: "map",
    title: "Expert Guides",
    text: "Local experts who bring destinations to life with authentic cultural insights.",
  },
  {
    icon: "headset",
    title: "24/7 Support",
    text: "Round-the-clock customer service to assist you wherever your journey takes you.",
  },
];

// Sample testimonials: replace with real ones
const testimonials = [
  {
    quote:
      "The Bali Trip Was Absolutely Magical! Every Detail Was Perfectly Planned. The Resorts Were Luxurious And The Cultural Experiences Were Unforgettable.",
    name: "Michael Chen",
    place: "Singapore",
    photo: "https://i.pravatar.cc/300?img=12",
  },
  {
    quote:
      "Swiss Alps Adventure Exceeded All Expectations. The Mountain Views Were Breathtaking And Our Guide Was Incredibly Knowledgeable. Highly Recommend!",
    name: "Sarah Johnson",
    place: "New York, USA",
    photo: "https://i.pravatar.cc/300?img=47",
  },
  {
    quote:
      "From Booking To Landing, Everything Was Seamless. The Team Handled Every Question Quickly And The Itinerary Was Perfect For Our Family.",
    name: "Priya Sharma",
    place: "Dhaka, Bangladesh",
    photo: "https://i.pravatar.cc/300?img=32",
  },
  {
    quote:
      "Our Guide Showed Us Places We Would Never Have Found Alone. This Was The Best Trip We Have Taken In Years.",
    name: "Lucas Meyer",
    place: "Berlin, Germany",
    photo: "https://i.pravatar.cc/300?img=15",
  },
];

/* ---------- icons ---------- */

const iconProps = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const ArrowRight = ({ className }) => (
  <svg {...iconProps} className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const ArrowLeft = ({ className }) => (
  <svg {...iconProps} className={className}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

const ArrowUpRight = ({ className }) => (
  <svg {...iconProps} className={className}>
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
);

const PinIcon = ({ className }) => (
  <svg {...iconProps} className={className}>
    <path d="M12 21s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);

const CalendarIcon = ({ className }) => (
  <svg {...iconProps} className={className}>
    <rect x="3.5" y="5" width="17" height="15" rx="2" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </svg>
);

const StarIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8L12 2.5z" />
  </svg>
);

const FeatureIcon = ({ name, className }) => {
  if (name === "shield")
    return (
      <svg {...iconProps} className={className}>
        <path d="M12 3l7.5 3v5.5c0 4.6-3.1 8.2-7.5 9.5-4.4-1.3-7.5-4.9-7.5-9.5V6L12 3z" />
        <path d="M8.5 12l2.5 2.5 4.5-5" />
      </svg>
    );
  if (name === "map")
    return (
      <svg {...iconProps} className={className}>
        <path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14" />
      </svg>
    );
  return (
    <svg {...iconProps} className={className}>
      <path d="M4 14v-2a8 8 0 0116 0v2" />
      <rect x="3" y="13" width="4" height="6" rx="1.5" />
      <rect x="17" y="13" width="4" height="6" rx="1.5" />
      <path d="M19 19c0 1.5-1.5 2.5-4 2.5h-1.5" />
    </svg>
  );
};

/* ---------- carousel hook ---------- */

function useCarousel(count) {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [atEnd, setAtEnd] = useState(false);

  const stepOf = (el) => {
    const [a, b] = el.children;
    return b ? b.offsetLeft - a.offsetLeft : (a?.offsetWidth ?? 0);
  };

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el || !el.children.length) return;
    const step = stepOf(el) || 1;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    setAtEnd(end);
    setIndex(end ? Math.max(count - 1, 0) : Math.round(el.scrollLeft / step));
  }, [count]);

  useEffect(() => {
    const frame = requestAnimationFrame(update);
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const go = useCallback((dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * stepOf(el), behavior: "smooth" });
  }, []);

  const prev = useCallback(() => go(-1), [go]);
  const next = useCallback(() => go(1), [go]);

  return {
    trackRef,
    index,
    canPrev: index > 0,
    canNext: !atEnd,
    prev,
    next,
    onScroll: update,
  };
}

const trackClass =
  "flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

/* ---------- small shared pieces ---------- */

function CircleArrows({ canPrev, canNext, onPrev, onNext }) {
  const base =
    "flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 text-neutral-500 transition-colors hover:border-[#1a9bc4] hover:text-[#1a9bc4] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-neutral-300 disabled:hover:text-neutral-500";
  return (
    <div className="flex gap-3">
      <button type="button" className={base} onClick={onPrev} disabled={!canPrev} aria-label="Previous">
        <ArrowLeft className="h-4 w-4" />
      </button>
      <button type="button" className={base} onClick={onNext} disabled={!canNext} aria-label="Next">
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}

// Background photo with a dark fallback if the image can't load
function BgImage({ src, className = "" }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
      onError={() => setFailed(true)}
    />
  );
}

/* ---------- hero ---------- */

function Hero() {
  const router = useRouter();

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    for (const [key, value] of new FormData(e.currentTarget)) {
      if (value) params.set(key, value);
    }
    const query = params.toString();
    router.push(query ? `/destinations?${query}` : "/destinations");
  };

  return (
    <section className="relative flex min-h-[600px] flex-col bg-neutral-900 text-white md:min-h-[640px]">
      <BgImage src={HERO_IMAGE} />
      <div className="absolute inset-0 bg-black/45" />

      <div className="relative mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 pb-10 pt-32 text-center">
        <h1 className="text-5xl font-light leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          Discover Your
          <br />
          Next Adventure
        </h1>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-white/90">
          Explore breathtaking destinations and create unforgettable memories with our curated
          travel experiences.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <NextLink
            href="/destinations"
            className="inline-flex h-10 items-center gap-3 bg-[#1a9bc4] px-6 text-[11px] uppercase tracking-wide text-white transition-opacity hover:opacity-90"
          >
            Explore Now
            <ArrowRight className="h-3.5 w-3.5" />
          </NextLink>
          <NextLink
            href="/destinations"
            className="inline-flex h-10 items-center border border-white/40 bg-white/20 px-6 text-[11px] uppercase tracking-wide text-white backdrop-blur-sm transition-colors hover:bg-white/30"
          >
            View Destination
          </NextLink>
        </div>
      </div>

      {/* Search bar */}
      <form
        onSubmit={handleSearch}
        className="relative grid grid-cols-2 md:grid-cols-[repeat(4,1fr)_auto]"
      >
        {searchFields.map((f) => (
          <label
            key={f.name}
            className="block cursor-text border-b border-r border-white/10 bg-white/25 px-5 py-3.5 backdrop-blur-sm"
          >
            <span className="block text-sm font-medium text-white">{f.label}</span>
            <input
              name={f.name}
              placeholder={f.placeholder}
              className="mt-0.5 w-full bg-transparent text-[11px] text-white outline-none placeholder:text-white/80"
            />
          </label>
        ))}
        <button
          type="submit"
          className="col-span-2 bg-[#1a9bc4] px-14 py-4 text-sm font-medium text-white transition-opacity hover:opacity-90 md:col-span-1"
        >
          Search
        </button>
      </form>
    </section>
  );
}

/* ---------- featured destinations ---------- */

function FeaturedCard({ item }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="flex shrink-0 basis-full snap-start flex-col sm:basis-[calc((100%-1.25rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-neutral-200">
        {item.imageUrl && !imgFailed && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.imageUrl}
            alt={`${item.destinationName}, ${item.country}`}
            className="h-full w-full object-cover"
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        )}
        {item.rating != null && (
          <div className="absolute right-2.5 top-2.5 flex items-center gap-1.5 bg-white/70 px-2.5 py-1 text-xs text-black backdrop-blur-sm">
            {item.rating}
            <StarIcon className="h-3 w-3" />
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center gap-1.5 text-[11px] text-neutral-600">
        <PinIcon className="h-3 w-3" />
        {item.country}
      </div>

      <div className="mt-1.5 flex items-baseline justify-between gap-2">
        <h3 className="break-words text-base text-black">{item.destinationName}</h3>
        <p className="whitespace-nowrap text-base text-black">
          ${item.price}
          <span className="text-[10px] text-neutral-600">/Person</span>
        </p>
      </div>

      {item.duration && (
        <div className="mt-2 flex items-center gap-1.5 text-[11px] text-neutral-600">
          <CalendarIcon className="h-3 w-3" />
          {item.duration} Days/{Math.max(item.duration - 1, 0)} Nights
        </div>
      )}

      <NextLink
        href={`/destinations/${item._id}`}
        className="mt-3 inline-flex w-fit items-center gap-2 text-[11px] uppercase text-[#1a9bc4] underline underline-offset-2 hover:opacity-80"
      >
        Book now
        <ArrowUpRight className="h-3 w-3" />
      </NextLink>
    </article>
  );
}

function FeaturedSection() {
  const [destinations, setDestinations] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | error | ready

  useEffect(() => {
    let ignore = false;
    getAllDestinations()
      .then((data) => {
        if (ignore) return;
        setDestinations(Array.isArray(data) ? data.slice(0, 6) : []);
        setStatus("ready");
      })
      .catch(() => {
        if (!ignore) setStatus("error");
      });
    return () => {
      ignore = true;
    };
  }, []);

  const { trackRef, index, canPrev, canNext, prev, next, onScroll } = useCarousel(
    destinations.length
  );
  const progress = destinations.length ? ((index + 1) / destinations.length) * 100 : 0;

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-4xl font-light tracking-tight text-black sm:text-5xl">
            Featured Destinations
          </h2>
          <p className="mt-2 text-[13px] text-neutral-600">
            Handpicked travel experiences for the adventure seekers
          </p>
        </div>
        <NextLink
          href="/destinations"
          className="inline-flex h-11 items-center gap-3 border border-[#1a9bc4] px-6 text-[11px] uppercase tracking-wide text-[#1a9bc4] transition-colors hover:bg-[#1a9bc4] hover:text-white"
        >
          All Destinations
          <ArrowRight className="h-3.5 w-3.5" />
        </NextLink>
      </div>

      {status === "loading" && (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
          {[0, 1, 2].map((i) => (
            <div key={i} className="animate-pulse motion-reduce:animate-none">
              <div className="aspect-[16/10] bg-neutral-200" />
              <div className="mt-3 h-3 w-1/4 bg-neutral-200" />
              <div className="mt-3 h-4 w-3/4 bg-neutral-200" />
            </div>
          ))}
        </div>
      )}

      {status === "error" && (
        <p className="mt-8 text-sm text-neutral-700">
          We couldn’t load destinations right now. Check that the API is running on port 5000.
        </p>
      )}

      {status === "ready" && destinations.length === 0 && (
        <p className="mt-8 text-sm text-neutral-600">No destinations yet. Check back soon.</p>
      )}

      {status === "ready" && destinations.length > 0 && (
        <>
          <div ref={trackRef} onScroll={onScroll} className={`${trackClass} mt-8`}>
            {destinations.map((item) => (
              <FeaturedCard key={item._id} item={item} />
            ))}
          </div>

          <div className="mt-8 flex items-center gap-5">
            <span className="text-lg text-black" aria-live="polite">
              {index + 1}/{destinations.length}
            </span>
            <div className="h-px flex-1 bg-neutral-300">
              <div
                className="h-px bg-[#1a9bc4] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <CircleArrows canPrev={canPrev} canNext={canNext} onPrev={prev} onNext={next} />
          </div>
        </>
      )}
    </section>
  );
}

/* ---------- why choose ---------- */

function WhyChoose() {
  return (
    <section className="bg-[#eaf9fd] py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-4xl font-light tracking-tight text-black sm:text-5xl">
            Why Choose Wanderlust
          </h2>
          <p className="mt-2 text-[13px] text-neutral-600">
            Your trusted partner for exceptional travel experiences
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="bg-white p-6">
              <FeatureIcon name={f.icon} className="h-6 w-6 text-[#1a9bc4]" />
              <h3 className="mt-4 text-xl font-light text-black">{f.title}</h3>
              <p className="mt-2 text-[11px] leading-relaxed text-neutral-600">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- testimonials ---------- */

function TestimonialCard({ t }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <figure className="flex shrink-0 basis-full snap-start border border-neutral-100 bg-white shadow-sm md:basis-[calc((100%-1.25rem)/2)]">
      <div className="flex flex-1 flex-col justify-between p-4">
        <blockquote className="text-[15px] leading-snug text-black">“{t.quote}”</blockquote>
        <figcaption className="mt-5">
          <p className="text-xs text-[#1a9bc4]">— {t.name}</p>
          <p className="ml-3.5 mt-0.5 text-[10px] text-neutral-600">{t.place}</p>
        </figcaption>
      </div>
      <div className="h-44 w-32 shrink-0 bg-neutral-200 sm:w-36">
        {!imgFailed && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={t.photo}
            alt={t.name}
            className="h-full w-full object-cover"
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        )}
      </div>
    </figure>
  );
}

function Testimonials() {
  const { trackRef, canPrev, canNext, prev, next, onScroll } = useCarousel(testimonials.length);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-4xl font-light tracking-tight text-black sm:text-5xl">
            What Travelers Say
          </h2>
          <p className="mt-2 text-[13px] text-neutral-600">
            Real experiences from our happy travelers
          </p>
        </div>
        <CircleArrows canPrev={canPrev} canNext={canNext} onPrev={prev} onNext={next} />
      </div>

      <div ref={trackRef} onScroll={onScroll} className={`${trackClass} mt-8 pb-2`}>
        {testimonials.map((t) => (
          <TestimonialCard key={t.name} t={t} />
        ))}
      </div>
    </section>
  );
}

/* ---------- call to action ---------- */

function CallToAction() {
  return (
    <section className="relative flex min-h-[260px] items-center justify-center overflow-hidden bg-neutral-900 px-4 py-16 text-center text-white">
      <BgImage src={CTA_IMAGE} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/70" />

      <div className="relative">
        <h2 className="text-4xl font-light tracking-tight sm:text-5xl">Ready To Start Your Journey?</h2>
        <p className="mt-3 text-sm text-white/90">
          Join thousands of travelers who have discovered the world with us
        </p>
        <NextLink
          href="/destinations"
          className="mt-7 inline-flex h-11 items-center gap-3 bg-white px-6 text-[11px] uppercase tracking-wide text-black transition-opacity hover:opacity-90"
        >
          Book Your Trip Today
          <ArrowRight className="h-3.5 w-3.5" />
        </NextLink>
      </div>
    </section>
  );
}

/* ---------- page ---------- */

export default function HomePage() {
  return (
    <main>
      <Hero />
      <FeaturedSection />
      <WhyChoose />
      <Testimonials />
      <CallToAction />
    </main>
  );
}