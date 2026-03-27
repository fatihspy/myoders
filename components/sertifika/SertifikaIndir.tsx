"use client";

import { useState } from "react";
import { pdf } from "@react-pdf/renderer";
import SertifikaPDF from "./SertifikaPDF";

interface Props {
  ogrenciAdi: string;
  kursAdi: string;
  ogretmenAdi: string;
  tarih: string;
}

export default function SertifikaIndir({ ogrenciAdi, kursAdi, ogretmenAdi, tarih }: Props) {
  const [yukleniyor, setYukleniyor] = useState(false);

  async function indir() {
    setYukleniyor(true);
    try {
      const blob = await pdf(
        <SertifikaPDF
          ogrenciAdi={ogrenciAdi}
          kursAdi={kursAdi}
          ogretmenAdi={ogretmenAdi}
          tarih={tarih}
        />
      ).toBlob();

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `MYOders-Sertifika-${kursAdi.replace(/\s+/g, "-")}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setYukleniyor(false);
    }
  }

  return (
    <button
      onClick={indir}
      disabled={yukleniyor}
      className="px-4 py-1.5 border border-gray-300 rounded-lg text-xs text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-60 flex-shrink-0"
    >
      {yukleniyor ? "Hazırlanıyor..." : "PDF indir"}
    </button>
  );
}
