import { Program } from "@prisma/client";

export const PROGRAM_ETIKETLERI: Record<Program, string> = {
  BILGISAYAR_TEKNOLOJILERI: "Bilgisayar Teknolojileri",
  MUHASEBE_VERGI: "Muhasebe & Vergi",
  ELEKTRIK_ELEKTRONIK: "Elektrik & Elektronik",
  TURIZM_OTELCILIK: "Turizm & Otelcilik",
};

export const PROGRAM_IKONLARI: Record<Program, string> = {
  BILGISAYAR_TEKNOLOJILERI: "💻",
  MUHASEBE_VERGI: "📒",
  ELEKTRIK_ELEKTRONIK: "⚡",
  TURIZM_OTELCILIK: "🏨",
};
