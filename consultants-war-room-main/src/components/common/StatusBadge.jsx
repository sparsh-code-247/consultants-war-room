
import "./StatusBadge.css";

function StatusBadge({
  children,
  status = "default",
  size = "medium",
}) {
  return (
    <span className={`status-badge status-badge--${status} status-badge--${size}`}>
      <span className="status-badge-dot"></span>
      {children}
    </span>
  );
}

export default StatusBadge;
