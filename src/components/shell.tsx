"use client";
import { useRef, useState, createContext, useContext } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  SquareCheckBig,
  ChartNoAxesCombined,
  Settings,
  LogIn,
  Menu,
  Moon,
  Sun,
  Bell,
  Search,
  X,
  Building2,
  FlaskConical,
  ChevronRight,
  PanelLeft,
} from "lucide-react";
import { Avatar, Brand } from "./ui";
import { activity } from "@/features/demo";

const routes = [
  ["Dashboard", "/", LayoutDashboard],
  ["Employees", "/employees", Users],
  ["Attendance", "/attendance", CalendarCheck],
  ["Tasks", "/tasks", SquareCheckBig],
  ["Reports", "/reports", ChartNoAxesCombined],
  ["Settings", "/settings", Settings],
  ["Login preview", "/login", LogIn],
] as const;
const Theme = createContext({ dark: false, toggle: () => {} });
export function ThemeButton({ label = false }: { label?: boolean }) {
  const { dark, toggle } = useContext(Theme);
  const title = dark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button
      className={label ? "button" : "icon"}
      onClick={toggle}
      aria-label={title}
      title={title}
    >
      {dark ? <Sun /> : <Moon />}
      {label && title}
    </button>
  );
}
export default function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [dark, setDark] = useState(false);
  const [collapsed, collapse] = useState(false);
  const modal = useRef<HTMLDialogElement>(null);
  const [panel, setPanel] = useState("Navigation");
  const [query, setQuery] = useState("");
  function open(title: string) {
    setPanel(title);
    setQuery("");
    modal.current?.showModal();
  }
  function close() {
    modal.current?.close();
  }
  const nav = (
    <div className="side">
      <div onClick={close}>
        <Brand />
      </div>
      <div className="org">
        <Building2 size={18} />
        Nexora Global Holdings
      </div>
      <nav aria-label="Main">
        {routes.map(([name, url, Icon], i) => (
          <div key={url}>
            {(i === 0 || i === 5) && (
              <small>{i === 0 ? "Workspace" : "General"}</small>
            )}
            <Link
              href={url}
              aria-current={path === url ? "page" : undefined}
              onClick={close}
            >
              <Icon />
              {name}
            </Link>
          </div>
        ))}
      </nav>
      <div className="demo">
        <FlaskConical size={17} />
        Synthetic demo data
      </div>
    </div>
  );
  const matches = routes.filter(([name]) =>
    name.toLowerCase().includes(query.toLowerCase().trim()),
  );
  return (
    <Theme.Provider value={{ dark, toggle: () => setDark(!dark) }}>
      <div className={dark ? "app dark" : "app"}>
        {path === "/login" ? (
          children
        ) : (
          <div className={collapsed ? "frame compact" : "frame"}>
            <a className="skip" href="#content">
              Skip to content
            </a>
            <aside>{nav}</aside>
            <div className="min-w-0">
              <header>
                <button
                  className="icon mobile"
                  aria-label="Open navigation"
                  onClick={() => open("Navigation")}
                >
                  <Menu />
                </button>
                <button
                  className="icon desktop"
                  aria-label="Toggle sidebar"
                  aria-expanded={!collapsed}
                  onClick={() => collapse(!collapsed)}
                >
                  <PanelLeft />
                </button>
                <span className="crumb">
                  Workspace <ChevronRight size={14} />
                </span>
                <strong>
                  {routes.find((r) => r[1] === path)?.[0] ?? "Activity"}
                </strong>
                <button
                  aria-label="Search pages"
                  className="search ml-auto"
                  onClick={() => open("Search pages")}
                >
                  <Search />
                  <span>Search pages</span>
                </button>
                <ThemeButton />
                <button
                  className="icon"
                  aria-label="Recent updates"
                  onClick={() => open("Demo updates")}
                >
                  <Bell />
                </button>
                <Link
                  href="/settings"
                  className="profile"
                  aria-label="Alex Morgan settings"
                >
                  <Avatar name="Alex Morgan" />
                  <span>
                    Alex Morgan<em>Demo profile</em>
                  </span>
                </Link>
              </header>
              <main id="content">
                <div className={(collapsed ? "" : "mobile") + " mb-3 muted"}>
                  Synthetic demo data
                </div>
                {children}
              </main>
            </div>
            <dialog
              ref={modal}
              className={panel === "Navigation" ? "drawer" : ""}
              aria-label={panel}
            >
              <button className="close icon" aria-label="Close" onClick={close}>
                <X />
              </button>
              {panel === "Navigation" ? (
                nav
              ) : (
                <>
                  <h2>{panel}</h2>
                  {panel === "Search pages" ? (
                    <>
                      <input
                        className="my-4 w-full"
                        aria-label="Page name"
                        placeholder="Find a page…"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                      />
                      {matches.map(([name, url]) => (
                        <Link
                          className="result"
                          key={url}
                          href={url}
                          onClick={close}
                        >
                          {name}
                        </Link>
                      ))}
                      {!matches.length && "No pages found"}
                    </>
                  ) : (
                    activity.map(([name, event, time]) => (
                      <p className="mt-4" key={time}>
                        {name} {event} · {time}
                      </p>
                    ))
                  )}
                </>
              )}
            </dialog>
          </div>
        )}
      </div>
    </Theme.Provider>
  );
}
