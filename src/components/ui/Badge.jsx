export default function Badge({ color = "green", children }) {
  const map = {
    green: "badge-green",
    yellow: "badge-yellow",
    red: "badge-red",
  };
  return <span className={map[color] || map.green}>{children}</span>;
}
