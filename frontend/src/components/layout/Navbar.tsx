import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { LogOut, Menu, Sprout, X } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { Button } from "../ui/Button";
import { LanguageSwitcher } from "../ui/LanguageSwitcher";

export function Navbar() {
  const { t } = useLanguage();
  const { user, signOut, isLoading } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await signOut();
    setIsLoggingOut(false);
    setMobileMenuOpen(false);
    navigate("/login", { replace: true });
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    [
      "rounded-lg px-3 py-2 text-sm font-semibold transition-colors",
      isActive
        ? "bg-emerald-50 text-emerald-800"
        : "text-stone-700 hover:bg-stone-100 hover:text-stone-900",
    ].join(" ");

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2.5 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white shadow-sm">
            <Sprout className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 space-y-0.5">
            <span className="block text-base font-bold tracking-tight text-stone-900 sm:text-lg rtl:leading-relaxed">
              {t.meta.brandName}
            </span>
            <span className="hidden text-xs text-stone-500 sm:block rtl:leading-relaxed">
              {t.meta.brandTagline}
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-2 md:flex" aria-label="Main navigation">
          <NavLink to="/" end className={navLinkClass}>
            {t.nav.home}
          </NavLink>
          <NavLink to="/guides" className={navLinkClass}>
            {t.nav.guides}
          </NavLink>
          {user && (
            <>
              <NavLink to="/dashboard" className={navLinkClass}>
                {t.nav.dashboard}
              </NavLink>
              <NavLink to="/detect" className={navLinkClass}>
                {t.nav.detect}
              </NavLink>
              <NavLink to="/scans" className={navLinkClass}>
                {t.nav.history}
              </NavLink>
            </>
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          {!isLoading &&
            (user ? (
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                isLoading={isLoggingOut}
              >
                <span className="inline-flex items-center gap-1.5">
                  <LogOut className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  <span>{isLoggingOut ? t.nav.loggingOut : t.nav.logout}</span>
                </span>
              </Button>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    {t.nav.login}
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button variant="primary" size="sm">
                    {t.nav.signup}
                  </Button>
                </Link>
              </>
            ))}
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-stone-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            <NavLink
              to="/"
              end
              onClick={() => setMobileMenuOpen(false)}
              className={navLinkClass}
            >
              {t.nav.home}
            </NavLink>
            <NavLink
              to="/guides"
              onClick={() => setMobileMenuOpen(false)}
              className={navLinkClass}
            >
              {t.nav.guides}
            </NavLink>
            {user && (
              <>
                <NavLink
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className={navLinkClass}
                >
                  {t.nav.dashboard}
                </NavLink>
                <NavLink
                  to="/detect"
                  onClick={() => setMobileMenuOpen(false)}
                  className={navLinkClass}
                >
                  {t.nav.detect}
                </NavLink>
                <NavLink
                  to="/scans"
                  onClick={() => setMobileMenuOpen(false)}
                  className={navLinkClass}
                >
                  {t.nav.history}
                </NavLink>
              </>
            )}

            <div className="mt-2 flex flex-col gap-2 border-t border-stone-100 pt-3">
              {!isLoading &&
                (user ? (
                  <Button
                    variant="outline"
                    fullWidth
                    onClick={handleLogout}
                    isLoading={isLoggingOut}
                  >
                    {isLoggingOut ? t.nav.loggingOut : t.nav.logout}
                  </Button>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                      <Button variant="outline" fullWidth>
                        {t.nav.login}
                      </Button>
                    </Link>
                    <Link to="/signup" onClick={() => setMobileMenuOpen(false)}>
                      <Button variant="primary" fullWidth>
                        {t.nav.signup}
                      </Button>
                    </Link>
                  </>
                ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
