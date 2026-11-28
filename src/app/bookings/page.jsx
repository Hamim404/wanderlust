"use client";

// src/app/bookings/page.jsx

import { useEffect, useState } from "react";
import NextLink from "next/link";
import { BookingCard } from "@/components/BookingCard";
import { getBookById } from "@/lib/actions";
import { useSession } from "@/lib/auth-client";
import Loading from "@/app/loading";

function Message({ children, href, linkText }) {
  return (
    <div className="mt-16 text-center text-sm text-neutral-600">
      <p>{children}</p>
      {href && (
        <NextLink
          href={href}
          className="mt-3 inline-block text-[#1a9bc4] underline underline-offset-2"
        >
          {linkText}
        </NextLink>
      )}
    </div>
  );
}

export default function MyBookingsPage() {
  const { data: session, isPending } = useSession();
  const userId = session?.user?.id;

  const [bookings, setBookings] = useState([]);
  const [fetchStatus, setFetchStatus] = useState("loading"); // loading | ready | error

  useEffect(() => {
    if (!userId) return;

    let ignore = false; // avoids updating state after unmount / user change

    getBookById(userId)
      .then((data) => {
        if (ignore) return;
        setBookings(Array.isArray(data) ? data : []);
        setFetchStatus("ready");
      })
      .catch(() => {
        if (!ignore) setFetchStatus("error");
      });

    return () => {
      ignore = true;
    };
  }, [userId]);

  const handleCancel = (booking) => {
    // TODO: send your DELETE request here using booking._id,
    // then remove it from the list:
    // setBookings((list) => list.filter((b) => b._id !== booking._id));
  };

  // Show the themed loader while checking the session or fetching (must stay below all hooks)
  if (isPending || (userId && fetchStatus === "loading")) return <Loading />;

  // Decide what to show
  let content;
  if (!userId) {
    content = (
      <Message href="/auth/signin" linkText="Sign in">
        Please sign in to see your bookings.
      </Message>
    );
  } else if (fetchStatus === "error") {
    content = (
      <Message>Couldn’t load your bookings. Is the API running?</Message>
    );
  } else if (bookings.length === 0) {
    content = (
      <Message href="/destinations" linkText="Explore destinations">
        You don’t have any bookings yet.
      </Message>
    );
  } else {
    content = (
      <section className="mt-8 space-y-4">
        {bookings.map((booking) => (
          <BookingCard
            key={booking._id}
            booking={booking}
            onCancel={handleCancel}
          />
        ))}
      </section>
    );
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-24 sm:px-6">
      <header>
        <h1 className="text-4xl font-light tracking-tight text-black sm:text-5xl">
          My Bookings
        </h1>
        <p className="mt-3 text-[13px] text-neutral-600">
          Manage and view your upcoming travel plans
        </p>
      </header>

      {content}
    </main>
  );
}
