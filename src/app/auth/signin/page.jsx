"use client";

// src/app/auth/signin/page.jsx

import { useState } from "react";
import { useRouter } from "next/navigation";
import NextLink from "next/link";
import { Button } from "@heroui/react";
import { signIn, signInWithGoogle } from "@/lib/auth-client";

const iconProps = {
  xmlns: "http://w3.org",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const MailIcon = ({ className }) => (
  <svg {...iconProps} className={className}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3.5 7l8.5 6 8.5-6" />
  </svg>
);

const LockIcon = ({ className }) => (
  <svg {...iconProps} className={className}>
    <rect x="4.5" y="10" width="15" height="10" rx="2" />
    <path d="M8 10V7.5a4 4 0 018 0V10" />
  </svg>
);

const GoogleIcon = ({ className }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <path
      fill="#EA4335"
      d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"
    />
    <path
      fill="#4285F4"
      d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"
    />
    <path
      fill="#FBBC05"
      d="M10.5 28.7a14.5 14.5 0 010-9.4l-7.9-6.1a24 24 0 000 21.6l7.9-6.1z"
    />
    <path
      fill="#34A853"
      d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"
    />
  </svg>
);

function Field({ label, icon: Icon, id, ...inputProps }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm text-black">
        {label}
      </label>
      <div className="relative mt-2">
        <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-600" />
        <input
          id={id}
          required
          className="w-full bg-neutral-100 py-2.5 pl-10 pr-3 text-sm text-black outline-none placeholder:text-neutral-500 focus-visible:ring-2 focus-visible:ring-[#17a2c2]"
          {...inputProps}
        />
      </div>
    </div>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.currentTarget);
    const { email, password } = Object.fromEntries(formData.entries());

    setLoading(true);
    const { data, error: signInError } = await signIn.email({
      email,
      password,
      callbackURL: "/",
    });
    setLoading(false);

    if (signInError) {
      setError(signInError.message || "Invalid email or password.");
      return;
    }

    if (data) {
      router.push("/");
      router.refresh();
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 pb-16 pt-28">
      <div className="mx-auto w-full max-w-[454px]">
        <header className="text-center">
          <h1 className="text-4xl font-light tracking-tight text-black">
            Welcome Back
          </h1>
          <p className="mt-2 text-[15px] text-neutral-600">
            Sign in to continue your adventure
          </p>
        </header>

        <div className="mt-8 bg-white p-[30px] shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Field
              id="email"
              name="email"
              label="Email Address"
              icon={MailIcon}
              type="email"
              autoComplete="email"
              placeholder="Enter your email"
            />
            <Field
              id="password"
              name="password"
              label="Password"
              icon={LockIcon}
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
            />

            {error && (
              <p className="text-sm text-red-600" role="alert">
                {error}
              </p>
            )}

            <Button
              type="submit"
              isDisabled={loading}
              className="h-11 w-full rounded-none bg-[#17a2c2] text-sm text-white"
            >
              {loading ? "Signing in…" : "Sign In"}
            </Button>
          </form>

          <div className="my-5 flex items-center gap-4">
            <span className="h-px flex-1 bg-neutral-200" />
            <span className="text-sm text-neutral-600">Or sign in with</span>
            <span className="h-px flex-1 bg-neutral-200" />
          </div>

          <Button
            type="button"
            variant="outline"
            className="h-11 w-full rounded-none border border-neutral-200 bg-white text-sm text-black"
            onClick={signInWithGoogle}
          >
            <GoogleIcon className="h-4 w-4" />
            Sign In With Google
          </Button>

          <p className="mt-6 text-center text-sm text-neutral-600">
            Don&apos;t have an account?{" "}
            <NextLink
              href="/auth/signup"
              className="font-semibold text-[#17a2c2] hover:underline"
            >
              Sign Up
            </NextLink>
          </p>
        </div>
      </div>
    </main>
  );
}
