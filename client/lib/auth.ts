import NextAuth from "next-auth";
import AzureADProvider from "next-auth/providers/azure-ad";

// TODO: Backend integration - Microsoft Entra ID token validation
// Current: Auth.js with local session
// Future: Pass JWT to backend API

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    AzureADProvider({
      clientId: process.env.AUTH_MICROSOFT_ENTRA_ID_CLIENT_ID || "placeholder-client-id",
      clientSecret: process.env.AUTH_MICROSOFT_ENTRA_ID_CLIENT_SECRET || "placeholder-client-secret",
      tenantId: process.env.AUTH_MICROSOFT_ENTRA_ID_TENANT_ID || "placeholder-tenant-id",
    }),
  ],
  pages: {
    signIn: '/',
  },
  callbacks: {
    async session({ session }) {
      // Session callback for future customization
      return session;
    },
  },
  // Configure for future backend integration
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
});
