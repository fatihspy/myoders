import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "./prisma";
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      id: "ogrenci",
      name: "Öğrenci",
      credentials: {
        ogrenciNo: { label: "Öğrenci No", type: "text" },
        sifre: { label: "Şifre", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.ogrenciNo || !credentials?.sifre) return null;

        const ogrenci = await prisma.ogrenci.findUnique({
          where: { ogrenciNo: credentials.ogrenciNo },
        });

        if (!ogrenci || !ogrenci.aktif) return null;

        const gecerli = await bcrypt.compare(credentials.sifre, ogrenci.sifre);
        if (!gecerli) return null;

        return {
          id: ogrenci.id,
          name: ogrenci.adSoyad,
          email: ogrenci.ogrenciNo,
          role: "OGRENCI" as const,
          program: ogrenci.program,
        };
      },
    }),
    CredentialsProvider({
      id: "ogretmen",
      name: "Öğretmen",
      credentials: {
        sicilNo: { label: "Sicil No", type: "text" },
        sifre: { label: "Şifre", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.sicilNo || !credentials?.sifre) return null;

        const ogretmen = await prisma.ogretmen.findUnique({
          where: { sicilNo: credentials.sicilNo },
        });

        if (!ogretmen) return null;

        const gecerli = await bcrypt.compare(credentials.sifre, ogretmen.sifre);
        if (!gecerli) return null;

        return {
          id: ogretmen.id,
          name: ogretmen.adSoyad,
          email: ogretmen.sicilNo,
          role: "OGRETMEN" as const,
          program: ogretmen.program ?? undefined,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role;
        token.program = (user as any).program;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.sub;
        (session.user as any).role = token.role;
        (session.user as any).program = token.program;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
};
