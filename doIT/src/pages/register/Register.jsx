import React, { use, useState,  } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./register.module.css";

export default function Register() {
    const [form, setForm] = useState({
        fullName: "",
        email: "",
        password: "",
        confirm: "",
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [msg, setMsg] = useState({ type: "", text: "" });
    const [errors, setErrors] = useState({});

    const navigate = useNavigate();

    const validate = (values) => {
        const e = {};
        if (!values.fullName.trim()) e.fullName = "Full name is required.";
        if (!values.email.trim()) e.email = "Email is required.";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
            e.email = "Enter a valid email.";
        if (!values.password) e.password = "Password is required.";
        else if (values.password.length < 6)
            e.password = "Password must be at least 6 characters.";
        if (values.confirm !== values.password)
            e.confirm = "Passwords do not match.";
        return e;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((s) => ({ ...s, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: undefined }));
        setMsg({ type: "", text: "" });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validation = validate(form);
        setErrors(validation);
        if (Object.keys(validation).length) return;

        setLoading(true);

        try {
            const res = await fetch("http://localhost:8080/api/user/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username: form.email,
                    email: form.email,
                    password: form.password,
                }),
            });

            if (!res.ok) {
                const errBody = await res.json().catch(() => ({}));
                throw new Error(errBody.message || "Registration failed");
            }

            setMsg({ type: "success", text: "Registration successful! Redirecting..." });
            setForm({ fullName: "", email: "", password: "", confirm: "" });
            setTimeout(() => navigate('/login'), 1000);

        } catch (err) {
            setMsg({ type: "error", text: err.message });
        } finally {
            setLoading(false);
        }
    };

    const inputClass = (field) =>
        `${styles.input} ${errors[field] ? styles.inputErr : ""}`;

    return (
        <div className={styles.registerContainer}>
            <form onSubmit={handleSubmit} className={styles.registerForm} noValidate>
                <h2 className={styles.registerTitle}>Create an account</h2>

                <label className={styles.label}>
                    Full name
                    <input
                        name="fullName"
                        value={form.fullName}
                        onChange={handleChange}
                        className={inputClass("fullName")}
                        placeholder="Jane Doe"
                        autoComplete="name"
                    />
                    {errors.fullName && <div className={styles.errorText}>{errors.fullName}</div>}
                </label>

                <label className={styles.label}>
                    Email
                    <input
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className={inputClass("email")}
                        placeholder="you@example.com"
                        autoComplete="email"
                    />
                    {errors.email && <div className={styles.errorText}>{errors.email}</div>}
                </label>

                <label className={styles.label}>
                    Password
                    <input
                        name="password"
                        type={showPassword ? "text" : "password"}
                        value={form.password}
                        onChange={handleChange}
                        className={inputClass("password")}
                        placeholder="At least 6 characters"
                        autoComplete="new-password"
                    />
                    {errors.password && <div className={styles.errorText}>{errors.password}</div>}
                </label>

                <label className={styles.label}>
                    Confirm Password
                    <input
                        name="confirm"
                        type={showPassword ? "text" : "password"}
                        value={form.confirm}
                        onChange={handleChange}
                        className={inputClass("confirm")}
                        placeholder="Re-enter your password"
                        autoComplete="new-password"
                    />
                    {errors.confirm && <div className={styles.errorText}>{errors.confirm}</div>}
                </label>

                <div className={styles.row}>
                    <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                        <input
                            type="checkbox"
                            checked={showPassword}
                            onChange={() => setShowPassword((s) => !s)}
                        />
                        Show password
                    </label>
                </div>

                <p className={styles.link}>
                    Already have an account? <a href="/login">Login</a>
                </p>

                <button
                    type="submit"
                    disabled={loading}
                    className={styles.button}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") handleSubmit;
                    }}
                >
                    {loading ? "Creating..." : "Create account"}
                </button>

                {msg.text && (
                    <div
                        className={styles.msg}
                        style={{
                            backgroundColor: msg.type === "error" ? "#ffe6e6" : "#e6ffed",
                            color: msg.type === "error" ? "#900" : "#060",
                        }}
                    >
                        {msg.text}
                    </div>
                )}
            </form>
        </div>
    );
}
