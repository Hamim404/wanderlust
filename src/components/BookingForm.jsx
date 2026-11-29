"use client";

// src/components/BookingForm.jsx
// Usage in the details page:  <BookingForm item={item} id={id} />

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, DateField, Label } from "@heroui/react";
import { parseDate } from "@internationalized/date";
import { useSession } from "@/lib/auth-client";
import { setNewBooking } from "@/lib/actions";

const perks = [
  "Free cancellation up to 7 days",
  "Travel insurance included",
  "24/7 customer support",
];

const iconProps = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const CheckIcon = ({ className }) => (
  <svg {...iconProps} className={className}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

const ArrowIcon = ({ className }) => (
  <svg {...iconProps} className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

// "2027-01-15" -> CalendarDate (or undefined if invalid)
function toCalendarDate(value) {
  try {
    return value ? parseDate(String(value).slice(0, 10)) : undefined;
  } catch {
    return undefined;
  }
}

const stepperClass =
  "flex h-8 w-8 items-center justify-center border border-neutral-300 text-neutral-700 hover:border-[#1a9bc4] hover:text-[#1a9bc4] disabled:opacity-40 disabled:hover:border-neutral-300 disabled:hover:text-neutral-700";

export default function BookingForm({ item, id }) {
  const router = useRouter();

  // On a page refresh the session loads AFTER the first render:
  // `session` is empty and isPending is true. Never read session.user.id directly.
  const { data: session, isPending } = useSession();
  const user = session?.user;

  const [travelers, setTravelers] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const price = Number(item.price) || 0;
  const total = price * travelers;

  const handleBook = async (e) => {
    e.preventDefault();
    setError("");

    if (isPending) return;
    if (!user?.id) {
      router.push("/login");
      return;
    }

    const formData = new FormData(e.currentTarget);
    const booking = {
      ...Object.fromEntries(formData.entries()), // destinationId, destinationName, departureDate...
      travelers: Number(travelers),
      pricePerPerson: price,
      totalPrice: total,
      imageUrl: item.imageUrl,
      status: "pending",
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
    };

    setSubmitting(true);
    try {
      const data = await setNewBooking(booking);
      if (data?.insertedId) {
        alert("Successfully Added");
        router.push("/bookings");
      } else {
        setError("Couldn’t complete your booking. Please try again.");
        setSubmitting(false);
      }
    } catch {
      setError("Couldn’t complete your booking. Please try again.");
      setSubmitting(false);
    }
  };

  const buttonLabel = isPending
    ? "Checking your account…"
    : !user
      ? "Sign in to book"
      : submitting
        ? "Booking…"
        : "Book Now";

  return (
    <aside className="bg-white p-6 shadow-md ring-1 ring-black/5 lg:sticky lg:top-24">
      <p className="text-sm text-neutral-600">Starting from</p>
      <p className="mt-2 text-4xl font-medium text-[#1a9bc4]">${item.price}</p>
      <p className="mt-2 text-sm text-neutral-700">per person</p>

      <form onSubmit={handleBook} className="mt-6">
        <input type="hidden" name="destinationId" value={id} />
        <input
          type="hidden"
          name="destinationName"
          value={item.destinationName}
        />

        <DateField
          name="departureDate"
          isRequired
          defaultValue={toCalendarDate(item.departureDate)}
          aria-label="Departure date"
        >
          <Label className="text-xs text-neutral-600">Departure date</Label>
          <DateField.Group className="mt-1.5 rounded-none bg-neutral-100 px-4 py-3 text-[15px] text-black shadow-none">
            <DateField.Input>
              {(segment) => <DateField.Segment segment={segment} />}
            </DateField.Input>
          </DateField.Group>
        </DateField>

        <div className="mt-4 flex items-center justify-between">
          <p id="travelers-label" className="text-xs text-neutral-600">
            Travelers
          </p>
          <div
            className="flex items-center gap-3"
            role="group"
            aria-labelledby="travelers-label"
          >
            <button
              type="button"
              onClick={() => setTravelers((n) => Math.max(1, n - 1))}
              disabled={travelers <= 1}
              aria-label="Remove one traveler"
              className={stepperClass}
            >
              −
            </button>
            <span
              className="w-5 text-center text-sm text-black"
              aria-live="polite"
            >
              {travelers}
            </span>
            <button
              type="button"
              onClick={() => setTravelers((n) => Math.min(10, n + 1))}
              disabled={travelers >= 10}
              aria-label="Add one traveler"
              className={stepperClass}
            >
              +
            </button>
          </div>
        </div>

        <div className="mt-5 flex items-baseline justify-between border-t border-neutral-200 pt-4">
          <span className="text-sm text-neutral-700">Total</span>
          <span className="text-xl text-black">
            ${total.toLocaleString("en-US")}
          </span>
        </div>

        {error && (
          <p className="mt-3 text-sm text-red-600" role="alert">
            {error}
          </p>
        )}

        <Button
          type="submit"
          isDisabled={isPending || submitting}
          className="mt-5 h-12 w-full gap-2 rounded-none bg-[#1a9bc4] text-sm text-white"
        >
          {buttonLabel}
          {!isPending && !submitting && <ArrowIcon className="h-4 w-4" />}
        </Button>
      </form>

      <ul className="mt-6 space-y-3">
        {perks.map((perk) => (
          <li
            key={perk}
            className="flex items-center gap-3 text-sm text-neutral-700"
          >
            <CheckIcon className="h-4 w-4 shrink-0 text-emerald-600" />
            {perk}
          </li>
        ))}
      </ul>
    </aside>
  );
}
