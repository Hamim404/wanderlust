// src/lib/auth-client.js
import { jwtClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  plugins: [jwtClient()],
});

// Destructure from the SAME client (don't call createAuthClient() twice)
export const { signIn, signUp, signOut, useSession } = authClient;

export const signInWithGoogle = async () => {
  const data = await authClient.signIn.social({
    provider: "google",
  });
};
