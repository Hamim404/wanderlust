"use client";

import React, { useState } from "react";
import {
  Button,
  FieldError,
  Input,
  Label,
  ListBox,
  Select,
  TextArea,
  TextField,
} from "@heroui/react";
import { setNewDestination } from "@/lib/actions";

const CATEGORIES = [
  "Beach",
  "Mountain",
  "City",
  "Adventure",
  "Cultural",
  "Luxury",
];

const fieldClass = "rounded-none border-neutral-200 focus:border-[#1a9bc4]";

const AddDestinationPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

const handleSubmit = async (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  const formData = new FormData(form);
  const newDestination = Object.fromEntries(formData.entries());

  setIsSubmitting(true);
  try {
    const data = await setNewDestination(newDestination);
    if (data?.insertedId) {
      alert("Successfully Added");
      form.reset();
    }
  } catch (err) {
    console.error(err);
  } finally {
    setIsSubmitting(false);
  }
};


  return (
    <section className="mx-auto w-full max-w-4xl px-4 pb-20 pt-10 sm:px-6">
      <div className="border-b border-neutral-200 pb-5">
        <p className="text-[11px] uppercase tracking-[0.18em] text-[#1a9bc4]">
          Admin Dashboard
        </p>
        <h1 className="mt-1 text-3xl font-light tracking-tight text-neutral-950 sm:text-4xl">
          Add New Destination
        </h1>
        <p className="mt-1.5 text-sm text-neutral-600">
          Create a travel package with pricing, duration, and departure details.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-8 border border-neutral-100 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Destination Name */}
          <div className="md:col-span-2">
            <TextField name="destinationName" isRequired>
              <Label className="text-xs font-medium tracking-wide text-neutral-800">
                Destination Name
              </Label>
              <Input placeholder="Bali Paradise" className={fieldClass} />
              <FieldError />
            </TextField>
          </div>

          {/* Country */}
          <TextField name="country" isRequired>
            <Label className="text-xs font-medium tracking-wide text-neutral-800">
              Country
            </Label>
            <Input placeholder="Indonesia" className={fieldClass} />
            <FieldError />
          </TextField>

          {/* Category */}
          <div>
            <Select
              name="category"
              isRequired
              className="w-full"
              placeholder="Select category"
            >
              <Label className="text-xs font-medium tracking-wide text-neutral-800">
                Category
              </Label>
              <Select.Trigger className={fieldClass}>
                <Select.Value />
                <Select.Indicator />
              </Select.Trigger>
              <Select.Popover>
                <ListBox>
                  {CATEGORIES.map((item) => (
                    <ListBox.Item key={item} id={item} textValue={item}>
                      {item}
                      <ListBox.ItemIndicator />
                    </ListBox.Item>
                  ))}
                </ListBox>
              </Select.Popover>
            </Select>
          </div>

          {/* Price */}
          <TextField name="price" type="number" isRequired>
            <Label className="text-xs font-medium tracking-wide text-neutral-800">
              Price (USD)
            </Label>
            <Input type="number" placeholder="1299" className={fieldClass} />
            <FieldError />
          </TextField>

          {/* Duration */}
          <TextField name="duration" isRequired>
            <Label className="text-xs font-medium tracking-wide text-neutral-800">
              Duration
            </Label>
            <Input placeholder="7 Days / 6 Nights" className={fieldClass} />
            <FieldError />
          </TextField>

          {/* Departure Date */}
          <div className="md:col-span-2">
            <TextField name="departureDate" type="date" isRequired>
              <Label className="text-xs font-medium tracking-wide text-neutral-800">
                Departure Date
              </Label>
              <Input type="date" className={fieldClass} />
              <FieldError />
            </TextField>
          </div>

          {/* Image URL */}
          <div className="md:col-span-2">
            <TextField name="imageUrl" isRequired>
              <Label className="text-xs font-medium tracking-wide text-neutral-800">
                Image URL
              </Label>
              <Input
                type="url"
                placeholder="https://example.com/bali-paradise.jpg"
                className={fieldClass}
              />
              <FieldError />
            </TextField>
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <TextField name="description" isRequired>
              <Label className="text-xs font-medium tracking-wide text-neutral-800">
                Description
              </Label>
              <TextArea
                placeholder="Describe the travel experience..."
                className={fieldClass}
              />
              <FieldError />
            </TextField>
          </div>
        </div>

        <Button
          type="submit"
          isPending={isSubmitting}
          className="h-11 w-full rounded-none bg-[#1a9bc4] text-xs uppercase tracking-wider text-white"
        >
          Add Destination
        </Button>
      </form>
    </section>
  );
};

export default AddDestinationPage;