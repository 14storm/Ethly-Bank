import { Outlet, NavLink, useLocation } from "react-router-dom";
import {
  HomeIcon,
  CardIcon,
  SwapIcon,
  SavingsIcon,
  UserIcon,
} from "./AppIcons";
import "../styles/app-layout.css";

const navItems = [
  { to: "/app", label: "Home", icon: HomeIcon, end: true },
  { to: "/app/cards", label: "Cards", icon: CardIcon },
  { to: "/app/transactions", label: "Transactions", icon: SwapIcon },
  { to: "/app/savings", label: "Savings", icon: SavingsIcon },
  { to: "/app/profile", label: "Profile", icon: UserIcon },
];

function AppLayout() {
  const { pathname } = useLocation();
  const hideNav = pathname.startsWith("/app/send");

  return (
    <div className="app-shell">
      <div className={`app-content ${hideNav ? "no-nav" : ""}`}>
        <Outlet />
      </div>

      {!hideNav && (
        <nav className="app-bottom-nav">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `bottom-nav-item ${isActive ? "nav-active" : ""}`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={22} strokeWidth={isActive ? 2.4 : 1.7} />
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      )}
    </div>
  );
}

export default AppLayout;
