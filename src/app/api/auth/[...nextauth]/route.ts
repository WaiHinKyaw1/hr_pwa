
import { AuthAPI } from "api/Auth";
import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      credentials: {
        username: { type: "text", placeholder: "Enter Your UserName" },
        password: { type: "password", placeholder: "Enter Your Password" },
      },
      async authorize(credentials) {
        try {
          if ((credentials?.username, credentials?.password)) {
            const response = await AuthAPI.login({
              username: credentials?.username,
              password: credentials?.password,
            });
            if (!response?.data) throw new Error("Invalid response from server");
            const user: any = {
              ...response.data.user,
              access_token: response.data.token,
            };
            // Any object returned will be saved in `user` property of the JWT
            return user;
          }
        } catch (error: any) {
          // console.log(error.response.status, error.response.data?.message);
          // Return an object that will pass error information through to the client-side.
          throw new Error(error.response.data?.message || JSON.stringify(error));
        }
      },
    }),
  ],
  callbacks: {
    session({ session, token }) {
      session.user = token.user; // This user data come from jwt's token.user
      return session;
    },
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.username = (user as any).username;
        token.name = (user as any).name;
        token.user = user;
      }
      return token;
    },
  },
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
