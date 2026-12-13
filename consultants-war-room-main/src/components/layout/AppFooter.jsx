
import "./AppFooter.css";

function AppFooter({ compact = false }) {
  return (
    <footer className={`app-footer ${compact ? "app-footer--compact" : ""}`}>
      <div className="footer-brand">
        <span className="footer-logo">CW</span>
        <span>The Consultant's War Room</span>
      </div>

      {!compact && (
        <div className="footer-links">
          <span>Consulting Simulation</span>
          <span>Think. Analyse. Decide.</span>
        </div>
      )}

      <span className="footer-copyright">
        © {new Date().getFullYear()}
      </span>
    </footer>
  );
}

export default AppFooter;
