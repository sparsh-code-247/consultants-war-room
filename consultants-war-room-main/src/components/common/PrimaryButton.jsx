
import "./PrimaryButton.css";

function PrimaryButton({
  children,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
  icon = "→",
  className = "",
}) {
  return (
    <button
      type={type}
      className={`primary-button primary-button--${variant} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      <span>{children}</span>

      {icon && <span className="primary-button-icon">{icon}</span>}
    </button>
  );
}

export default PrimaryButton;
