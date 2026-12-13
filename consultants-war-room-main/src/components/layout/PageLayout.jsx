
import AppHeader from "./AppHeader";
import AppFooter from "./AppFooter";
import "./PageLayout.css";

function PageLayout({
  children,
  showNavigation = false,
  onStartGame,
  header = true,
  footer = true,
  className = "",
}) {
  return (
    <div className={`page-layout ${className}`}>
      {header && (
        <AppHeader
          showNavigation={showNavigation}
          onStartGame={onStartGame}
        />
      )}

      <main className="page-layout-content">
        {children}
      </main>

      {footer && <AppFooter />}
    </div>
  );
}

export default PageLayout;
