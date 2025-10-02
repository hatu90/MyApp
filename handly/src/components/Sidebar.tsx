import { Calendar, CircleUserRound, Compass, Store } from "lucide-react";
import type React from "react";
import { NavLink } from "react-router";


const NavItem = ({ to, label, children }: { to: string; label: string, children: React.ReactNode }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `block px-2 py-1 rounded-md hover:bg-accent hover:text-accent-foreground ${
          isActive ? "bg-accent text-accent-foreground" : ""
        }`
      }
      viewTransition
    >
      <li className="cursor-pointer flex items-center justify-between">
        <span>
          {label}
        </span>
        {children}
      </li>
    </NavLink>
  )
}


export default function Sidebar() {
  return (
    <nav className="w-64 border-r p-4 bg-background text-foreground hidden lg:block">
      <ul className="space-y-2 flex flex-col">
        <NavItem to="/explore" label="Explore">
          <Compass className="w-4 h-4 ml-2" />
        </NavItem>
        <NavItem to="/upcomings" label="Bookings">
          <Calendar className="w-4 h-4 ml-2" />
        </NavItem>
        <NavItem to="/profile" label="Profile">
          <CircleUserRound className="w-4 h-4 ml-2" />
        </NavItem>
        <NavItem to="/retailers" label="Retailers">
          <Store className="w-4 h-4 ml-2" />
        </NavItem>
      </ul>
    </nav>
  )
}