"use client";

import { Button, Modal } from "@heroui/react";
import { useState } from "react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { deleteBooking } from "@/lib/actions";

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

const CalendarIcon = ({ className }) => (
  <svg {...iconProps} className={className}>
    <rect x="3.5" y="5" width="17" height="15" rx="2" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </svg>
);

const CheckCircleIcon = ({ className }) => (
  <svg {...iconProps} className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12.5l3 3 5-6" />
  </svg>
);

const ClockIcon = ({ className }) => (
  <svg {...iconProps} className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

const PinIcon = ({ className }) => (
  <svg {...iconProps} className={className}>
    <path d="M12 21s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);

const TrashIcon = ({ className }) => (
  <svg {...iconProps} className={className}>
    <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 002 2h6a2 2 0 002-2l1-12M9 7V4h6v3" />
  </svg>
);

const EyeIcon = ({ className }) => (
  <svg {...iconProps} className={className}>
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const statusStyles = {
  confirmed: {
    label: "Confirmed",
    icon: CheckCircleIcon,
    className: "bg-green-50 text-green-700",
  },
  pending: {
    label: "Pending",
    icon: ClockIcon,
    className: "bg-amber-50 text-amber-600",
  },
};

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(`${String(value).slice(0, 10)}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export const BookingCard = function ({ booking }) {
  const [imgFailed, setImgFailed] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const bookingId = booking._id ?? booking.id;
  const status =
    statusStyles[booking.status?.toLowerCase()] ?? statusStyles.pending;
  const StatusIcon = status.icon;
  const totalPrice = Number(booking.totalPrice) || 0;

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteBooking(bookingId);
      setIsOpen(false);
      window.location.reload();
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <article className="flex flex-col gap-4 border border-neutral-100 bg-white p-3.5 shadow-sm sm:flex-row">
        <div className="aspect-[16/9] w-full shrink-0 overflow-hidden bg-neutral-200 sm:aspect-auto sm:h-[135px] sm:w-60">
          {booking.imageUrl && !imgFailed && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={booking.imageUrl}
              alt={booking.destinationName}
              className="h-full w-full object-cover"
              onError={() => setImgFailed(true)}
            />
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <span
            className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[11px] ${status.className}`}
          >
            <StatusIcon className="h-3 w-3" />
            {status.label}
          </span>

          <h2 className="mt-1.5 break-words text-2xl text-black">
            {booking.destinationName}
          </h2>

          <div className="mt-2 space-y-1.5 text-[11px] text-neutral-700">
            <p className="flex items-center gap-2">
              <CalendarIcon className="h-3 w-3" />
              Departure: {formatDate(booking.departureDate)}
            </p>
            <p className="flex items-center gap-2">
              <PinIcon className="h-3 w-3" />
              Booking ID: {bookingId}
            </p>
          </div>

          <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
            <p className="text-2xl text-[#1a9bc4]">
              ${totalPrice.toLocaleString("en-US")}
            </p>

            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                isDisabled={isDeleting}
                className="h-8 gap-1.5 rounded-none border border-red-400 bg-white px-4 text-[11px] text-red-500"
                onPress={() => setIsOpen(true)}
              >
                <TrashIcon className="h-3 w-3" />
                Cancel
              </Button>
              <NextLink
                href={`/destinations/${booking.destinationId}`}
                className="inline-flex h-8 items-center gap-1.5 bg-[#1a9bc4] px-5 text-[11px] text-white transition-opacity hover:opacity-90"
              >
                <EyeIcon className="h-3 w-3" />
                View
              </NextLink>
            </div>
          </div>
        </div>
      </article>

      <Modal>
        <Modal.Backdrop isOpen={isOpen} onOpenChange={setIsOpen}>
          <Modal.Container placement="center" size="sm">
            <Modal.Dialog>
              <Modal.Header>
                <Modal.Heading>Cancel Booking?</Modal.Heading>
              </Modal.Header>
              <Modal.Body>
                <p className="text-sm text-neutral-700">
                  Are you sure you want to cancel your booking for{" "}
                  <span className="font-medium text-black">
                    {booking.destinationName}
                  </span>
                  ? This action cannot be undone.
                </p>
              </Modal.Body>
              <Modal.Footer>
                <Button
                  type="button"
                  variant="ghost"
                  isDisabled={isDeleting}
                  onPress={() => setIsOpen(false)}
                >
                  Keep Booking
                </Button>
                <Button
                  type="button"
                  variant="danger"
                  isPending={isDeleting}
                  onPress={handleConfirmDelete}
                >
                  Confirm Delete
                </Button>
              </Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </>
  );
};