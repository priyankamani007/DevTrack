import { useState } from "react";
import { loginUser, registerUser } from "../services/api";

function Login({ onAuthenticated, message = "" }) {
    const [isRegistering, setIsRegistering] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();

        if ((isRegistering && !name.trim()) || !email.trim() || !password) {
            setError(isRegistering
                ? "Enter your name, email, and password to continue."
                : "Enter your email and password to continue.");
            return;
        }

        if (isRegistering && password.length < 8) {
            setError("Choose a password with at least 8 characters.");
            return;
        }

        setError("");
        setIsSubmitting(true);

        try {
            const response = isRegistering
                ? await registerUser({ name: name.trim(), email: email.trim(), password })
                : await loginUser({ email: email.trim(), password });
            await onAuthenticated(response.data);
        } catch (requestError) {
            setError(requestError.response?.data?.message || "We couldn't sign you in. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const toggleMode = () => {
        setIsRegistering((currentMode) => !currentMode);
        setError("");
    };

    return (
        <main className="login-page">
            <section className="login-card">
                <div className="login-brand-panel">
                    <div className="login-brand-mark" aria-hidden="true">D</div>
                    <p className="login-eyebrow">YOUR WORKSPACE, IN FOCUS</p>
                    <h1>Make progress<br />feel effortless.</h1>
                    <p className="login-brand-copy">
                        Plan your work, track every task, and celebrate what you finish.
                    </p>
                    <div className="login-orbit login-orbit-one" />
                    <div className="login-orbit login-orbit-two" />
                </div>

                <div className="login-form-panel">
                    <div className="login-form-heading">
                        <span>DEVTRACK WORKSPACE</span>
                        <h2>{isRegistering ? "Create your account" : "Welcome back"}</h2>
                        <p>{isRegistering ? "Set up your account to get started." : "Sign in to continue to your dashboard."}</p>
                    </div>

                    {message && <p className="login-notice" role="status">{message}</p>}

                    <form className="login-form" onSubmit={handleSubmit}>
                        {isRegistering && (
                            <>
                                <label htmlFor="login-name">Name</label>
                                <input
                                    id="login-name"
                                    type="text"
                                    autoComplete="name"
                                    placeholder="Your name"
                                    value={name}
                                    onChange={(event) => setName(event.target.value)}
                                    maxLength={80}
                                    required
                                />
                            </>
                        )}

                        <label htmlFor="login-email">Email address</label>
                        <input
                            id="login-email"
                            type="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                        />

                        <label htmlFor="login-password">Password</label>
                        <input
                            id="login-password"
                            type="password"
                            autoComplete={isRegistering ? "new-password" : "current-password"}
                            placeholder={isRegistering ? "At least 8 characters" : "Enter your password"}
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            minLength={isRegistering ? 8 : undefined}
                            required
                        />

                        {error && <p className="login-error" role="alert">{error}</p>}

                        <button type="submit" className="login-submit" disabled={isSubmitting}>
                            {isSubmitting ? "Please wait..." : isRegistering ? "Create account" : "Login to DevTrack"}
                        </button>
                    </form>

                    <p className="login-toggle-copy">
                        {isRegistering ? "Already have an account?" : "New to DevTrack?"}{" "}
                        <button type="button" className="login-toggle" onClick={toggleMode}>
                            {isRegistering ? "Sign in" : "Create an account"}
                        </button>
                    </p>
                </div>
            </section>
        </main>
    );
}

export default Login;
