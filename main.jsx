import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Gauge,
  Plus,
  Pencil,
  Trash2,
  Fuel,
  Wrench,
  ReceiptText,
  X,
  ChevronLeft,
  ChevronRight,
  Search,
  CarFront,
  ChartNoAxesColumn,
  Database,
} from "lucide-react";
import "@fontsource-variable/manrope/index.css";
import { types, monthKeys, dateKey, totals, sample } from "./data";
import "./style.css";
const key = "autolog-v1";
const fmt = (n, d = 0) =>
  n.toLocaleString("tr-TR", {
    minimumFractionDigits: d,
    maximumFractionDigits: 2,
  });
const money = (n) => "₺" + fmt(n, 2);
const sum = (a) => a.reduce((s, v) => s + v, 0);
const colors = ["#008976", "#559eff", "#ffad50", "#a58be9"];
function load() {
  try {
    return JSON.parse(localStorage.getItem(key)) || sample();
  } catch {
    return { ...sample(), error: true };
  }
}
function Modal({ title, close, children }) {
  const ref = useRef();
  useEffect(() => {
    ref.current.showModal();
  }, []);
  return (
    <dialog ref={ref} onCancel={close}>
      <header>
        <h2>{title}</h2>
        <button onClick={close} aria-label="Kapat">
          <X />
        </button>
      </header>
      {children}
    </dialog>
  );
}
function App() {
  const [db, set] = useState(load),
    [edit, open] = useState(null),
    [filter, choose] = useState(""),
    [q, search] = useState(""),
    [page, go] = useState(0);
  const months = monthKeys(),
    rows = [...db.rows].sort(
      (a, b) => b.date.localeCompare(a.date) || b.km - a.km,
    );
  const bars = months.map((m) =>
    totals(rows.filter((r) => r.date.startsWith(m))),
  );
  const sums = totals(rows.filter((r) => months.includes(r.date.slice(0, 7)))),
    total = sum(sums);
  const list = rows.filter(
    (r) =>
      (!filter || r.type === filter) &&
      (r.name + " " + r.type)
        .toLocaleLowerCase("tr")
        .includes(q.trim().toLocaleLowerCase("tr")),
  );
  const close = () => open(null);
  function save(next) {
    try {
      if (db.error) throw Error();
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      alert("Kayıt yapılamadı. Tarayıcı depolamasını kontrol edin.");
      return;
    }
    set(next);
    close();
    go(0);
    search("");
    choose("");
  }
  function submit(e) {
    e.preventDefault();
    const r = Object.fromEntries(new FormData(e.target));
    if (edit.mode === "car")
      return save({ ...db, car: r.car.trim(), info: r.info.trim() });
    const item = {
      ...r,
      name: r.name.trim(),
      id: edit.id ?? Date.now(),
      cost: +r.cost,
      km: +r.km,
      liters: r.liters ? +r.liters : null,
    };
    save({ ...db, rows: [item, ...rows.filter((x) => x.id !== item.id)] });
  }
  const field = (label, name, extra = {}) => (
    <label>
      {label}
      <input
        name={name}
        required
        defaultValue={edit[name]}
        maxLength="55"
        pattern=".*\S.*"
        {...extra}
      />
    </label>
  );
  const fuel = types.slice(0, 2).includes(edit?.type);
  return (
    <>
      <nav>
        <div>
          <strong>
            <Gauge size={29} />
            AutoLog
          </strong>
          <span>
            <Database size={15} /> Bu tarayıcıda saklanır
          </span>
        </div>
      </nav>
      <main>
        <header>
          <h1>Araç özeti</h1>
          <button
            className="primary"
            onClick={() => open({ type: "LPG", date: dateKey() })}
          >
            <Plus /> Kayıt ekle
          </button>
        </header>
        {db.error && (
          <p>
            Yerel kayıtlar okunamadı. Örnekler gösteriliyor. Kaydetme kapalı.
          </p>
        )}
        <section>
          <article className="vehicle">
            <header>
              <small>
                <CarFront /> ARACIM
              </small>
              <button
                aria-label="Aracı düzenle"
                onClick={() =>
                  open({ mode: "car", car: db.car, info: db.info })
                }
              >
                <Pencil />
              </button>
            </header>
            <h2>{db.car}</h2>
            {db.info}
            <img src="./car.svg" alt="" />
            <header>
              <small>Son kilometre</small>
              <b>
                {rows.length
                  ? fmt(Math.max(...rows.map((r) => r.km))) + " km"
                  : "—"}
              </b>
            </header>
          </article>
          <article>
            <small>Son 6 ayın gideri</small>
            <h2>{money(total)}</h2>
            <div className="bars">
              {bars.map((values, i) => (
                <div key={i} title={money(sum(values))}>
                  <b>{fmt(Math.round(sum(values)))}</b>
                  <div
                    className="stack"
                    style={{
                      height:
                        (108 * sum(values)) / Math.max(1, ...bars.map(sum)),
                    }}
                  >
                    {values.map((v, j) => (
                      <i key={j} style={{ flex: v, background: colors[j] }} />
                    ))}
                  </div>
                  {new Date(months[i] + "-01T12:00").toLocaleString("tr", {
                    month: "short",
                  })}
                </div>
              ))}
            </div>
          </article>
          <article>
            <small>
              <ChartNoAxesColumn /> Gider dağılımı
            </small>
            {types.map((t, i) => (
              <div className="breakdown" key={t}>
                <header>
                  <span>{t}</span>
                  <b>{money(sums[i])}</b>
                </header>
                <div>
                  <i
                    style={{
                      background: colors[i],
                      width: (total ? (sums[i] * 100) / total : 0) + "%",
                    }}
                  />
                </div>
              </div>
            ))}
          </article>
        </section>
        <article className="history">
          <header>
            <h2>
              Kayıt geçmişi <em>{list.length}</em>
            </h2>
            <aside>
              <label className="search">
                <Search />
                <input
                  aria-label="Kayıt ara"
                  placeholder="Kayıt ara"
                  value={q}
                  onChange={(e) => {
                    search(e.target.value);
                    go(0);
                  }}
                />
              </label>
              <select
                aria-label="Kategori filtresi"
                value={filter}
                onChange={(e) => {
                  choose(e.target.value);
                  go(0);
                }}
              >
                <option value="">Tüm kategoriler</option>
                {types.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </aside>
          </header>
          <div className="row head">
            <div>İşlem</div>
            <div>Tarih</div>
            <div>Kilometre</div>
            <div>Tutar</div>
            <div />
          </div>
          {list.slice(page * 5, page * 5 + 5).map((r) => {
            const i = types.indexOf(r.type),
              Icon = [Fuel, Fuel, Wrench, ReceiptText][i];
            return (
              <div className="row" key={r.id}>
                <div className="name">
                  <span
                    style={{ color: colors[i], background: colors[i] + "19" }}
                  >
                    <Icon />
                  </span>
                  <div>
                    {r.name}
                    <small>
                      {r.type}
                      {r.liters ? " · " + fmt(r.liters) + " L" : ""}
                    </small>
                  </div>
                </div>
                <div>
                  {new Date(r.date + "T12:00").toLocaleDateString("tr", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </div>
                <div>{fmt(r.km)} km</div>
                <b>{money(r.cost)}</b>
                <aside>
                  <button aria-label="Düzenle" onClick={() => open(r)}>
                    <Pencil />
                  </button>
                  <button
                    aria-label="Sil"
                    onClick={() => open({ ...r, mode: "delete" })}
                  >
                    <Trash2 />
                  </button>
                </aside>
              </div>
            );
          })}
          {!list.length && <p>Kayıt bulunamadı.</p>}
          <footer>
            {rows.some((r) => r.demo) ? (
              <button onClick={() => open({ mode: "clear" })}>
                Örnek kayıtları temizle
              </button>
            ) : (
              <span />
            )}
            <aside>
              <button
                disabled={!page}
                aria-label="Önceki"
                onClick={() => go(page - 1)}
              >
                <ChevronLeft />
              </button>
              {page + 1} / {Math.max(1, Math.ceil(list.length / 5))}
              <button
                disabled={(page + 1) * 5 >= list.length}
                aria-label="Sonraki"
                onClick={() => go(page + 1)}
              >
                <ChevronRight />
              </button>
            </aside>
          </footer>
        </article>
      </main>
      {edit && (
        <Modal
          close={close}
          title={
            edit.mode === "clear"
              ? "Örnek kayıtları temizle"
              : edit.mode === "delete"
                ? "Kaydı sil"
                : edit.mode === "car"
                  ? "Aracı düzenle"
                  : edit.id != null
                    ? "Kaydı düzenle"
                    : "Kayıt ekle"
          }
        >
          {["delete", "clear"].includes(edit.mode) ? (
            <>
              <p>
                {edit.mode === "clear"
                  ? "Yalnızca değiştirilmemiş örnekler silinecek. Kendi kayıtların korunacak."
                  : edit.name + " kaydı silinsin mi?"}
              </p>
              <button
                className="primary"
                onClick={() =>
                  save({
                    ...db,
                    rows: rows.filter((r) =>
                      edit.mode === "clear" ? !r.demo : r.id !== edit.id,
                    ),
                  })
                }
              >
                Silme işlemini onayla
              </button>
            </>
          ) : (
            <form onSubmit={submit}>
              {edit.mode === "car" ? (
                <>
                  {field("Marka ve model", "car", { maxLength: 28 })}
                  {field("Araç bilgileri", "info", {
                    required: false,
                    maxLength: 45,
                  })}
                </>
              ) : (
                <>
                  <label>
                    Kategori
                    <select
                      name="type"
                      value={edit.type}
                      onChange={(e) => open({ ...edit, type: e.target.value })}
                    >
                      {types.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </label>
                  {field("İşlem adı", "name")}
                  {field("Tarih", "date", {
                    type: "date",
                    max: dateKey(),
                    min: "1900-01-01",
                  })}
                  {field("Kilometre", "km", {
                    type: "number",
                    min: 0,
                    max: 9999999,
                  })}
                  {field("Tutar (TL)", "cost", {
                    type: "number",
                    min: 0.01,
                    max: 99999999,
                    step: 0.01,
                  })}
                  {fuel &&
                    field("Yakıt (litre)", "liters", {
                      type: "number",
                      min: 0.01,
                      max: 9999,
                      step: 0.01,
                    })}
                </>
              )}
              <button className="primary">Kaydet</button>
            </form>
          )}
        </Modal>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
