"use client";

// src/app/destinations/page.jsx

import { useEffect, useMemo, useState } from "react";
import NextLink from "next/link";
import { getAllDestinations } from "@/lib/actions";
import Loading from "@/app/loading";

const priceRanges = [
  { value: "all", label: "All prices", test: () => true },
  { value: "low", label: "Under $200", test: (p) => p < 200 },
  { value: "mid", label: "$200 – $1,000", test: (p) => p >= 200 && p <= 1000 },
  { value: "high", label: "Over $1,000", test: (p) => p > 1000 },
];

const sortOptions = [
  { value: "featured", label: "Sort by" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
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

const ChevronIcon = ({ className }) => (
  <svg {...iconProps} className={className}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);

const ArrowUpRight = ({ className }) => (
  <svg {...iconProps} className={className}>
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
);

const StarIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8L12 2.5z" />
  </svg>
);

/* ---------- filter select ---------- */

function FilterSelect({ label, value, onChange, options }) {
  return (
    <label className="relative block border border-neutral-300 not-first:-ml-px">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full cursor-pointer appearance-none bg-transparent px-3.5 py-3 pr-10 text-[13px] uppercase tracking-wide text-neutral-700 outline-none focus-visible:ring-2 focus-visible:ring-[#1a9bc4]"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronIcon className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
    </label>
  );
}

/* ---------- card ---------- */

function DestinationCard({ item }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="flex flex-col">
      <div className="relative aspect-[16/9] overflow-hidden bg-neutral-200">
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
      </div>

      <div className="mt-3 flex items-center gap-1.5 text-[11px] text-neutral-600">
        <PinIcon className="h-3 w-3" />
        {item.country}
      </div>

      <div className="mt-1.5 flex items-baseline justify-between gap-2">
        <h2 className="break-words text-[15px] text-black">{item.destinationName}</h2>
        <p className="whitespace-nowrap text-[15px] text-black">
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

/* ---------- page ---------- */

export default function DestinationsPage() {
  const [destinations, setDestinations] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | error | ready

  const [category, setCategory] = useState("All");
  const [price, setPrice] = useState("all");
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    const controller = new AbortController();
    getAllDestinations({ signal: controller.signal })
      .then((data) => {
        setDestinations(data);
        setStatus("ready");
      })
      .catch((err) => {
        if (err.name !== "AbortError") setStatus("error");
      });
    return () => controller.abort();
  }, []);

  // Category options come from the data itself.
  const categoryOptions = useMemo(() => {
    const unique = [
      ...new Set(destinations.map((d) => d.category).filter(Boolean)),
    ];
    return [
      { value: "All", label: "Category" },
      ...unique.map((c) => ({ value: c, label: c })),
    ];
  }, [destinations]);

  const results = useMemo(() => {
    const range = priceRanges.find((r) => r.value === price);
    const filtered = destinations.filter(
      (d) =>
        (category === "All" || d.category === category) &&
        range.test(Number(d.price)),
    );
    const sorted = [...filtered];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    return sorted;
  }, [destinations, category, price, sort]);

  const clearFilters = () => {
    setCategory("All");
    setPrice("all");
    setSort("featured");
  };

  // Show the themed loader while fetching (must stay below all hooks)
  if (status === "loading") return <Loading />;

  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-24 sm:px-6">
      <header>
        <h1 className="text-4xl font-light tracking-tight text-black sm:text-5xl">
          Explore All Destinations
        </h1>
        <p className="mt-3 text-[13px] text-neutral-600">
          Find your perfect travel experience from our curated collection
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3">
        <FilterSelect
          label="Category"
          value={category}
          onChange={setCategory}
          options={categoryOptions}
        />
        <FilterSelect
          label="Price range"
          value={price}
          onChange={setPrice}
          options={priceRanges.map((r) => ({
            value: r.value,
            label: r.value === "all" ? "Price range" : r.label,
          }))}
        />
        <FilterSelect
          label="Sort by"
          value={sort}
          onChange={setSort}
          options={sortOptions}
        />
      </div>

      {status === "error" && (
        <div className="mt-6 text-sm text-neutral-700">
          <p>
            We couldn’t load destinations. Check that the API is running on port
            5000.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-2 text-[#1a9bc4] underline underline-offset-2"
          >
            Try again
          </button>
        </div>
      )}

      {status === "ready" && (
        <>
          <p className="mt-4 text-[13px] text-neutral-600" aria-live="polite">
            Showing {results.length}{" "}
            {results.length === 1 ? "destination" : "destinations"}
          </p>

          {results.length > 0 ? (
            <section className="mt-6 grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((item) => (
                <DestinationCard key={item._id} item={item} />
              ))}
            </section>
          ) : (
            <div className="mt-16 text-center text-sm text-neutral-600">
              <p>No destinations match these filters.</p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-3 text-[#1a9bc4] underline underline-offset-2"
              >
                Clear filters
              </button>
            </div>
          )}
        </>
      )}
    </main>
  );
}