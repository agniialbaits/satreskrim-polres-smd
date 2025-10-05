import SideBar from "../../components-admin/sidebar";

export default function AdminTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <SideBar />
      <main className="">{children}</main>
    </div>
  );
}
