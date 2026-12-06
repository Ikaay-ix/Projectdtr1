import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { errorMessage, getUser, updateUser } from "../api";
import UserForm from "./UserForm";
import Avatar from "./Avatar";

function UpdateUser() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;
        getUser(id)
            .then((data) => {
                if (cancelled) return;
                if (!data) setError("This user doesn't exist or was deleted.");
                else setUser(data);
            })
            .catch((err) => !cancelled && setError(errorMessage(err)));
        return () => { cancelled = true; };
    }, [id]);

    const handleSubmit = async (values) => {
        try {
            await updateUser(id, values);
        } catch (err) {
            throw new Error(errorMessage(err));
        }
        navigate("/", { state: { toast: `${values.name} was updated` } });
    };

    return (
        <div className="narrow">
            <Link to="/" className="back-link">← Back to users</Link>
            <div className="card card-padded">
                {error ? (
                    <div className="state">
                        <div className="state-icon state-icon-error">!</div>
                        <h3>Couldn't load this user</h3>
                        <p className="muted">{error}</p>
                        <Link to="/" className="btn btn-secondary">Back to users</Link>
                    </div>
                ) : !user ? (
                    <div className="skeleton-form" aria-busy="true">
                        <div className="skeleton" style={{ width: "40%", height: 24 }} />
                        <div className="skeleton" style={{ height: 40 }} />
                        <div className="skeleton" style={{ height: 40 }} />
                        <div className="skeleton" style={{ height: 40 }} />
                    </div>
                ) : (
                    <>
                        <div className="form-heading">
                            <Avatar name={user.name || user.email} size={48} />
                            <div>
                                <h1>Edit user</h1>
                                <p className="muted">{user.email}</p>
                            </div>
                        </div>
                        <UserForm
                            initialValues={user}
                            submitLabel="Save changes"
                            busyLabel="Saving…"
                            onSubmit={handleSubmit}
                        />
                    </>
                )}
            </div>
        </div>
    );
}

export default UpdateUser;
