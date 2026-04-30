import VoucherForm from "../components/VoucherForm";
import VoucherTable from "../components/VoucherTable";
import { useAuthStore } from "../store/authStore";

export default function Dashboard() {
  const logout = useAuthStore((s) => s.logout);

  return (
    <div className="container">
      <button onClick={logout}>Logout</button>

      <VoucherForm />
      <VoucherTable />
    </div>
  );
}