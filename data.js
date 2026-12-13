export const types = ["LPG", "Benzin", "Bakım", "Diğer"];
export function dateKey(d = new Date()) {
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export function monthKeys(now = new Date()) {
  return Array.from({ length: 6 }, (_, i) =>
    dateKey(new Date(now.getFullYear(), now.getMonth() - 5 + i, 1)).slice(0, 7),
  );
}
export function totals(rows) {
  return types.map(
    (t) =>
      rows
        .filter((r) => r.type === t)
        .reduce((sum, r) => sum + Math.round(r.cost * 100), 0) / 100,
  );
}
export function sample() {
  const months = monthKeys();
  const rows = [
    [5, 1, 0, 864, 180450, "LPG dolumu", 30],
    [4, 27, 2, 1850, 180230, "Yağ ve filtre değişimi"],
    [4, 19, 1, 1100, 180100, "Benzin alımı", 20],
    [4, 12, 3, 350, 179940, "Araç yıkama"],
    [4, 6, 0, 790, 179880, "LPG dolumu", 28],
    [3, 19, 0, 810, 179620, "LPG dolumu", 30],
    [3, 8, 1, 990, 179410, "Benzin alımı", 18],
    [2, 22, 2, 2400, 179160, "Fren balatası değişimi"],
    [2, 10, 0, 780, 178980, "LPG dolumu", 30],
    [1, 26, 3, 450, 178740, "Otopark"],
    [1, 6, 0, 830, 178510, "LPG dolumu", 30],
    [0, 14, 1, 1430, 178360, "Benzin alımı", 26],
    [0, 4, 0, 810, 178200, "LPG dolumu", 30],
  ];
  return {
    car: "Opel Astra J",
    info: "2017 • 1.4 Turbo • Otomatik",
    rows: rows.map(([m, d, t, cost, km, name, liters], id) => ({
      id,
      date: months[m] + "-" + String(d).padStart(2, "0"),
      type: types[t],
      cost,
      km,
      name,
      liters,
      demo: true,
    })),
  };
}
