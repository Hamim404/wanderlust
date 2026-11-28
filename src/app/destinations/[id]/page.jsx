"use client";

// src/app/destinations/[id]/page.jsx

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import NextLink from "next/link";
import { Button, Modal, useOverlayState } from "@heroui/react";
import {
  getDestinationById,
  updateDestination,
  deleteDestination,
} from "@/lib/actions";
import BookingForm from "@/components/BookingForm";

const categories = [
  "Beach",
  "Mountain",
  "City",
  "Adventure",
  "Cultural",
  "Luxury",
];

const fieldClass =
  "w-full border border-neutral-300 bg-white px-3 py-2 text-sm text-black outline-none focus-visible:ring-2 focus-visible:ring-[#1a9bc4]";

const CheckIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

const ArrowIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

// "2027-01-15" -> "01/15/2027"
const perks = [
  "Free cancellation up to 7 days",
  "Travel insurance included",
  "24/7 customer support",
];

export default function DestinationDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [item, setItem] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | error | notfound | ready
  const [imgFailed, setImgFailed] = useState(false);
  const [travelers, setTravelers] = useState(1);

  // edit modal
  const editModal = useOverlayState();
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  // delete modal
  const deleteModal = useOverlayState();
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    getDestinationById(id)
      .then((data) => {
        setItem(data);
        setStatus(data ? "ready" : "notfound");
      })
      .catch(() => setStatus("error"));
  }, [id]);

  const openEdit = () => {
    setForm({
      destinationName: item.destinationName ?? "",
      country: item.country ?? "",
      category: item.category ?? "",
      price: item.price ?? "",
      duration: item.duration ?? "",
      departureDate: item.departureDate ?? "",
      imageUrl: item.imageUrl ?? "",
      description: item.description ?? "",
    });
    setSaveError("");
    editModal.open();
  };

  const setField = (name) => (e) =>
    setForm((f) => ({ ...f, [name]: e.target.value }));

  const handleSave = async () => {
    setSaving(true);
    setSaveError("");
    try {
      await updateDestination(id, form);
      setItem((prev) => ({ ...prev, ...form }));
      setImgFailed(false);
      editModal.close();
    } catch {
      setSaveError("Couldn’t save changes. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    setDeleteError("");
    try {
      await deleteDestination(id);
      deleteModal.close();
      router.push("/destinations");
    } catch {
      setDeleteError("Couldn’t delete this destination. Please try again.");
      setDeleting(false);
    }
  };

  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-24 sm:px-6">
      <NextLink
        href="/destinations"
        className="text-[13px] text-neutral-600 hover:text-[#1a9bc4]"
      >
        ← All destinations
      </NextLink>

      {status === "loading" && (
        <p className="mt-6 text-sm text-neutral-600">Loading…</p>
      )}
      {status === "error" && (
        <p className="mt-6 text-sm text-neutral-700">
          Couldn’t load this destination. Is the API running?
        </p>
      )}
      {status === "notfound" && (
        <p className="mt-6 text-sm text-neutral-700">Destination not found.</p>
      )}

      {status === "ready" && (
        <>
          <div className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_340px] lg:items-start">
            {/* Left: details */}
            <div>
              <div className="aspect-[16/9] overflow-hidden bg-neutral-200">
                {item.imageUrl && !imgFailed && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.imageUrl}
                    alt={item.destinationName}
                    className="h-full w-full object-cover"
                    onError={() => setImgFailed(true)}
                  />
                )}
              </div>

              <p className="mt-6 text-[13px] text-neutral-600">
                {item.country} · {item.category}
              </p>
              <h1 className="mt-1 text-4xl font-light tracking-tight text-black sm:text-5xl">
                {item.destinationName}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-neutral-700">
                <span>
                  <strong className="text-black">${item.price}</strong>/Person
                </span>
                {item.duration && (
                  <span>
                    {item.duration} Days/{Math.max(item.duration - 1, 0)} Nights
                  </span>
                )}
                {item.departureDate && (
                  <span>Departs {item.departureDate}</span>
                )}
              </div>

              <p className="mt-6 max-w-prose text-[15px] leading-relaxed text-neutral-700">
                {item.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  variant="secondary"
                  className="rounded-none px-8"
                  onPress={openEdit}
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  className="rounded-none px-8"
                  onPress={() => {
                    setDeleteError("");
                    deleteModal.open();
                  }}
                >
                  Delete
                </Button>
              </div>
            </div>

            {/* Right: booking card */}
            <BookingForm item={item} id={id}></BookingForm>
          </div>

          {/* Edit modal */}
          <Modal state={editModal}>
            <Modal.Backdrop isDismissable={!saving}>
              <Modal.Container size="lg" scroll="inside">
                <Modal.Dialog>
                  <Modal.CloseTrigger />
                  <Modal.Header>
                    <Modal.Heading>Edit destination</Modal.Heading>
                  </Modal.Header>

                  <Modal.Body>
                    {form && (
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <label className="block text-[13px] text-neutral-700 sm:col-span-2">
                          Destination name
                          <input
                            className={`${fieldClass} mt-1`}
                            value={form.destinationName}
                            onChange={setField("destinationName")}
                          />
                        </label>
                        <label className="block text-[13px] text-neutral-700">
                          Country
                          <input
                            className={`${fieldClass} mt-1`}
                            value={form.country}
                            onChange={setField("country")}
                          />
                        </label>
                        <label className="block text-[13px] text-neutral-700">
                          Category
                          <select
                            className={`${fieldClass} mt-1`}
                            value={form.category}
                            onChange={setField("category")}
                          >
                            {categories.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </label>
                        <label className="block text-[13px] text-neutral-700">
                          Price (USD)
                          <input
                            type="number"
                            min="0"
                            className={`${fieldClass} mt-1`}
                            value={form.price}
                            onChange={setField("price")}
                          />
                        </label>
                        <label className="block text-[13px] text-neutral-700">
                          Duration (days)
                          <input
                            type="number"
                            min="1"
                            className={`${fieldClass} mt-1`}
                            value={form.duration}
                            onChange={setField("duration")}
                          />
                        </label>
                        <label className="block text-[13px] text-neutral-700 sm:col-span-2">
                          Departure date
                          <input
                            type="date"
                            className={`${fieldClass} mt-1`}
                            value={form.departureDate}
                            onChange={setField("departureDate")}
                          />
                        </label>
                        <label className="block text-[13px] text-neutral-700 sm:col-span-2">
                          Image URL
                          <input
                            className={`${fieldClass} mt-1`}
                            value={form.imageUrl}
                            onChange={setField("imageUrl")}
                          />
                        </label>
                        <label className="block text-[13px] text-neutral-700 sm:col-span-2">
                          Description
                          <textarea
                            rows={4}
                            className={`${fieldClass} mt-1`}
                            value={form.description}
                            onChange={setField("description")}
                          />
                        </label>
                        {saveError && (
                          <p
                            className="text-sm text-red-600 sm:col-span-2"
                            role="alert"
                          >
                            {saveError}
                          </p>
                        )}
                      </div>
                    )}
                  </Modal.Body>

                  <Modal.Footer>
                    <Button
                      slot="close"
                      variant="secondary"
                      isDisabled={saving}
                    >
                      Cancel
                    </Button>
                    <Button
                      className="bg-[#1a9bc4] text-white"
                      onPress={handleSave}
                      isDisabled={saving || !form?.destinationName}
                    >
                      {saving ? "Saving…" : "Save changes"}
                    </Button>
                  </Modal.Footer>
                </Modal.Dialog>
              </Modal.Container>
            </Modal.Backdrop>
          </Modal>

          {/* Delete confirmation modal */}
          <Modal state={deleteModal}>
            <Modal.Backdrop isDismissable={!deleting}>
              <Modal.Container size="sm">
                <Modal.Dialog>
                  <Modal.CloseTrigger />
                  <Modal.Header>
                    <Modal.Heading>Delete destination?</Modal.Heading>
                  </Modal.Header>

                  <Modal.Body>
                    <p className="text-sm text-neutral-700">
                      This will permanently delete{" "}
                      <strong>{item.destinationName}</strong>. This can’t be
                      undone.
                    </p>
                    {deleteError && (
                      <p className="mt-3 text-sm text-red-600" role="alert">
                        {deleteError}
                      </p>
                    )}
                  </Modal.Body>

                  <Modal.Footer>
                    <Button
                      slot="close"
                      variant="secondary"
                      isDisabled={deleting}
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="danger"
                      onPress={handleDelete}
                      isDisabled={deleting}
                    >
                      {deleting ? "Deleting…" : "Delete"}
                    </Button>
                  </Modal.Footer>
                </Modal.Dialog>
              </Modal.Container>
            </Modal.Backdrop>
          </Modal>
        </>
      )}
    </main>
  );
}
