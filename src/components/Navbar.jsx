import { useState } from "react";
import logo from "../assets/logo.png";
import { Notifications } from "./PortalContent";

export default function Navbar({ page, links, profile, preferences, notificationRead, onNotificationRead, onSignOut }) {
  const [openMenu, setOpenMenu] = useState("");
  const toggle = (menu) =>
    setOpenMenu((current) => (current === menu ? "" : menu));

  return (
    <header className="bg-brand text-white">
      <nav
        aria-label="Main navigation"
        onKeyDown={(event) => {
          if (event.key === "Escape" && openMenu === "notifications") {
            setOpenMenu("");
            event.currentTarget.querySelector('[aria-controls="notification-dropdown"]')?.focus();
          }
        }}
        className="relative mx-auto flex min-h-[62px] max-w-[1440px] flex-wrap items-center justify-between gap-x-3 px-4 sm:px-8"
      >
        <a
          href="#home"
          onClick={() => setOpenMenu("")}
          className="flex items-center gap-2 font-semibold sm:text-lg"
        >
          <img
            src={logo}
            alt=""
            className="size-10 object-contain sm:size-[50px]"
          />
          Taguig Scholarship
        </a>
        <button
          type="button"
          className="rounded border border-white/60 px-2 py-1 md:hidden"
          aria-expanded={openMenu === "navigation"}
          aria-controls="portal-navigation"
          onClick={() => toggle("navigation")}
        >
          Menu
        </button>
        <ul
          id="portal-navigation"
          className={`${openMenu === "navigation" ? "flex" : "hidden"} order-last w-full flex-col md:order-none md:flex md:w-auto md:flex-row`}
        >
          {links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setOpenMenu("")}
                aria-current={page === id ? "page" : undefined}
                className={`flex items-center px-4 py-3 hover:bg-brand-dark md:h-[62px] ${page === id ? "bg-brand-dark" : ""}`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2 py-2 md:ml-auto">
          <button
            type="button"
            aria-label="Notifications"
            aria-expanded={openMenu === "notifications"}
            aria-controls="notification-dropdown"
            onClick={() => toggle("notifications")}
            className="rounded px-2 py-1 hover:bg-brand-dark"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="size-5"
            >
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0" />
            </svg>
          </button>
          <section
            id="notification-dropdown"
            aria-labelledby="notification-heading"
            hidden={openMenu !== "notifications"}
            className="absolute right-4 top-full z-10 max-h-[65vh] w-96 max-w-[calc(100%_-_2rem)] space-y-3 overflow-y-auto rounded-lg border border-neutral-200 bg-white p-4 text-neutral-900 shadow-lg"
          >
            <Notifications
              preferences={preferences}
              readById={notificationRead}
              onReadChange={onNotificationRead}
              onSelect={() => setOpenMenu("")}
            />
          </section>
          <button
            type="button"
            aria-controls="account-navigation"
            aria-expanded={openMenu === "account"}
            className="rounded bg-neutral-900 px-3 py-2 text-sm font-semibold"
            onClick={() => toggle("account")}
          >
            My Account
          </button>
        </div>
        <ul
          id="account-navigation"
          hidden={openMenu !== "account"}
          className="absolute right-4 top-full z-10 w-64 max-w-[calc(100%_-_2rem)] rounded-lg border border-neutral-200 bg-white p-2 text-neutral-900 shadow-lg"
        >
          {profile && (
            <li className="mb-1 border-b border-neutral-200 px-3 py-2">
              <p className="break-words font-semibold">{profile.username}</p>
              <p className="break-words text-sm text-neutral-600">{profile.email}</p>
            </li>
          )}
          {[
            ["profile", "Edit Profile"],
            ["requirements", "Requirements"],
            ["record", "My Record"],
            ["settings", "Settings"],
            ["login", "Sign Out"],
          ].map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => {
                  if (id === "login" && profile) onSignOut();
                  setOpenMenu("");
                }}
                className="block rounded px-3 py-2 hover:bg-portal-sky"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
