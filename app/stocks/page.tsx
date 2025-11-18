"use client";
import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api"; // Generated API may be empty if not built; cast when needed

export default function StockUploadPage() {
  // The generated `api` can be an empty object until you run the Convex generator.
  // Cast to `any` to avoid TS errors while keeping runtime behavior intact.
  const upsertStock = useMutation(((api as any).stocks?.upsertStock) as any);

  type StockForm = {
    symbol: string;
    name: string;
    exchange: string;
    current_price: string;
    change_amount: string;
    change_percent: string;
    volume: string;
    market_cap: string;
    pe_ratio: string;
  };

  const [form, setForm] = useState<StockForm>({ symbol: "", name: "", exchange: "", current_price: "", change_amount: "", change_percent: "", volume: "", market_cap: "", pe_ratio: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [e.target.name]: e.target.value } as unknown as StockForm);

  const submitStock = async () => {
    try {
      await upsertStock({
        symbol: form.symbol.toUpperCase(),
        name: form.name,
        exchange: form.exchange || 'UNKNOWN',
        current_price: Number(form.current_price || 0),
        change_amount: Number(form.change_amount || 0),
        change_percent: Number(form.change_percent || 0),
        volume: Number(form.volume || 0),
        market_cap: Number(form.market_cap || 0),
        pe_ratio: Number(form.pe_ratio || 0),
      });
      alert('Saved');
      setForm({ symbol:'', name:'', exchange:'', current_price:'', change_amount:'', change_percent:'', volume:'', market_cap:'', pe_ratio:'' });
    } catch (err) {
      console.error(err);
      alert('Error saving stock');
    }
  };

  return (
    <div style={{ maxWidth:720, margin:'48px auto', color:'#fff' }}>
      <h2 style={{ color:'#00FF88' }}>Upload / Update Stock</h2>
      <div style={{ display:'grid', gap:8, marginTop:12 }}>
        {Object.keys(form).map((k) => (
          <input
            key={k}
            name={k}
            value={(form as any)[k]}
            onChange={handleChange}
            placeholder={k}
            style={{ padding: 10, borderRadius: 8, background: "#121212", color: "#fff", border: "1px solid #222" }}
          />
        ))}
      </div>
      <button onClick={submitStock} style={{ marginTop:12, padding:12, borderRadius:8, background:'#00FF88', color:'#001' }}>Save Stock</button>
    </div>
  );
}
