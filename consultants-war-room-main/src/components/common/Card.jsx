
import "./Card.css";

function Card({
  children,
  title,
  subtitle,
  className = "",
  variant = "default",
  onClick,
}) {
  return (
    <section
      className={`app-card app-card--${variant} ${className}`}
      onClick={onClick}
    >
      {(title || subtitle) && (
        <div className="app-card-header">
          {title && <h3 className="app-card-title">{title}</h3>}
          {subtitle && (
            <p className="app-card-subtitle">{subtitle}</p>
          )}
        </div>
      )}

      <div className="app-card-content">
        {children}
      </div>
    </section>
  );
}

export default Card;
