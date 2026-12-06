import { useEffect, useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";

function Layout() {
    const location = useLocation();
    const navigate = useNavigate();
    const [toast, setToast] = useState(null);

    // Pages pass { toast: "..." } in navigation state to show a confirmation.
    useEffect(() => {
        if (location.state?.toast) {
            setToast({ text: location.state.toast, key: Date.now() });
            navigate(location.pathname, { replace: true, state: null });
        }
    }, [location, navigate]);

    useEffect(() => {
        if (!toast) return;
        const t = setTimeout(() => setToast(null), 3000);
        return () => clearTimeout(t);
    }, [toast]);

    return (
        <div className="app">
            <header className="topbar">
                <div className="container topbar-inner">
                    <Link to="/" className="brand">
                        <span className="brand-mark" aria-hidden="true">U</span>
                        <span>Userbase</span>
                    </Link>
                    <nav className="topnav">
                        <Link to="/" className={location.pathname === "/" ? "active" : ""}>Users</Link>
                    </nav>
                </div>
            </header>

            <main className="container main">
                <Outlet context={{ showToast: (text) => setToast({ text, key: Date.now() }) }} />
            </main>

            {toast && (
                <div className="toast" role="status" key={toast.key}>
                    <span className="toast-dot" aria-hidden="true" />
                    {toast.text}
                </div>
            )}
        </div>
    );
}

export default Layout;
