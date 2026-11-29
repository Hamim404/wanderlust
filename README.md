# Wanderlust

A travel booking web app where visitors can browse curated destinations, book trips, and manage their bookings. Admins can add, edit and delete destinations.

**Live demo:** https://wanderlust-eight-henna.vercel.app/

---

## Features

- **Home page** with a hero section, featured destinations carousel, "Why choose us" section, traveler testimonials and a call to action
- **Browse destinations** with category, price range and sort filters
- **Destination details** page with a booking card (departure date, number of travelers, live total price)
- **Authentication** with email and password (Better Auth)
- **My Bookings** page: view your bookings and cancel them
- **Admin tools:** add a destination, edit it in a modal, or delete it with a confirmation
- Themed **loading**, **error** and **404** pages
- Responsive layout for mobile, tablet and desktop

## Tech stack

| Area | Technology |
| --- | --- |
| Frontend | [Next.js](https://nextjs.org/) (App Router), React |
| UI | [HeroUI v3](https://www.heroui.com/), [Tailwind CSS](https://tailwindcss.com/) |
| Authentication | [Better Auth](https://www.better-auth.com/) |
| Backend API | Node.js, Express |
| Database | MongoDB (Atlas) |
| Hosting | Vercel |

## Pages

| Route | Description |
| --- | --- |
| `/` | Home page |
| `/destinations` | All destinations with filters |
| `/destinations/[id]` | Destination details, booking, edit and delete |
| `/bookings` | The signed-in user's bookings |
| `/add-destination` | Admin: add a new destination |
| `/auth/signup` | Create an account |
| `/auth/signin` | Sign in |

### Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/destinations` | List all destinations |
| GET | `/destinations/:id` | Get one destination (requires a token) |
| POST | `/destinations` | Add a destination |
| PATCH | `/destinations/:id` | Update a destination |
| DELETE | `/destinations/:id` | Delete a destination |
| GET | `/booking` | List all bookings |
| POST | `/booking` | Create a booking |
| GET | `/booking/:userId` | List a user's bookings |
| DELETE | `/booking/:bookId` | Cancel a booking |

### Data shapes

**Destination**

```json
{
  "destinationName": "Bali Paradise",
  "country": "Indonesia",
  "category": "Beach",
  "price": "1299",
  "duration": "7",
  "departureDate": "2027-01-15",
  "imageUrl": "https://...",
  "description": "..."
}
```

**Booking**

```json
{
  "userId": "...",
  "userName": "...",
  "destinationId": "...",
  "destinationName": "Bali Paradise",
  "imageUrl": "https://...",
  "departureDate": "2027-01-15",
  "travelers": 2,
  "pricePerPerson": 1299,
  "totalPrice": 2598,
  "status": "pending"
}
```

Categories used in the app: `Beach`, `Mountain`, `City`, `Adventure`, `Cultural`, `Luxury`.

## Deployment

Both the Next.js app and the Express API deploy to [Vercel](https://vercel.com/).

1. Push the code to GitHub and import each project at https://vercel.com/new.
2. Add the environment variables above in each project's settings.
3. In MongoDB Atlas, allow network access from anywhere (`0.0.0.0/0`), because Vercel's IP addresses change.
4. Update `BETTER_AUTH_URL`, `NEXT_PUBLIC_API_URL`, `JWKS_URL` and `CLIENT_URL` to the deployed URLs.

The Express app exports `app` as the default export, so Vercel runs it as a serverless function without extra configuration.

## Roadmap

- [ ] Protect create, update and delete routes with token checks (and an admin role)
- [ ] Verify that a booking belongs to the signed-in user on the server
- [ ] Google sign-in
- [ ] Search on the home page connected to the destinations filters
- [ ] Ratings and reviews for destinations
- [ ] Payment integration

## License

This project is for learning and portfolio purposes. Add a license of your choice (for example MIT) before reusing it.