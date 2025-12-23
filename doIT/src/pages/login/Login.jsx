import React, { useState } from "react";
import styles from "./login.module.css";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);
    const [msg, setMsg] = useState({ type: "", text: "" });
    const [errors, setErrors] = useState({});

    const navigate = useNavigate();

    const validate = (values) => {
        const e = {};
        if (!values.email.trim()) e.email = "Email is required.";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
            e.email = "Enter a valid email.";
        if (!values.password) e.password = "Password is required.";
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
            const res = await fetch("http://localhost:8080/api/user/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username: form.email,
                    password: form.password,
                }),
            });

            if (!res.ok) {
                const errBody = await res.json().catch(() => ({}));
                throw new Error(errBody.message || "Login failed");
            }

            setMsg({ type: "success", text: "Login successful!" });
            navigate('/todo');
        } catch (err) {
            setMsg({ type: "error", text: err.message });
        } finally {
            setLoading(false);
        }
    };

    const inputClass = (field) =>
        `${styles.input} ${errors[field] ? styles.inputErr : ""}`;

    return (
        <div className={styles.loginContainer}>
            <form onSubmit={handleSubmit} className={styles.loginForm}>
                <h2 className={styles.loginTitle}>Welcome back</h2>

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
                        type="password"
                        value={form.password}
                        onChange={handleChange}
                        className={inputClass("password")}
                        placeholder="Your password"
                        autoComplete="current-password"
                    />
                    {errors.password && (
                        <div className={styles.errorText}>{errors.password}</div>
                    )}
                </label>

                <p className={styles.noAccount}>
                    Don't have an account? <a href="/register">Sign Up</a>
                </p>

                <button type="submit" disabled={loading} className={styles.button}
                onKeyDown={(e) => {
                if (e.key === "Enter") handleSubmit;
              }}
                
                >
                    {loading ? "Logging in..." : "Login"}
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
