"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

export default function OgretmenNavbar({ ogretmenAdi }: { ogretmenAdi: string }) {
  const pathname = usePathname();

  const linkler = [
    { href: "/ogretmen/dashboard", label: "Genel bakış" },
    { href: "/ogretmen/derslerim", label: "Kurslarım" },
    { href: "/ogretmen/yukle", label: "Ders yükle" },
    { href: "/ogretmen/ogrenciler", label: "Öğrenciler" },
  ];

  const initials = ogretmenAdi.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 flex items-center justify-between h-14">
        <div className="flex items-center gap-2">
          <Link href="/ogretmen/dashboard" className="text-lg font-medium text-gray-900">
            MYO<span className="text-[#1D9E75]">ders</span>
          </Link>
          <span className="text-xs bg-[#EEEDFE] text-[#3C3489] px-2 py-0.5 rounded-full">Öğretmen</span>
        </div>

        <div className="flex items-center gap-1">
          {linkler.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                pathname.startsWith(l.href)
                  ? "bg-[#E1F5EE] text-[#0F6E56] font-medium"
                  : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#EEEDFE] flex items-center justify-center text-xs font-medium text-[#3C3489]">
            {initials}
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
          >
            Çıkış
          </button>
        </div>
      </div>
    </nav>
  );
}
