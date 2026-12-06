import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div className="card card-padded narrow">
            <div className="state">
                <div className="state-icon">?</div>
                <h3>Page not found</h3>
                <p className="muted">The page you're looking for doesn't exist.</p>
                <Link to="/" className="btn btn-primary">Go to users</Link>
            </div>
        </div>
    );
}

export default NotFound;
