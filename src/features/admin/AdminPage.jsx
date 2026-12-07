import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate, useParams } from "react-router-dom";
import { AdminProvider, useAdmin } from "./AdminContext.jsx";
import { labels, navGroups } from "./config.js";
import {
  Approvals,
  Avatar,
  ConfirmDialog,
  ContentLibrary,
  ContactSettings,
  Dashboard,
  Employees,
  Profile,
  ResourceList,
  Submissions,
  VisibilitySettings,
} from "./AdminViews.jsx";
import ResourceEditor from "./ResourceEditor.jsx";

function AdminIcon({ name }) {
  const shapes = {
    dashboard: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
    projects: <><path d="m12 3 8.5 4.7v8.6L12 21l-8.5-4.7V7.7L12 3Z" /><path d="m3.8 7.8 8.2 4.6 8.2-4.6M12 12.4V21" /></>,
    blogs: <><path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H20v17H7.5A2.5 2.5 0 0 0 5 21.5v-17Z" /><path d="M5 5v16M9 7h7M9 11h7" /></>,
    insights: <><path d="M3 3v18h18" /><path d="m7 14 4-4 3 3 6-7" /><path d="M16 6h4v4" /></>,
    clients: <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2" /></>,
    team: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-1.5A4.5 4.5 0 0 1 7.5 14h3a4.5 4.5 0 0 1 4.5 4.5V20M16 5.3a3 3 0 0 1 0 5.4M17 14.2a4.5 4.5 0 0 1 4 4.3V20" /></>,
    testimonials: <><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H7l-4 2v-6.2a7.5 7.5 0 1 1 17-3.3Z" /><path d="M8 11h.01M12 11h.01M16 11h.01" /></>,
    contactPage: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
    stats: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
    mapLocations: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    whatWeDoServices: <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2" /></>,
    sections: <><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="5" rx="1.5" /><rect x="13" y="10" width="8" height="11" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /></>,
    profile: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    approvals: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16.5 9" /></>,
    admins: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-1.5A4.5 4.5 0 0 1 7.5 14h3a4.5 4.5 0 0 1 4.5 4.5V20M16 8h5M18.5 5.5v5" /></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
    collapse: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M9 3v18M15 9l-3 3 3 3" /></>,
    expand: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M9 3v18M13 9l3 3-3 3" /></>,
    more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
    contact: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    website: <><path d="M14 3h7v7M21 3 11 13" /><path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6" /></>,
    logout: <><path d="M10 17l5-5-5-5M15 12H3" /><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" /></>,
  };
  return (
    <svg className="admin-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {shapes[name] || shapes.sections}
    </svg>
  );
}

export default function AdminPage() {
  return (
    <AdminProvider>
      <AdminScreen />
    </AdminProvider>
  );
}
function Login() {
  const { login, loading, error } = useAdmin(),
    [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [show, setShow] = useState(false);
  return (
    <div className="login" id="login">
      <form
        className="login-card"
        id="loginForm"
        onSubmit={(event) => {
          event.preventDefault();
          login(email, password);
        }}
      >
        <div className="login-brand">
          <span className="login-brand-name">
            Sakin<span>.zo</span>
          </span>
        </div>
        <h1>Welcome back</h1>
        <p>Sign in to securely manage your website.</p>
        <div className="field">
          <label htmlFor="loginEmail">Email address</label>
          <input
            id="loginEmail"
            type="email"
            name="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="username"
            placeholder="admin@sakinzo.local"
          />
        </div>
        <div className="field">
          <label htmlFor="loginPassword">Password</label>
          <div className="password-wrap">
            <input
              id="loginPassword"
              name="password"
              type={show ? "text" : "password"}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              placeholder="Enter your password"
            />
            <button
              className="password-eye"
              type="button"
              aria-label={show ? "Hide password" : "Show password"}
              onClick={() => setShow((value) => !value)}
            >
              {show ? "◉" : "◎"}
            </button>
          </div>
        </div>
        {error && (
          <div className="login-error show" id="loginError" role="alert">
            {error}
          </div>
        )}
        <button
          className="btn primary"
          id="loginButton"
          style={{ width: "100%", padding: 13 }}
          disabled={loading}
        >
          {loading ? "Signing in…" : "Sign in securely"}
        </button>
        <Link to="/" className="admin-home-link">
          ← Return to website
        </Link>
      </form>
    </div>
  );
}
function useAdminPwa() {
  const [install, setInstall] = useState(null),
    [standalone, setStandalone] = useState(
      () => window.matchMedia("(display-mode: standalone)").matches,
    );
  useEffect(() => {
    const prompt = (event) => {
        event.preventDefault();
        setInstall(event);
      },
      installed = () => {
        setInstall(null);
        setStandalone(true);
      };
    window.addEventListener("beforeinstallprompt", prompt);
    window.addEventListener("appinstalled", installed);
    if (import.meta.env.PROD && "serviceWorker" in navigator)
      navigator.serviceWorker
        .register(`${import.meta.env.BASE_URL}admin-sw.js`)
        .catch(() => {});
    return () => {
      window.removeEventListener("beforeinstallprompt", prompt);
      window.removeEventListener("appinstalled", installed);
    };
  }, []);
  return {
    available: Boolean(install) && !standalone,
    install: async () => {
      await install?.prompt();
      await install?.userChoice;
      setInstall(null);
    },
  };
}
function AdminScreen() {
  const admin = useAdmin(),
    {
      token,
      user,
      data,
      loading,
      error,
      notice,
      synced,
      logout,
      refresh,
      setEditing,
      canView,
    } = admin;
  const params = useParams(),
    { section = "dashboard" } = params,
    navigate = useNavigate(),
    [collapsed, setCollapsed] = useState(
      () => localStorage.getItem("sakinzo_admin_sidebar_collapsed") === "true",
    ),
    [theme, setTheme] = useState(
      () => localStorage.getItem("sakinzo_admin_theme") || "dark",
    ),
    [more, setMore] = useState(false),
    [query, setQuery] = useState(""),
    [searchOpen, setSearchOpen] = useState(false);
  const search = useRef(null),
    pwa = useAdminPwa();
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("sakinzo_admin_theme", theme);
    } catch {}
    return () => {
      delete document.documentElement.dataset.theme;
    };
  }, [theme]);
  useEffect(() => {
    try {
      localStorage.setItem(
        "sakinzo_admin_sidebar_collapsed",
        String(collapsed),
      );
    } catch {}
  }, [collapsed]);
  useEffect(() => {
    setMore(false);
    setSearchOpen(false);
  }, [section]);
  useEffect(() => {
    const close = (event) => {
      if (!search.current?.contains(event.target)) setSearchOpen(false);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);
  useEffect(() => {
    if (user && !params.section && !canView("dashboard")) {
      const first = navGroups.flatMap(([, keys]) => keys).find(canView);
      if (first) navigate("/admin/" + first, { replace: true });
    }
  }, [user?.id, params.section]);
  if (!token) return <Login />;
  if (!user || !synced)
    return (
      <main className="admin-startup">
        <div
          className="admin-startup-card"
          role={error && !loading ? "alert" : "status"}
        >
          <div className="login-brand-name">
            Sakin<span>.zo</span>
          </div>
          {loading && (
            <span className="admin-startup-spinner" aria-hidden="true" />
          )}
          <h1>
            {error && !loading
              ? "Couldn't open the admin console"
              : "Opening admin console"}
          </h1>
          <p>
            {error && !loading
              ? error
              : "Connecting securely and loading your workspace. This can take a moment if the server is starting."}
          </p>
          <div className="admin-startup-actions">
            {error && !loading && (
              <button
                type="button"
                className="btn primary"
                onClick={() => refresh()}
              >
                Try again
              </button>
            )}
            <button type="button" className="btn secondary" onClick={logout}>
              Sign out
            </button>
          </div>
        </div>
      </main>
    );
  const groups = navGroups
    .map(([label, keys]) => [
      label,
      keys.filter((key) =>
        key === "blogs"
          ? canView("blogs") || canView("insights")
          : key === "insights"
            ? false
            : canView(key),
      ),
    ])
    .filter(([, keys]) => keys.length);
  const allowed = canView(section),
    matches = query.trim()
      ? Object.entries(data)
          .filter(([key, value]) => Array.isArray(value) && canView(key))
          .flatMap(([type, rows]) =>
            rows
              .filter((row) =>
                [
                  row.title,
                  row.name,
                  row.label,
                  row.email,
                  row.category,
                  row.desc,
                  row.employeeId,
                ]
                  .filter(Boolean)
                  .join(" ")
                  .toLowerCase()
                  .includes(query.toLowerCase()),
              )
              .map((item) => ({ type, item })),
          )
          .slice(0, 8)
      : [];
  const openSearch = ({ type, item }) => {
    navigate(`/admin/${type === "contactOffices" ? "contactPage" : type}`);
    if (
      !["submissions", "approvals", "sections", "whatWeDoServices"].includes(
        type,
      )
    )
      setEditing({ type, item });
    setQuery("");
    setSearchOpen(false);
  };
  const render = () => {
    if (!allowed)
      return (
        <div className="empty" role="alert">
          You do not have access to this section.
        </div>
      );
    switch (section) {
      case "dashboard":
        return <Dashboard />;
      case "blogs":
      case "insights":
        return (
          <ContentLibrary
            activeType={section}
            onSelect={(type) => navigate(`/admin/${type}`)}
          />
        );
      case "admins":
        return <Employees />;
      case "approvals":
        return <Approvals />;
      case "profile":
        return <Profile />;
      case "contactPage":
        return <ContactSettings />;
      case "sections":
        return <VisibilitySettings />;
      case "whatWeDoServices":
        return <VisibilitySettings services />;
      case "submissions":
        return <Submissions />;
      default:
        return [
          "projects",
          "blogs",
          "insights",
          "clients",
          "team",
          "testimonials",
          "stats",
          "mapLocations",
          "contactOffices",
        ].includes(section) ? (
          <ResourceList type={section} />
        ) : (
          <div className="empty">Section not found.</div>
        );
    }
  };
  return (
    <div className={`layout${collapsed ? " sidebar-collapsed" : ""}`} id="app">
      <aside className="sidebar" aria-label="Admin sidebar">
        <div className="brand">
          <Link to="/" className="brand-name">
            Sakin<span>.zo</span>
          </Link>
          <small>ADMIN CONSOLE</small>
          <button
            type="button"
            className="btn secondary brand-close"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => setCollapsed((value) => !value)}
          >
            <AdminIcon name={collapsed ? "expand" : "collapse"} />
          </button>
        </div>
        <nav className="nav" id="nav" aria-label="Admin navigation">
          {groups.map(([label, keys]) => (
            <div className="nav-group" key={label}>
              <div className="nav-group-label">{label}</div>
              {keys.map((key) => (
                <NavLink
                  key={key}
                  to={key === "blogs" && !canView("blogs") ? "/admin/insights" : `/admin/${key}`}
                  className={({ isActive }) =>
                    isActive || section === key ? "active" : ""
                  }
                  data-page={key}
                  title={key === "blogs" ? "Blogs & Insights" : labels[key]}
                  aria-label={key === "blogs" ? "Blogs and Insights" : labels[key]}
                >
                  <AdminIcon name={key} />
                  <span className="nav-link-label">{key === "blogs" ? "Blogs & Insights" : labels[key]}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidefoot">
          <Link to="/" className="btn secondary" aria-label="Preview site" title="Preview site">
            <AdminIcon name="website" />
            <span>Preview Site</span>
          </Link>
          <button type="button" className="btn danger" onClick={logout} aria-label="Logout" title="Logout">
            <AdminIcon name="logout" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
      <main className="main">
        <header className="topbar">
          <div className="topbar-title">
            <button
              className="btn secondary sidebar-toggle"
              type="button"
              aria-label="Toggle sidebar"
              onClick={() => setCollapsed((value) => !value)}
            >
              <AdminIcon name="menu" />
            </button>
            <h2 id="pageTitle">{["blogs", "insights"].includes(section) ? "Blogs & Insights" : labels[section] || section}</h2>
          </div>
          <div className="topbar-actions">
            <div className="global-search" ref={search}>
              <input
                id="globalSearch"
                aria-label="Search admin content"
                type="search"
                autoComplete="off"
                value={query}
                placeholder="Search anything…"
                onChange={(event) => {
                  setQuery(event.target.value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") setSearchOpen(false);
                  if (event.key === "Enter" && matches[0]) {
                    event.preventDefault();
                    openSearch(matches[0]);
                  }
                }}
              />
              {searchOpen && query && (
                <div className="search-results open" id="searchResults">
                  {matches.length ? (
                    matches.map(({ type, item }) => (
                      <button
                        type="button"
                        key={`${type}-${item._id}`}
                        onClick={() => openSearch({ type, item })}
                      >
                        <strong>{item.title || item.name || item.label}</strong>
                        <small>{labels[type]}</small>
                      </button>
                    ))
                  ) : (
                    <p>No matching content.</p>
                  )}
                </div>
              )}
            </div>
            <button
              className="btn secondary theme-toggle"
              id="themeToggle"
              type="button"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              onClick={() =>
                setTheme((value) => (value === "dark" ? "light" : "dark"))
              }
            >
              {theme === "dark" ? "☀" : "☾"}
            </button>
            <div className="topbar-user" id="topbarUser">
              <Avatar user={user} className="topbar-avatar" />
              <div>
                <strong>{user.name}</strong>
                <span>
                  {user.email} · {user.role}
                </span>
              </div>
            </div>
            <span className="sync-status" id="syncStatus">
              ●{" "}
              {synced
                ? `Live · ${synced.toLocaleTimeString("en", { hour: "2-digit", minute: "2-digit" })}`
                : "Connecting…"}
            </span>
            {pwa.available && (
              <button
                type="button"
                className="btn secondary install-app-btn"
                id="adminInstallButton"
                onClick={pwa.install}
              >
                Install app
              </button>
            )}
            <button
              type="button"
              className="btn green"
              onClick={() => refresh()}
              disabled={loading}
            >
              Refresh
            </button>
          </div>
        </header>
        <div className="content" id="pages">
          {error && (
            <div role="alert" className="form-error">
              {error}
              <button
                type="button"
                className="btn secondary"
                onClick={() => refresh()}
              >
                Retry
              </button>
            </div>
          )}
          {render()}
        </div>
      </main>
      <nav
        className="bottom-nav"
        id="bottomNav"
        aria-label="Mobile admin navigation"
      >
        {["dashboard", "projects", "blogs", "contactPage"]
          .filter((key) => key === "blogs" ? canView("blogs") || canView("insights") : canView(key))
          .map((key) => (
            <NavLink
              key={key}
              to={key === "blogs" && !canView("blogs") ? "/admin/insights" : `/admin/${key}`}
              data-page={key}
              className={section === key ? "active" : ""}
            >
              <AdminIcon name={key === "contactPage" ? "contact" : key} />
              <span aria-hidden="true">
                {
                  {
                    dashboard: "⌂",
                    projects: "▣",
                    blogs: "▤",
                    contactPage: "✉",
                  }[key]
                }
              </span>
              {key === "dashboard"
                ? "Home"
                : key === "blogs"
                  ? "Content"
                  : key === "contactPage"
                  ? "Contact"
                  : labels[key]}
            </NavLink>
          ))}
        <button
          type="button"
          className={more ? "active" : ""}
          aria-expanded={more}
          onClick={() => setMore((value) => !value)}
        >
          <AdminIcon name="more" />
          More
        </button>
      </nav>
      {more && (
        <div className="mobile-more-panel open" id="mobileMorePanel">
          {groups
            .flatMap(([, keys]) => keys)
            .map((key) => (
              <Link key={key} to={key === "blogs" && !canView("blogs") ? "/admin/insights" : `/admin/${key}`}>
                {key === "blogs" ? "Blogs & Insights" : labels[key]}
              </Link>
            ))}
          <button type="button" onClick={logout}>
            Logout
          </button>
        </div>
      )}
      <ResourceEditor />
      <ConfirmDialog />
      {notice && (
        <div className="notif show" id="notif" role="status">
          {notice}
        </div>
      )}
    </div>
  );
}
