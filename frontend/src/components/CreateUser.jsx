import { Link, useNavigate } from "react-router-dom";
import { createUser, errorMessage } from "../api";
import UserForm from "./UserForm";

function CreateUser() {
    const navigate = useNavigate();

    const handleSubmit = async (user) => {
        try {
            await createUser(user);
        } catch (err) {
            throw new Error(errorMessage(err));
        }
        navigate("/", { state: { toast: `${user.name} was added` } });
    };

    return (
        <div className="narrow">
            <Link to="/" className="back-link">← Back to users</Link>
            <div className="card card-padded">
                <h1>Add user</h1>
                <p className="muted">Create a new person in your directory.</p>
                <UserForm submitLabel="Create user" busyLabel="Creating…" onSubmit={handleSubmit} />
            </div>
        </div>
    );
}

export default CreateUser;
