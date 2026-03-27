import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import OgretmenNavbar from "@/components/layout/OgretmenNavbar";

export default async function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");
  if ((session.user as any).role !== "OGRETMEN") redirect("/dashboard");

  return (
    <div className="min-h-screen bg-gray-50">
      <OgretmenNavbar ogretmenAdi={session.user?.name ?? ""} />
      <div className="flex">
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
