"use server";
import { headers } from "next/headers";
import { auth } from "./auth";

export const getAllDestinations = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/destinations`);
  const data = await res.json();
  return data;
};

export const getDestinationById = async (id) => {
  const { token } = await auth.api.getToken({
    headers: await headers(),
  });
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/destinations/${id}`,
    {
      headers: { authorization: `Bearer ${token}` },
    },
  );
  const data = await res.json();
  return data;
};
export const getBookById = async (userId) => {
  const { token } = await auth.api.getToken({
    headers: await headers(),
  });
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/booking/${userId}`,
    {
      headers: { authorization: `Bearer ${token}` },
    },
  );
  const data = await res.json();
  return data;
};

export const updateDestination = async (id, updatedData) => {
  const { token } = await auth.api.getToken({
    headers: await headers(),
  });
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/destinations/${id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updatedData),
    },
  );
  const data = await res.json();
  return data;
};

export const setNewDestination = async (destinationData) => {
  const { token } = await auth.api.getToken({
    headers: await headers(),
  });
  const newDestination = destinationData;
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/destinations`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(newDestination),
    },
  );
  const data = await res.json();
  return data;
};
export const deleteDestination = async (id) => {
  const { token } = await auth.api.getToken({
    headers: await headers(),
  });
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/destinations/${id}`,
    {
      method: "DELETE",
      headers: {
        authorization: `Bearer ${token}`,
      },
    },
  );
  const data = await res.json();
  return data;
};

export const setNewBooking = async (bookData) => {
  const { token } = await auth.api.getToken({
    headers: await headers(),
  });
  const newBook = bookData;
  const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/booking`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(newBook),
  });
  const data = await res.json();
  return data;
};
export const deleteBooking = async (id) => {
  const { token } = await auth.api.getToken({
    headers: await headers(),
  });
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/booking/${id}`,
    {
      method: "DELETE",
      headers: {
        authorization: `Bearer ${token}`,
      },
    },
  );
  const data = await res.json();
  return data;
};
