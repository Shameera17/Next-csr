"use client";

import { useRouter } from "next/navigation";
import { SubmitEventHandler, useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password, rememberMe }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Login failed");
        setIsLoading(false);
        return;
      }

      // Store token in localStorage
      localStorage.setItem("authToken", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // Redirect to dashboard
      router.push("/dashboard");
    } catch {
      setError("Network error. Please try again.");
      setIsLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ padding: "16px" }}
    >
      {/* Subtle Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-40">
        <div
          className="absolute w-[40%] h-[40%] rounded-full opacity-20 bg-secondary-container"
          style={{ top: "-10%", left: "-10%", filter: "blur(120px)" }}
        />
        <div
          className="absolute w-[40%] h-[40%] rounded-full opacity-10 bg-primary-container"
          style={{ bottom: "-10%", right: "-10%", filter: "blur(120px)" }}
        />
      </div>

      {/* Login Container */}
      <main className="relative z-10 w-full max-w-[440px]">
        {/* Brand Identity */}
        <div className="text-center" style={{ marginBottom: "24px" }}>
          <div
            className="inline-flex items-center justify-center rounded-lg bg-primary"
            style={{ width: "48px", height: "48px", marginBottom: "8px" }}
          >
            <svg
              className="w-7 h-7 text-on-primary"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
            </svg>
          </div>
          <h1 className="headline-lg tracking-tight text-on-background">
            FinClarity
          </h1>
          <p
            className="body-lg text-on-surface-variant"
            style={{ marginTop: "4px" }}
          >
            Welcome back. Achieve financial calm.
          </p>
        </div>

        {/* Login Card */}
        <div className="card-elevated">
          <form
            className="flex flex-col"
            style={{ gap: "16px" }}
            onSubmit={handleSubmit}
          >
            {/* Error Message */}
            {error && (
              <div
                className="bg-error-container text-error rounded-lg body-sm"
                style={{ padding: "12px 16px" }}
              >
                {error}
              </div>
            )}

            {/* Email Field */}
            <div className="flex flex-col" style={{ gap: "4px" }}>
              <label
                className="label-md text-on-surface-variant"
                htmlFor="email"
              >
                EMAIL ADDRESS
              </label>
              <div className="relative">
                <input
                  className="w-full bg-surface border border-outline-variant rounded-lg body-lg text-on-surface focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary focus:ring-opacity-15 transition-all"
                  id="email"
                  placeholder="alex@finclarity.com"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ padding: "12px 16px" }}
                />
              </div>
              <p
                className="body-sm text-on-surface-variant"
                style={{ fontSize: "11px", marginTop: "4px" }}
              >
                Try: alex@finclarity.com / password123
              </p>
            </div>

            {/* Password Field */}
            <div className="flex flex-col" style={{ gap: "4px" }}>
              <div className="flex justify-between items-center">
                <label
                  className="label-md text-on-surface-variant"
                  htmlFor="password"
                >
                  PASSWORD
                </label>
                <a
                  className="label-md text-secondary transition-colors cursor-pointer hover:underline"
                  href="#"
                >
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <input
                  className="w-full bg-surface border border-outline-variant rounded-lg body-lg text-on-surface focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary focus:ring-opacity-15 transition-all"
                  id="password"
                  placeholder="••••••••"
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ padding: "12px 16px" }}
                />
                <button
                  className="absolute top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors"
                  type="button"
                  onClick={togglePasswordVisibility}
                  style={{ right: "12px" }}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {showPassword ? (
                      <path d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    ) : (
                      <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    )}
                  </svg>
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center">
              <input
                className="w-4 h-4 rounded cursor-pointer accent-secondary border-outline-variant"
                id="remember"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <label
                className="body-sm text-on-surface-variant cursor-pointer"
                htmlFor="remember"
                style={{ marginLeft: "8px" }}
              >
                Remember me for 30 days
              </label>
            </div>

            {/* Primary CTA */}
            <button
              className="w-full bg-primary text-on-primary rounded-lg headline-md hover:opacity-90 active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              type="submit"
              disabled={isLoading}
              style={{ padding: "12px 0" }}
            >
              {isLoading ? (
                <svg
                  className="animate-spin h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    fill="currentColor"
                  ></path>
                </svg>
              ) : (
                "Sign In"
              )}
            </button>

            {/* Divider */}
            <div
              className="relative flex items-center"
              style={{ padding: "4px 0" }}
            >
              <div className="grow border-t border-outline-variant"></div>
              <span
                className="shrink label-md text-on-surface-variant"
                style={{ margin: "0 16px" }}
              >
                OR CONTINUE WITH
              </span>
              <div className="grow border-t border-outline-variant"></div>
            </div>

            {/* Social Logins */}
            <div className="grid grid-cols-2" style={{ gap: "16px" }}>
              <button
                className="flex items-center justify-center border border-outline-variant rounded-lg body-sm text-on-surface bg-transparent transition-colors hover:opacity-80"
                type="button"
                style={{ gap: "8px", padding: "12px 16px" }}
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                Google
              </button>
              <button
                className="flex items-center justify-center border border-outline-variant rounded-lg body-sm text-on-surface bg-transparent transition-colors hover:opacity-80"
                type="button"
                style={{ gap: "8px", padding: "12px 16px" }}
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                </svg>
                Apple
              </button>
            </div>
          </form>
        </div>

        {/* Footer Link */}
        <p
          className="text-center body-sm text-on-surface-variant"
          style={{ marginTop: "24px" }}
        >
          Don&apos;t have an account?
          <a
            className="label-md text-secondary cursor-pointer hover:underline"
            href="#"
            style={{ marginLeft: "4px" }}
          >
            Create an account
          </a>
        </p>

        {/* Security Footer */}
        <div
          className="flex items-center justify-center opacity-40"
          style={{ marginTop: "48px", gap: "8px" }}
        >
          <svg
            className="w-3.5 h-3.5"
            fill="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />
          </svg>
          <span className="label-md uppercase tracking-widest">
            Bank-grade 256-bit encryption
          </span>
        </div>
      </main>
    </div>
  );
}
