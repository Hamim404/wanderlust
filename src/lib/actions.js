export const getAllDestinations = async () => {
  const res = await fetch("http://localhost:5000/destinations");
  const data = await res.json();
  return data;
};

export const getDestinationById = async (id) => {
  const res = await fetch(`http://localhost:5000/destinations/${id}`);
  const data = await res.json();
  return data;
};
export const getBookById = async (userId) => {
  const res = await fetch(`http://localhost:5000/booking/${userId}`);
  const data = await res.json();
  return data;
};

export const updateDestination = async (id, updatedData) => {
  const res = await fetch(`http://localhost:5000/destinations/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedData),
  });
  const data = await res.json();
  return data;
};

export const setNewDestination = async (destinationData) => {
  const newDestination = destinationData;
  const res = await fetch("http://localhost:5000/destinations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newDestination),
  });
  const data = await res.json();
  if (data.insertedId) {
    alert("Successfully Added");
  }
  return data;
};
export const deleteDestination = async (id) => {
  const res = await fetch(`http://localhost:5000/destinations/${id}`, {
    method: "DELETE",
  });
  const data = await res.json();
  return data;
};

export const setNewBooking = async (bookData) => {
  const newBook = bookData;
  const res = await fetch("http://localhost:5000/booking", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newBook),
  });
  const data = await res.json();
  if (data.insertedId) {
    alert("Successfully Added");
  }
  return data;
};
export const deleteBooking = async (id) => {
  const res = await fetch(`http://localhost:5000/booking/${id}`, {
    method: "DELETE",
  });
  const data = await res.json();
  return data;
};
