import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { deleteUser, errorMessage, getUsers } from "../api";
import Avatar from "./Avatar";
import ConfirmDialog from "./ConfirmDialog";

const dateFmt = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", year: "numeric" });

function Users() {
    const { showToast } = useOutletContext();
    const [users, setUsers] = useState([]);
    const [status, setStatus] = useState("loading"); // loading | ready | error
    const [error, setError] = useState("");
    const [query, setQuery] = useState("");
    const [pendingDelete, setPendingDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const load = useCallback(async () => {
        setStatus("loading");
        try {
            setUsers(await getUsers());
            setStatus("ready");
        } catch (err) {
            setError(errorMessage(err));
            setStatus("error");
        }
    }, []);

    useEffect(() => { load(); }, [load]);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return users;
        return users.filter((u) =>
            (u.name || "").toLowerCase().includes(q) ||
            (u.email || "").toLowerCase().includes(q)
        );
    }, [users, query]);

    const confirmDelete = async () => {
        setDeleting(true);
        try {
            await deleteUser(pendingDelete._id);
            setUsers((prev) => prev.filter((u) => u._id !== pendingDelete._id));
            showToast(`${pendingDelete.name || "User"} was deleted`);
            setPendingDelete(null);
        } catch (err) {
            showToast(errorMessage(err));
        } finally {
            setDeleting(false);
        }
    };

    const cancelDelete = useCallback(() => {
        if (!deleting) setPendingDelete(null);
    }, [deleting]);

    return (
        <>
            <div className="page-header">
                <div>
                    <h1>Users</h1>
                    <p className="muted">
                        {status === "ready"
                            ? `${users.length} ${users.length === 1 ? "person" : "people"} in your directory`
                            : "Manage the people in your directory"}
                    </p>
                </div>
                <Link to="/create" className="btn btn-primary">
                    <PlusIcon /> Add user
                </Link>
            </div>

            <section className="card">
                <div className="card-toolbar">
                    <div className="search">
                        <SearchIcon />
                        <input
                            type="search"
                            placeholder="Search by name or email"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            aria-label="Search users"
                        />
                    </div>
                </div>

                {status === "loading" && <SkeletonRows />}

                {status === "error" && (
                    <div className="state">
                        <div className="state-icon state-icon-error">!</div>
                        <h3>Couldn't load users</h3>
                        <p className="muted">{error}</p>
                        <button className="btn btn-secondary" onClick={load}>Try again</button>
                    </div>
                )}

                {status === "ready" && users.length === 0 && (
                    <div className="state">
                        <div className="state-icon">+</div>
                        <h3>No users yet</h3>
                        <p className="muted">Add your first user to get started.</p>
                        <Link to="/create" className="btn btn-primary">Add user</Link>
                    </div>
                )}

                {status === "ready" && users.length > 0 && filtered.length === 0 && (
                    <div className="state">
                        <h3>No matches</h3>
                        <p className="muted">No users match “{query}”.</p>
                        <button className="btn btn-secondary" onClick={() => setQuery("")}>Clear search</button>
                    </div>
                )}

                {status === "ready" && filtered.length > 0 && (
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Age</th>
                                <th>Joined</th>
                                <th className="col-actions"><span className="sr-only">Actions</span></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((user) => (
                                <tr key={user._id}>
                                    <td>
                                        <div className="user-cell">
                                            <Avatar name={user.name || user.email} />
                                            <div className="user-meta">
                                                <span className="user-name">{user.name || "Unnamed"}</span>
                                                <span className="user-email">{user.email}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td data-label="Age">{user.age ?? "—"}</td>
                                    <td data-label="Joined" className="muted">
                                        {user.createdAt ? dateFmt.format(new Date(user.createdAt)) : "—"}
                                    </td>
                                    <td className="col-actions">
                                        <div className="row-actions">
                                            <Link to={`/edit/${user._id}`} className="btn btn-ghost btn-sm">Edit</Link>
                                            <button className="btn btn-ghost-danger btn-sm" onClick={() => setPendingDelete(user)}>
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </section>

            {pendingDelete && (
                <ConfirmDialog
                    title="Delete user?"
                    message={<>This will permanently remove <strong>{pendingDelete.name || pendingDelete.email}</strong>. This can't be undone.</>}
                    confirmLabel="Delete"
                    busy={deleting}
                    onConfirm={confirmDelete}
                    onCancel={cancelDelete}
                />
            )}
        </>
    );
}

function SkeletonRows() {
    return (
        <div className="skeleton-list" aria-busy="true" aria-label="Loading users">
            {Array.from({ length: 4 }).map((_, i) => (
                <div className="skeleton-row" key={i}>
                    <div className="skeleton skeleton-avatar" />
                    <div className="skeleton-lines">
                        <div className="skeleton" style={{ width: "40%" }} />
                        <div className="skeleton" style={{ width: "60%" }} />
                    </div>
                </div>
            ))}
        </div>
    );
}

const PlusIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
        <path d="M12 5v14M5 12h14" />
    </svg>
);

const SearchIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
    </svg>
);

export default Users;
