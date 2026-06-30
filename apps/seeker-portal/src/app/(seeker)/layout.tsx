import ClientLayout from "@/components/ClientLayout";

export default function SeekerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClientLayout>{children}</ClientLayout>
  );
}
