import { useVoucherStore } from "../store/voucherStore";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function VoucherTable() {
  const { vouchers, deleteVoucher } = useVoucherStore();
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  // FILTER LOGIC
  const filtered = vouchers.filter((v) =>
    v.type.toLowerCase().includes(typeFilter.toLowerCase()) &&
    v.rows.some((r) =>
      r.narration.toLowerCase().includes(search.toLowerCase())
    )
  );

  const handleDelete = (id) => {
    if (confirm("Are you sure?")) {
      deleteVoucher(id);
      alert("Deleted Successfully");
    }
  };

  return (
    <div className="card">
      <h3>Voucher List</h3>

      {/* FILTER UI */}
      <input
        placeholder="Search narration..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <select onChange={(e) => setTypeFilter(e.target.value)}>
        <option value="">All</option>
        <option>Payment</option>
        <option>Received</option>
      </select>

      <table width="100%" border="1">
        <thead>
          <tr>
            <th>Date</th>
            <th>Type</th>
            <th>Total</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((v) => (
            <tr key={v.id}>
              <td>{v.date}</td>
              <td>{v.type}</td>
              <td>{v.total}</td>

              <td>
                {user.role === "admin" ? (
                  <>
                    <button onClick={() => navigate(`/edit/${v.id}`)}>
                      Edit
                    </button>

                    <button onClick={() => handleDelete(v.id)}>
                      Delete
                    </button>
                  </>
                ) : (
                  "View Only"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}