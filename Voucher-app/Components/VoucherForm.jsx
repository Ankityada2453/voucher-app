import { useState, useEffect } from "react";
import { useVoucherStore } from "../store/voucherStore";
import { useNavigate, useParams } from "react-router-dom";

export default function VoucherForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { vouchers, addVoucher, updateVoucher } = useVoucherStore();

  const existing = vouchers.find((v) => v.id === Number(id));

  const [type, setType] = useState("Payment");
  const [rows, setRows] = useState([
    { account: "", narration: "On Account", amt: 0, tds: "No" }
  ]);

  // PREFILL (EDIT)
  useEffect(() => {
    if (existing) {
      setType(existing.type);
      setRows(existing.rows);
    }
  }, [existing]);

  const addRow = () => {
    setRows([...rows, { account: "", narration: "", amt: 0, tds: "No" }]);
  };

  const removeRow = (i) => {
    setRows(rows.filter((_, index) => index !== i));
  };

  const updateRow = (i, field, value) => {
    const newRows = [...rows];
    newRows[i][field] = value;
    setRows(newRows);
  };

  const total = rows.reduce((sum, r) => sum + Number(r.amt || 0), 0);

  const handleSubmit = () => {
    const data = {
      type,
      rows,
      total,
      date: new Date().toLocaleDateString(),
    };

    if (id) {
      updateVoucher(Number(id), data);
      alert("Updated Successfully");
    } else {
      addVoucher(data);
      alert("Saved Successfully");
    }

    navigate("/");
  };

  return (
    <div className="card">
      <h3>{id ? "Edit Voucher" : "Create Voucher"}</h3>

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option>Payment</option>
        <option>Received</option>
      </select>

      {rows.map((row, i) => (
        <div key={i} style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
          
          <input
            placeholder="Account"
            value={row.account}
            onChange={(e) => updateRow(i, "account", e.target.value)}
          />

          <input
            value={row.narration}
            onFocus={() =>
              row.narration === "On Account" &&
              updateRow(i, "narration", "")
            }
            onChange={(e) =>
              updateRow(i, "narration", e.target.value)
            }
          />

          <input
            type="number"
            value={row.amt}
            onChange={(e) =>
              updateRow(i, "amt", e.target.value)
            }
          />

          <select
            value={row.tds}
            onChange={(e) =>
              updateRow(i, "tds", e.target.value)
            }
          >
            <option>No</option>
            <option>Yes</option>
          </select>

          <button onClick={addRow}>+</button>
          <button onClick={() => removeRow(i)}>X</button>
        </div>
      ))}

      {/* DR / CR LOGIC */}
      {type === "Payment" ? (
        <h4>Total DR: ₹{total}</h4>
      ) : (
        <h4>Total CR: ₹{total}</h4>
      )}

      <button onClick={handleSubmit}>
        {id ? "Update" : "Save"}
      </button>
    </div>
  );
}