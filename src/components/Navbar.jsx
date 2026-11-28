"use client";

import { useState } from "react";
import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import { useSession, signOut } from "@/lib/auth-client";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "My Bookings", href: "/bookings" },
  { label: "Admin", href: "/add-destination" },
];

function UserIcon({ className = "" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  );
}

function MenuIcon({ open }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      {open ? (
        <path d="M6 6l12 12M18 6L6 18" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data, isPending } = useSession();

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const linkBase =
    "text-[13px] text-black transition-colors hover:text-[#1a9bc4]";

  const handleSignOut = async () => {
    await signOut({
      fetchOptions: {
        onSuccess: () => {
          setIsMenuOpen(false);
          router.push("/auth/signin");
          router.refresh();
        },
      },
    });
  };

  return (
    <nav
      aria-label="Main"
      className="absolute left-3 right-3 top-4 z-50 rounded-sm bg-white shadow-sm"
    >
      <div className="grid h-9 grid-cols-[1fr_auto_1fr] items-center gap-4 px-3">
        {/* Left: page links */}
        <div className="flex items-center gap-6">
          <Button
            isIconOnly
            variant="ghost"
            size="sm"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            onPress={() => setIsMenuOpen((v) => !v)}
            className="sm:hidden"
          >
            <MenuIcon open={isMenuOpen} />
          </Button>

          <ul className="hidden items-center gap-6 sm:flex">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <NextLink
                  href={href}
                  aria-current={isActive(href) ? "page" : undefined}
                  className={`${linkBase} ${
                    isActive(href)
                      ? "border-b border-[#1a9bc4] text-[#1a9bc4]"
                      : ""
                  }`}
                >
                  {label}
                </NextLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Center: brand */}
        <NextLink
          href="/"
          className="text-xl font-extrabold tracking-tight text-[#1a9bc4]"
        >
          Wanderlust
        </NextLink>

        {/* Right: auth links */}
        <ul className="flex items-center justify-end gap-5">
          {!isPending &&
            (data ? (
              <>
                <li className="hidden sm:block">
                  <NextLink
                    href="/profile"
                    className={`${linkBase} flex items-center gap-1`}
                  >
                    <UserIcon className="h-3.5 w-3.5" />
                    Profile
                  </NextLink>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className={`${linkBase} cursor-pointer`}
                  >
                    Sign Out
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <NextLink href="/auth/signin" className={linkBase}>
                    Sign In
                  </NextLink>
                </li>
                <li>
                  <NextLink href="/auth/signup" className={linkBase}>
                    Sign Up
                  </NextLink>
                </li>
              </>
            ))}
        </ul>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <ul className="flex flex-col gap-1 border-t border-black/10 px-3 py-3 sm:hidden">
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <NextLink
                href={href}
                onClick={() => setIsMenuOpen(false)}
                aria-current={isActive(href) ? "page" : undefined}
                className={`block py-2 text-base ${
                  isActive(href) ? "text-[#1a9bc4]" : "text-black"
                }`}
              >
                {label}
              </NextLink>
            </li>
          ))}

          {!isPending && data && (
            <>
              <li>
                <NextLink
                  href="/profile"
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={isActive("/profile") ? "page" : undefined}
                  className={`block py-2 text-base ${
                    isActive("/profile") ? "text-[#1a9bc4]" : "text-black"
                  }`}
                >
                  Profile
                </NextLink>
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="block w-full py-2 text-left text-base text-black hover:text-[#1a9bc4]"
                >
                  Sign Out
                </button>
              </li>
            </>
          )}
        </ul>
      )}
    </nav>
  );
}
