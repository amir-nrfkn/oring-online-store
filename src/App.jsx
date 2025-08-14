import React, { useMemo, useState, useEffect, useRef } from "react";

const SAMPLE_ORINGS = [{"Dash Number":1,"C.S. Inch":0.04,"I.D. Inch":0.029,"O.D. Inch":0.109,"C.S. MM":1.02,"I.D. MM":0.74,"O.D. MM":2.78,"Material":"","Color":""},{"Dash Number":2,"C.S. Inch":0.05,"I.D. Inch":0.042,"O.D. Inch":0.142,"C.S. MM":1.27,"I.D. MM":1.07,"O.D. MM":3.61,"Material":"","Color":""},{"Dash Number":3,"C.S. Inch":0.06,"I.D. Inch":0.056,"O.D. Inch":0.176,"C.S. MM":1.52,"I.D. MM":1.42,"O.D. MM":4.46,"Material":"","Color":""},{"Dash Number":4,"C.S. Inch":0.07,"I.D. Inch":0.07,"O.D. Inch":0.21,"C.S. MM":1.78,"I.D. MM":1.78,"O.D. MM":5.34,"Material":"","Color":""},{"Dash Number":5,"C.S. Inch":0.07,"I.D. Inch":0.101,"O.D. Inch":0.241,"C.S. MM":1.78,"I.D. MM":2.57,"O.D. MM":6.13,"Material":"","Color":""},{"Dash Number":6,"C.S. Inch":0.07,"I.D. Inch":0.132,"O.D. Inch":0.272,"C.S. MM":1.78,"I.D. MM":3.35,"O.D. MM":6.91,"Material":"","Color":""},{"Dash Number":7,"C.S. Inch":0.07,"I.D. Inch":0.164,"O.D. Inch":0.304,"C.S. MM":1.78,"I.D. MM":4.17,"O.D. MM":7.72,"Material":"","Color":""},{"Dash Number":8,"C.S. Inch":0.07,"I.D. Inch":0.195,"O.D. Inch":0.335,"C.S. MM":1.78,"I.D. MM":4.95,"O.D. MM":8.51,"Material":"","Color":""},{"Dash Number":9,"C.S. Inch":0.07,"I.D. Inch":0.226,"O.D. Inch":0.366,"C.S. MM":1.78,"I.D. MM":5.74,"O.D. MM":9.3,"Material":"","Color":""},{"Dash Number":10,"C.S. Inch":0.07,"I.D. Inch":0.256,"O.D. Inch":0.396,"C.S. MM":1.78,"I.D. MM":6.5,"O.D. MM":10.06,"Material":"","Color":""},{"Dash Number":11,"C.S. Inch":0.07,"I.D. Inch":0.287,"O.D. Inch":0.427,"C.S. MM":1.78,"I.D. MM":7.29,"O.D. MM":10.85,"Material":"","Color":""},{"Dash Number":12,"C.S. Inch":0.07,"I.D. Inch":0.318,"O.D. Inch":0.458,"C.S. MM":1.78,"I.D. MM":8.08,"O.D. MM":11.63,"Material":"","Color":""},{"Dash Number":13,"C.S. Inch":0.07,"I.D. Inch":0.349,"O.D. Inch":0.489,"C.S. MM":1.78,"I.D. MM":8.86,"O.D. MM":12.42,"Material":"","Color":""},{"Dash Number":14,"C.S. Inch":0.07,"I.D. Inch":0.38,"O.D. Inch":0.52,"C.S. MM":1.78,"I.D. MM":9.65,"O.D. MM":13.21,"Material":"","Color":""},{"Dash Number":15,"C.S. Inch":0.07,"I.D. Inch":0.41,"O.D. Inch":0.55,"C.S. MM":1.78,"I.D. MM":10.41,"O.D. MM":13.97,"Material":"","Color":""},{"Dash Number":16,"C.S. Inch":0.07,"I.D. Inch":0.443,"O.D. Inch":0.583,"C.S. MM":1.78,"I.D. MM":11.26,"O.D. MM":14.81,"Material":"","Color":""},{"Dash Number":17,"C.S. Inch":0.07,"I.D. Inch":0.474,"O.D. Inch":0.614,"C.S. MM":1.78,"I.D. MM":12.04,"O.D. MM":15.6,"Material":"","Color":""},{"Dash Number":18,"C.S. Inch":0.07,"I.D. Inch":0.505,"O.D. Inch":0.645,"C.S. MM":1.78,"I.D. MM":12.83,"O.D. MM":16.39,"Material":"","Color":""},{"Dash Number":19,"C.S. Inch":0.07,"I.D. Inch":0.536,"O.D. Inch":0.676,"C.S. MM":1.78,"I.D. MM":13.62,"O.D. MM":17.17,"Material":"","Color":""},{"Dash Number":20,"C.S. Inch":0.07,"I.D. Inch":0.567,"O.D. Inch":0.707,"C.S. MM":1.78,"I.D. MM":14.4,"O.D. MM":17.96,"Material":"","Color":""},{"Dash Number":21,"C.S. Inch":0.07,"I.D. Inch":0.598,"O.D. Inch":0.738,"C.S. MM":1.78,"I.D. MM":15.19,"O.D. MM":18.75,"Material":"","Color":""},{"Dash Number":22,"C.S. Inch":0.07,"I.D. Inch":0.629,"O.D. Inch":0.769,"C.S. MM":1.78,"I.D. MM":15.98,"O.D. MM":19.53,"Material":"","Color":""},{"Dash Number":23,"C.S. Inch":0.07,"I.D. Inch":0.661,"O.D. Inch":0.801,"C.S. MM":1.78,"I.D. MM":16.79,"O.D. MM":20.34,"Material":"","Color":""},{"Dash Number":24,"C.S. Inch":0.07,"I.D. Inch":0.692,"O.D. Inch":0.832,"C.S. MM":1.78,"I.D. MM":17.57,"O.D. MM":21.13,"Material":"","Color":""},{"Dash Number":25,"C.S. Inch":0.07,"I.D. Inch":0.714,"O.D. Inch":0.854,"C.S. MM":1.78,"I.D. MM":18.14,"O.D. MM":21.69,"Material":"","Color":""},{"Dash Number":26,"C.S. Inch":0.07,"I.D. Inch":0.745,"O.D. Inch":0.885,"C.S. MM":1.78,"I.D. MM":18.92,"O.D. MM":22.48,"Material":"","Color":""},{"Dash Number":27,"C.S. Inch":0.07,"I.D. Inch":0.776,"O.D. Inch":0.916,"C.S. MM":1.78,"I.D. MM":19.71,"O.D. MM":23.26,"Material":"","Color":""},{"Dash Number":28,"C.S. Inch":0.07,"I.D. Inch":0.807,"O.D. Inch":0.947,"C.S. MM":1.78,"I.D. MM":20.5,"O.D. MM":24.05,"Material":"","Color":""},{"Dash Number":29,"C.S. Inch":0.07,"I.D. Inch":0.838,"O.D. Inch":0.978,"C.S. MM":1.78,"I.D. MM":21.29,"O.D. MM":24.84,"Material":"","Color":""},{"Dash Number":30,"C.S. Inch":0.07,"I.D. Inch":0.869,"O.D. Inch":1.009,"C.S. MM":1.78,"I.D. MM":22.07,"O.D. MM":25.62,"Material":"","Color":""}];

function parseCSV(text) {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length === 0) return [];
  const headers = lines[0].split(",").map(h => h.trim());
  return lines.slice(1).map(line => {
    const cols = line.split(",");
    const obj = {};
    headers.forEach((h, i) => {
      const raw = (cols[i] ?? "").trim();
      const num = raw === "" ? "" : Number(raw);
      obj[h] = raw === "" ? "" : (Number.isFinite(num) ? num : raw);
    });
    return obj;
  });
}

function runTests() {
  const t1 = `A,B\n1,2\n3,4`;
  const r1 = parseCSV(t1);
  if (!(r1.length === 2 && r1[0].A === 1 && r1[0].B === 2 && r1[1].A === 3 && r1[1].B === 4)) throw new Error("parseCSV_basic_failed");
  const t2 = `A,B\n,2\n3,`;
  const r2 = parseCSV(t2);
  if (!(r2[0].A === "" && r2[0].B === 2 && r2[1].A === 3 && r2[1].B === "")) throw new Error("parseCSV_blanks_failed");
  const t3 = `A,B\r\n1,2\r\n3,4\r\n`;
  const r3 = parseCSV(t3);
  if (r3.length !== 2) throw new Error("parseCSV_crlf_failed");
  if (parseMoney("$3.25") !== 3.25) throw new Error("parseMoney_failed");
  if (parseQty("1,500") !== 1500) throw new Error("parseQty_failed");
}

try { runTests(); } catch (e) { console.error(e); }

function parseMoney(x) {
  if (x === "" || x == null) return 1;
  if (typeof x === "number" && Number.isFinite(x)) return x;
  const s = String(x).replace(/[^0-9.\-]/g, "");
  const n = Number(s);
  return Number.isFinite(n) ? n : 1;
}

function parseQty(x) {
  if (x === "" || x == null) return 1000;
  if (typeof x === "number" && Number.isFinite(x)) return x;
  const s = String(x).replace(/[^0-9\-]/g, "");
  const n = Number(s);
  return Number.isFinite(n) ? n : 1000;
}

function normalizeRows(rows) {
  return rows.map(r => ({
    ...r,
    "Price": parseMoney(r["Price"]),
    "Qty Available": parseQty(r["Qty Available"]),
  }));
}

export default function ORingStore() {
  const [rows, setRows] = useState(normalizeRows(SAMPLE_ORINGS));
  const [filters, setFilters] = useState({
    dashMin: "", dashMax: "",
    csInMin: "", csInMax: "",
    idInMin: "", idInMax: "",
    odInMin: "", odInMax: "",
    csMmMin: "", csMmMax: "",
    idMmMin: "", idMmMax: "",
    odMmMin: "", odMmMax: "",
    material: "",
    color: "",
  });
  const [qty, setQty] = useState({});
  const [cart, setCart] = useState({});
  const [view, setView] = useState("catalog");
  const fileRef = useRef(null);
  useEffect(() => {
    const saved = localStorage.getItem("oring_cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);
  useEffect(() => {
    localStorage.setItem("oring_cart", JSON.stringify(cart));
  }, [cart]);
  const totalQty = useMemo(() => Object.values(cart).reduce((a,b)=>a + Number(b||0), 0), [cart]);
  const filtered = useMemo(() => rows.filter(r => {
    const get = (key) => {
      const v = r[key];
      return v === "" ? undefined : Number(v);
    };
    const dn = get("Dash Number");
    const csIn = get("C.S. Inch");
    const idIn = get("I.D. Inch");
    const odIn = get("O.D. Inch");
    const csMm = get("C.S. MM");
    const idMm = get("I.D. MM");
    const odMm = get("O.D. MM");
    const mat = (r["Material"] || "").toLowerCase();
    const col = (r["Color"] || "").toLowerCase();
    const f = filters;
    const cond = [
      f.dashMin === "" || (dn !== undefined && dn >= Number(f.dashMin)),
      f.dashMax === "" || (dn !== undefined && dn <= Number(f.dashMax)),
      f.csInMin === "" || (csIn !== undefined && csIn >= Number(f.csInMin)),
      f.csInMax === "" || (csIn !== undefined && csIn <= Number(f.csInMax)),
      f.idInMin === "" || (idIn !== undefined && idIn >= Number(f.idInMin)),
      f.idInMax === "" || (idIn !== undefined && idIn <= Number(f.idInMax)),
      f.odInMin === "" || (odIn !== undefined && odIn >= Number(f.odInMin)),
      f.odInMax === "" || (odIn !== undefined && odIn <= Number(f.odInMax)),
      f.csMmMin === "" || (csMm !== undefined && csMm >= Number(f.csMmMin)),
      f.csMmMax === "" || (csMm !== undefined && csMm <= Number(f.csMmMax)),
      f.idMmMin === "" || (idMm !== undefined && idMm >= Number(f.idMmMin)),
      f.idMmMax === "" || (idMm !== undefined && idMm <= Number(f.idMmMax)),
      f.odMmMin === "" || (odMm !== undefined && odMm >= Number(f.odMmMin)),
      f.odMmMax === "" || (odMm !== undefined && odMm <= Number(f.odMmMax)),
      f.material.trim() === "" || mat.includes(f.material.trim().toLowerCase()),
      f.color.trim() === "" || col.includes(f.color.trim().toLowerCase()),
    ];
    return cond.every(Boolean);
  }), [rows, filters]);
  const setF = (key) => (e) => setFilters(prev => ({ ...prev, [key]: e.target.value }));
  const addToCart = (row) => {
    const key = String(row["Dash Number"]);
    const n = Math.max(1, Number(qty[key] || 1));
    setCart(prev => ({ ...prev, [key]: (Number(prev[key]||0) + n) }));
    setQty(prev => ({ ...prev, [key]: "" }));
  };
  const clearFilters = () => setFilters({
    dashMin: "", dashMax: "",
    csInMin: "", csInMax: "",
    idInMin: "", idInMax: "",
    odInMin: "", odInMax: "",
    csMmMin: "", csMmMax: "",
    idMmMin: "", idMmMax: "",
    odMmMin: "", odMmMax: "",
    material: "", color: "",
  });
  const handleFile = async (file) => {
    const text = await file.text();
    const parsed = parseCSV(text);
    if (parsed.length) setRows(normalizeRows(parsed));
  };

  const unitPrice = (row) => parseMoney(row?.["Price"]);
  const qtyAvailable = (row) => parseQty(row?.["Qty Available"]);
  const formatCurrency = (n) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

  const indexByDash = useMemo(() => {
    const m = new Map();
    rows.forEach(r => m.set(Number(r["Dash Number"]), r));
    return m;
  }, [rows]);
  const cartItems = useMemo(() => Object.entries(cart).map(([dash, q]) => ({ dash: Number(dash), qty: Number(q||0), row: indexByDash.get(Number(dash)) })), [cart, indexByDash]);
  const cartSubtotal = useMemo(() => cartItems.reduce((s, it) => s + unitPrice(it.row) * it.qty, 0), [cartItems]);
  const setCartQty = (dash, next) => {
    const n = Math.max(0, Number(next||0));
    setCart(prev => {
      const p = { ...prev };
      if (n <= 0) delete p[String(dash)]; else p[String(dash)] = n;
      return p;
    });
  };
  const removeFromCart = (dash) => setCart(prev => { const p = { ...prev }; delete p[String(dash)]; return p; });
  const clearCart = () => setCart({});

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-20 border-b bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black text-white font-bold">O</div>
            <div className="text-xl font-semibold">Industrial O-Rings</div>
          </div>
          <div className="flex items-center gap-4">
            {view === "cart" ? (
              <button className="rounded-xl border px-3 py-2 hover:bg-gray-50 text-sm" onClick={() => setView("catalog")}>Continue shopping</button>
            ) : null}
            <div className="relative">
              <button className="rounded-xl border px-3 py-2 hover:bg-gray-50 flex items-center gap-2" onClick={() => setView("cart")}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 3h2l.4 2M7 13h10l3-8H5.4" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="9" cy="19" r="2" />
                  <circle cx="17" cy="19" r="2" />
                </svg>
                <span className="text-sm font-medium">Cart</span>
                <span className="ml-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-black px-1 text-xs font-semibold text-white">{totalQty}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {view === "cart" ? (
        <main className="mx-auto max-w-7xl px-4 py-6">
          <section className="rounded-2xl border bg-white shadow-sm overflow-hidden">
            <div className="flex items-center justify-between p-4">
              <h2 className="text-lg font-semibold">Your Cart</h2>
              <div className="flex items-center gap-2">
                <button className="rounded-lg border px-3 py-1.5 text-sm hover:bg-gray-50" onClick={clearCart} disabled={cartItems.length===0}>Clear cart</button>
              </div>
            </div>
            {cartItems.length === 0 ? (
              <div className="p-6 text-sm text-gray-600">Your cart is empty.</div>
            ) : (
              <div className="overflow-auto">
                <table className="min-w-full border-t text-sm">
                  <thead className="bg-gray-50">
                    <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-left [&>th]:font-semibold">
                      <th>Dash #</th>
                      <th>C.S. (in)</th>
                      <th>I.D. (in)</th>
                      <th>O.D. (in)</th>
                      <th>Qty</th>
                      <th>Total</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {cartItems.map(({ dash, qty, row }) => (
                      <tr key={dash} className="hover:bg-gray-50">
                        <td className="px-3 py-2 font-medium">{dash}</td>
                        <td className="px-3 py-2">{row?.["C.S. Inch"] ?? "-"}</td>
                        <td className="px-3 py-2">{row?.["I.D. Inch"] ?? "-"}</td>
                        <td className="px-3 py-2">{row?.["O.D. Inch"] ?? "-"}</td>
                        <td className="px-3 py-2">
                          <input type="number" min={1} className="w-24 rounded-lg border px-2 py-1.5 text-right" value={qty}
                            onChange={(e)=> setCartQty(dash, e.target.value)} />
                        </td>
                        <td className="px-3 py-2 font-medium">{formatCurrency(unitPrice(row) * qty)}</td>
                        <td className="px-3 py-2">
                          <button className="rounded-lg border px-3 py-1.5 text-sm hover:bg-gray-50" onClick={()=> removeFromCart(dash)}>Remove</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <div className="flex items-center justify-between p-4 border-t">
              <div className="text-sm text-gray-600">Items: <span className="font-semibold">{totalQty}</span></div>
              <div className="text-sm font-semibold">Subtotal: {formatCurrency(cartSubtotal)}</div>
            </div>
            <div className="flex items-center justify-end p-4 pt-0">
              <button className="rounded-lg bg-black px-4 py-2 text-white hover:opacity-90 disabled:opacity-40" disabled={cartItems.length===0}>Proceed to checkout</button>
            </div>
          </section>
        </main>
      ) : (
        <main className="mx-auto max-w-7xl px-4 py-6">
          <section className="mb-4 rounded-2xl border bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">Filter</h2>
              <div className="flex items-center gap-2">
                <button className="rounded-lg border px-3 py-1.5 text-sm hover:bg-gray-50" onClick={clearFilters}>Reset</button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3">
              <div>
                <label className="text-xs font-medium">Dash Number</label>
                <div className="mt-1 flex gap-2">
                  <input type="number" inputMode="numeric" placeholder="Min" className="w-full rounded-lg border px-2 py-1.5" value={filters.dashMin} onChange={setF('dashMin')}/>
                  <input type="number" inputMode="numeric" placeholder="Max" className="w-full rounded-lg border px-2 py-1.5" value={filters.dashMax} onChange={setF('dashMax')}/>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium">C.S. (inch)</label>
                <div className="mt-1 flex gap-2">
                  <input type="number" step="0.001" placeholder="Min" className="w-full rounded-lg border px-2 py-1.5" value={filters.csInMin} onChange={setF('csInMin')}/>
                  <input type="number" step="0.001" placeholder="Max" className="w-full rounded-lg border px-2 py-1.5" value={filters.csInMax} onChange={setF('csInMax')}/>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium">I.D. (inch)</label>
                <div className="mt-1 flex gap-2">
                  <input type="number" step="0.001" placeholder="Min" className="w-full rounded-lg border px-2 py-1.5" value={filters.idInMin} onChange={setF('idInMin')}/>
                  <input type="number" step="0.001" placeholder="Max" className="w-full rounded-lg border px-2 py-1.5" value={filters.idInMax} onChange={setF('idInMax')}/>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium">O.D. (inch)</label>
                <div className="mt-1 flex gap-2">
                  <input type="number" step="0.001" placeholder="Min" className="w-full rounded-lg border px-2 py-1.5" value={filters.odInMin} onChange={setF('odInMin')}/>
                  <input type="number" step="0.001" placeholder="Max" className="w-full rounded-lg border px-2 py-1.5" value={filters.odInMax} onChange={setF('odInMax')}/>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium">C.S. (mm)</label>
                <div className="mt-1 flex gap-2">
                  <input type="number" step="0.01" placeholder="Min" className="w-full rounded-lg border px-2 py-1.5" value={filters.csMmMin} onChange={setF('csMmMin')}/>
                  <input type="number" step="0.01" placeholder="Max" className="w-full rounded-lg border px-2 py-1.5" value={filters.csMmMax} onChange={setF('csMmMax')}/>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium">I.D. (mm)</label>
                <div className="mt-1 flex gap-2">
                  <input type="number" step="0.01" placeholder="Min" className="w-full rounded-lg border px-2 py-1.5" value={filters.idMmMin} onChange={setF('idMmMin')}/>
                  <input type="number" step="0.01" placeholder="Max" className="w-full rounded-lg border px-2 py-1.5" value={filters.idMmMax} onChange={setF('idMmMax')}/>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium">O.D. (mm)</label>
                <div className="mt-1 flex gap-2">
                  <input type="number" step="0.01" placeholder="Min" className="w-full rounded-lg border px-2 py-1.5" value={filters.odMmMin} onChange={setF('odMmMin')}/>
                  <input type="number" step="0.01" placeholder="Max" className="w-full rounded-lg border px-2 py-1.5" value={filters.odMmMax} onChange={setF('odMmMax')}/>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium">Material</label>
                <input type="text" placeholder="e.g., NBR, Viton" className="mt-1 w-full rounded-lg border px-2 py-1.5" value={filters.material} onChange={setF('material')}/>
              </div>
              <div>
                <label className="text-xs font-medium">Color</label>
                <input type="text" placeholder="e.g., Black, Orange" className="mt-1 w-full rounded-lg border px-2 py-1.5" value={filters.color} onChange={setF('color')}/>
              </div>
            </div>
          </section>
          <section className="rounded-2xl border bg-white shadow-sm overflow-hidden">
            <div className="flex items-center justify-between p-4">
              <div className="text-sm text-gray-600">Showing <span className="font-semibold">{filtered.length}</span> of <span className="font-semibold">{rows.length}</span> sizes</div>
              <div className="text-sm text-gray-600">Add quantities then click <span className="font-semibold">Add</span> per row.</div>
            </div>
            <div className="overflow-auto">
              <table className="min-w-full border-t text-sm">
                <thead className="bg-gray-50">
                  <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-left [&>th]:font-semibold">
                    <th>Dash #</th>
                    <th>C.S. (in)</th>
                    <th>I.D. (in)</th>
                    <th>O.D. (in)</th>
                    <th>C.S. (mm)</th>
                    <th>I.D. (mm)</th>
                    <th>O.D. (mm)</th>
                    <th>Material</th>
                    <th>Color</th>
                    <th>Unit Price</th>
                    <th>Qty Avail.</th>
                    <th className="text-center">Qty</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filtered.map((row) => (
                    <tr key={row["Dash Number"]} className="hover:bg-gray-50">
                      <td className="px-3 py-2 font-medium">{row["Dash Number"]}</td>
                      <td className="px-3 py-2">{row["C.S. Inch"]}</td>
                      <td className="px-3 py-2">{row["I.D. Inch"]}</td>
                      <td className="px-3 py-2">{row["O.D. Inch"]}</td>
                      <td className="px-3 py-2">{row["C.S. MM"]}</td>
                      <td className="px-3 py-2">{row["I.D. MM"]}</td>
                      <td className="px-3 py-2">{row["O.D. MM"]}</td>
                      <td className="px-3 py-2">{row["Material"] || "-"}</td>
                      <td className="px-3 py-2">{row["Color"] || "-"}</td>
                      <td className="px-3 py-2">{formatCurrency(unitPrice(row))}</td>
                      <td className="px-3 py-2">{qtyAvailable(row)}</td>
                      <td className="px-3 py-2">
                        <input
                          type="number"
                          min={1}
                          placeholder="0"
                          className="w-24 rounded-lg border px-2 py-1.5 text-right"
                          value={qty[String(row["Dash Number"]) ] ?? ""}
                          onChange={(e) => setQty(prev => ({ ...prev, [String(row["Dash Number"])]: e.target.value }))}
                        />
                      </td>
                      <td className="px-3 py-2">
                        <button
                          className="rounded-lg bg-black px-3 py-1.5 text-white hover:opacity-90 active:opacity-80"
                          onClick={() => addToCart(row)}
                        >
                          Add
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section className="mt-4 rounded-2xl border bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">Load your full CSV to replace the sample data.</div>
              <div className="flex items-center gap-2">
                <input ref={fileRef} type="file" accept=".csv,text/csv" className="hidden" onChange={(e) => e.target.files && handleFile(e.target.files[0])} />
                <button className="rounded-lg border px-3 py-1.5 text-sm hover:bg-gray-50" onClick={() => fileRef.current?.click()}>
                  Upload CSV
                </button>
              </div>
            </div>
          </section>
        </main>
      )}

      <footer className="mx-auto max-w-7xl px-4 py-12 text-xs text-gray-500">
        © {new Date().getFullYear()} O-Ring Store. All rights reserved.
      </footer>
    </div>
  );
}
