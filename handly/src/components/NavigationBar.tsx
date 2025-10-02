import { NavLink } from "react-router"
import { type LucideIcon, Calendar, LayoutDashboard, Bell, Search, CalendarCheck, CircleUserRound, Store } from "lucide-react";
import { useAuth } from "@/contexts/AuthProvider";
import { AccountMode } from "@/entities";

const navConfig = {
  retailer: [
    { name: "Scheduler", icon: Calendar, to: "/scheduler" },
    { name: "Dashboard", icon: LayoutDashboard, to: "/" },
    { name: "Notifications", icon: Bell, to: "/notifications", badge: 3 },
    { name: "Retailers", icon: Store, to: "/retailers" },
  ],
  user: [
    { name: "Explore", icon: Search, to: "/explore" },
    { name: "Upcoming", icon: CalendarCheck, to: "/upcomings" },
    { name: "Notifications", icon: Bell, to: "/notifications", badge: 5 },
    { name: "Profile", icon: CircleUserRound, to: "/profile" },
  ],
};

interface NavigationItemProps {
  name: string;
  to: string;
  icon: LucideIcon;
  badge?: number;
  exact?: boolean;
}

export function NavigationItem({
  name,
  to,
  icon: Icon,
  badge,
  exact = false,
}: NavigationItemProps) {
  return (
    <NavLink
      to={to}
      end={exact} // exact match if needed
      className={({ isActive }) =>
        `flex flex-col items-center text-xs transition-colors
         ${
           isActive
             ? "text-primary"
             : "text-muted-foreground hover:text-foreground"
         }`
      }
    >
      <div className="relative">
        <Icon className="h-5 w-5 mb-0.5" />
        {badge && badge > 0 && (
          <span className="absolute -top-1 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
            {badge}
          </span>
        )}
      </div>
      <span>{name}</span>
    </NavLink>
  );
}

export default function NavigationBar() {
  const { account } = useAuth();
  const role = account?.currentMode === AccountMode.RETAILER ? AccountMode.RETAILER : AccountMode.USER;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50 md:hidden">
      <ul className="flex justify-around items-center h-16 text-foreground">
        {navConfig[role].map((item) => (
          <li key={item.name}>
            <NavigationItem
              name={item.name}
              to={item.to}
              icon={item.icon}
              badge={item.badge}
              exact={item.to === "/"} // only homepage needs exact
            />
          </li>
        ))}
      </ul>
    </nav>
  )
}