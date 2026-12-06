import { useState } from "react";
import { Link } from "react-router-dom";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ name, email, age }) {
    const errors = {};
    if (!name.trim()) errors.name = "Name is required.";
    if (!email.trim()) errors.email = "Email is required.";
    else if (!EMAIL_RE.test(email.trim())) errors.email = "Enter a valid email address.";
    if (age !== "") {
        const n = Number(age);
        if (!Number.isInteger(n) || n < 0 || n > 150) errors.age = "Age must be a whole number between 0 and 150.";
    }
    return errors;
}

/**
 * Shared form used by Create and Update pages.
 * onSubmit receives { name, email, age } and should return a promise;
 * a rejected promise's message is shown at the top of the form.
 */
function UserForm({ initialValues, submitLabel, busyLabel, onSubmit }) {
    const [values, setValues] = useState({
        name: initialValues?.name ?? "",
        email: initialValues?.email ?? "",
        age: initialValues?.age != null ? String(initialValues.age) : "",
    });
    const [errors, setErrors] = useState({});
    const [formError, setFormError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const set = (field) => (e) => {
        setValues((v) => ({ ...v, [field]: e.target.value }));
        if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const found = validate(values);
        setErrors(found);
        if (Object.keys(found).length) return;

        setSubmitting(true);
        setFormError("");
        try {
            await onSubmit({
                name: values.name.trim(),
                email: values.email.trim(),
                age: values.age === "" ? null : Number(values.age),
            });
        } catch (err) {
            setFormError(err.message);
            setSubmitting(false);
        }
    };

    return (
        <form className="form" onSubmit={handleSubmit} noValidate>
            {formError && <div className="alert" role="alert">{formError}</div>}

            <Field id="name" label="Full name" error={errors.name}>
                <input id="name" type="text" placeholder="Jane Doe" autoComplete="name"
                    value={values.name} onChange={set("name")} autoFocus />
            </Field>

            <Field id="email" label="Email address" error={errors.email}>
                <input id="email" type="email" placeholder="jane@example.com" autoComplete="email"
                    value={values.email} onChange={set("email")} />
            </Field>

            <Field id="age" label="Age" hint="Optional" error={errors.age}>
                <input id="age" type="number" inputMode="numeric" min="0" max="150" placeholder="30"
                    value={values.age} onChange={set("age")} />
            </Field>

            <div className="form-actions">
                <Link to="/" className="btn btn-secondary">Cancel</Link>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                    {submitting ? busyLabel : submitLabel}
                </button>
            </div>
        </form>
    );
}

function Field({ id, label, hint, error, children }) {
    return (
        <div className={`field${error ? " has-error" : ""}`}>
            <label htmlFor={id}>
                {label}
                {hint && <span className="field-hint">{hint}</span>}
            </label>
            {children}
            {error && <p className="field-error">{error}</p>}
        </div>
    );
}

export default UserForm;
