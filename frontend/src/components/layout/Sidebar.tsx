import { NavLink } from "react-router-dom";
import clsx from "clsx";

interface SidebarItem {
  label: string;
  href: string;
}

const Sidebar = ({ items }: { items: SidebarItem[] }) => (
  <aside className="hidden w-64 flex-shrink-0 border-r border-border/70 bg-surface/70 p-6 lg:block">
    <div className="mb-6 text-sm font-semibold text-muted">Vision Estates</div>
    <nav className="flex flex-col gap-2">
      {items.map((item) => (
        <NavLink
          key={item.href}
          to={item.href}
          className={({ isActive }) =>
            clsx(
              "rounded-md px-3 py-2 text-sm font-semibold",
              isActive ? "bg-primary/10 text-primary" : "text-muted hover:text-ink"
            )
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  </aside>
);

export default Sidebar;
