"use client";
import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api"; // Generated API may be empty until `npx convex dev` runs

export default function PredictPage() {
  // Cast `api` to any while the generated types may be empty during development.
  const predict = useMutation(((api as any).predict?.generatePrediction) as any);

  const [symbol, setSymbol] = useState<string>("");
  const [timeframe, setTimeframe] = useState<string>("1week");
  const [result, setResult] = useState<any>(null);

  const doPredict = async () => {
    if (!symbol) {
      alert("Please enter a symbol");
      return;
    }

    try {
      const r = await predict({ symbol: symbol.toUpperCase(), timeframe });
      setResult(r);
    } catch (err) {
      console.error(err);
      alert("Prediction error");
    }
  };

  return (
    <div style={{ maxWidth: 720, margin: "48px auto", color: "#fff" }}>
      <h2 style={{ color: "#00FF88" }}>Stock Predictor</h2>
      <input
        value={symbol}
        onChange={(e) => setSymbol(e.target.value)}
        placeholder="Symbol (e.g. AAPL)"
        style={{ padding: 10, borderRadius: 8, background: "#121212", color: "#fff", border: "1px solid #222", width: "100%", marginTop: 8 }}
      />
      <select
        value={timeframe}
        onChange={(e) => setTimeframe(e.target.value)}
        style={{ marginTop: 8, padding: 10, borderRadius: 8, width: "100%" }}
      >
        <option value="1day">1 Day</option>
        <option value="1week">1 Week</option>
        <option value="1month">1 Month</option>
        <option value="1year">1 Year</option>
      </select>
      <button onClick={doPredict} style={{ marginTop: 12, padding: 12, borderRadius: 8, background: "#00FF88", color: "#001" }}>
        Predict
      </button>

      {result && (
        <div style={{ marginTop: 16, background: "#081312", padding: 12, borderRadius: 8 }}>
          <div>
            <b>Symbol:</b> {result.symbol}
          </div>
          <div>
            <b>Predicted Price:</b> {Number(result.predicted_price).toFixed(2)}
          </div>
          <div>
            <b>Direction:</b> {result.direction}
          </div>
          <div>
            <b>Confidence:</b> {result.confidence}%
          </div>
          <div>
            <b>Factors:</b> {Array.isArray(result.factors) ? result.factors.join(", ") : String(result.factors)}
          </div>
        </div>
      )}
    </div>
  );
}
