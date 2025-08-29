export function generateTicket() {
  const pad = (n) => n.toString().padStart(2, '0');
  const d = new Date();
  const y = d.getFullYear();
  const m = pad(d.getMonth() + 1);
  const day = pad(d.getDate());
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `INC-${y}${m}${day}-${rand}`;
}
