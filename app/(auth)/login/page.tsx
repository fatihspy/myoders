"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [tab, setTab] = useState<"ogrenci" | "ogretmen">("ogrenci");
  const [ogrenciNo, setOgrenciNo] = useState("");
  const [sicilNo, setSicilNo] = useState("");
  const [sifre, setSifre] = useState("");
  const [hata, setHata] = useState("");
  const [yukleniyor, setYukleniyor] = useState(false);

  async function handleGiris(e: React.FormEvent) {
    e.preventDefault();
    setHata("");
    setYukleniyor(true);

    const result = await signIn(tab, {
      ...(tab === "ogrenci" ? { ogrenciNo } : { sicilNo }),
      sifre,
      redirect: false,
    });

    setYukleniyor(false);

    if (result?.error) {
      setHata(
        tab === "ogrenci"
          ? "Öğrenci numarası veya şifre hatalı."
          : "Sicil numarası veya şifre hatalı."
      );
    } else {
      router.push(tab === "ogrenci" ? "/dashboard" : "/ogretmen/dashboard");
      router.refresh();
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-medium text-gray-900">
            MYO<span className="text-[#1D9E75]">ders</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">Ege Meslek Yüksekokulu</p>
        </div>

        {/* Kart */}
        <div className="bg-white rounded-xl border border-gray-200 p-8">
          {/* Tab */}
          <div className="flex gap-1 mb-6 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => { setTab("ogrenci"); setHata(""); }}
              className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
                tab === "ogrenci"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Öğrenci
            </button>
            <button
              onClick={() => { setTab("ogretmen"); setHata(""); }}
              className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
                tab === "ogretmen"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Öğretmen
            </button>
          </div>

          <form onSubmit={handleGiris} className="space-y-4">
            {tab === "ogrenci" ? (
              <div>
                <label className="block text-sm text-gray-600 mb-1.5">
                  Öğrenci numarası
                </label>
                <input
                  type="text"
                  value={ogrenciNo}
                  onChange={(e) => setOgrenciNo(e.target.value)}
                  placeholder="2023104056"
                  maxLength={10}
                  required
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
                <p className="text-xs text-gray-400 mt-1">10 haneli öğrenci numaranı gir</p>
              </div>
            ) : (
              <div>
                <label className="block text-sm text-gray-600 mb-1.5">
                  Sicil numarası
                </label>
                <input
                  type="text"
                  value={sicilNo}
                  onChange={(e) => setSicilNo(e.target.value)}
                  placeholder="OG-2019-0001"
                  required
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>
            )}

            <div>
              <label className="block text-sm text-gray-600 mb-1.5">Şifre</label>
              <input
                type="password"
                value={sifre}
                onChange={(e) => setSifre(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm"
              />
            </div>

            {hata && (
              <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                {hata}
              </p>
            )}

            <button
              type="submit"
              disabled={yukleniyor}
              className="w-full py-2.5 bg-[#1D9E75] text-white rounded-lg text-sm font-medium hover:bg-[#0F6E56] transition-colors disabled:opacity-60"
            >
              {yukleniyor ? "Giriş yapılıyor..." : "Giriş yap"}
            </button>
          </form>

          {tab === "ogrenci" && (
            <>
              <div className="flex items-center gap-3 my-5">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-xs text-gray-400">ilk defa mı giriyorsun?</span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>
              <a
                href="/ilk-giris"
                className="block w-full py-2.5 text-center border border-[#1D9E75] text-[#1D9E75] rounded-lg text-sm font-medium hover:bg-[#E1F5EE] transition-colors"
              >
                Şifre oluştur →
              </a>
            </>
          )}
        </div>

        <p className="text-center text-xs text-gray-400 mt-4">
          Sorun için bölüm sekreterliğiyle iletişime geçin.
        </p>
      </div>
    </div>
  );
}
