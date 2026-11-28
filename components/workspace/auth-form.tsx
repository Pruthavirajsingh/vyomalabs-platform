"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, type FormEvent } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { VyomaProductIcon } from "@/components/icons/vyoma-product-icon";

export function WorkspaceAuthForm({
  signup = false,
  next,
}: {
  signup?: boolean;
  next: string;
}) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [visible, setVisible] = useState(false);
  const [providerNotice, setProviderNotice] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/workspace/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: signup ? "signup" : "login",
          name: form.get("name"),
          email: form.get("email"),
          password: form.get("password"),
          next,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Please try again.");
      window.location.assign(result.next);
    } catch (issue) {
      setError(
        issue instanceof Error
          ? issue.message
          : "Could not connect. Please try again.",
      );
      setBusy(false);
    }
  }
  return (
    <div className="workspace-auth">
      <aside className="auth-story">
        <Image
          src="/images/workspace-banner-mosaic.webp"
          alt=""
          fill
          sizes="(max-width: 767px) 0px, 45vw"
          className="auth-story-image"
        />
        <Link href="/" aria-label="Vyoma Labs home">
          <BrandLogo className="h-8 w-44" />
        </Link>
        <div className="auth-story-copy">
          <h2>
            Room to think.
            <br />
            Tools to do.
          </h2>
          <p>
            Bring your questions, documents, code, and speech into one place.
          </p>
          <div className="auth-tool-tags">
            <span>
              <VyomaProductIcon name="chat" size={22} />
              AI
            </span>
            <span>
              <VyomaProductIcon name="documents" size={22} />
              OCR
            </span>
            <span>
              <VyomaProductIcon name="code" size={22} />
              Code
            </span>
            <span>
              <VyomaProductIcon name="voice" size={22} />
              Voice
            </span>
          </div>
        </div>
        <p className="auth-story-footer">
          Backed by{" "}
          <a
            href="https://tiesverse.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Tiesverse Foundation
          </a>
        </p>
      </aside>
      <main className="auth-main" id="main-content">
        <Link className="auth-back" href="/">
          Back to website
        </Link>
        <div className="auth-form-wrap">
          <p className="workspace-kicker">Vyoma Labs</p>
          <h1>{signup ? "Create your workspace." : "Welcome back."}</h1>
          <p>
            {signup
              ? "One account for AI, documents, code, and voice."
              : "Sign in to continue to your Vyoma workspace."}
          </p>
          <div
            className="auth-provider-buttons"
            role="group"
            aria-label="Other sign-in options"
          >
            {[
              { name: "Google", icon: "google" },
              { name: "GitHub", icon: "github" },
            ].map((provider) => (
              <button
                key={provider.icon}
                type="button"
                disabled={busy}
                onClick={() =>
                  setProviderNotice(
                    `${provider.name} sign-in is not connected yet. Please use email and password for now.`,
                  )
                }
                aria-describedby="auth-provider-note"
              >
                <Image
                  src={`/images/social/${provider.icon}.svg`}
                  alt=""
                  width={20}
                  height={20}
                  className={`auth-provider-icon auth-provider-${provider.icon}`}
                />
                Continue with {provider.name}
              </button>
            ))}
          </div>
          <p
            id="auth-provider-note"
            className="auth-provider-note"
            role="status"
          >
            {providerNotice ||
              "Google and GitHub access will be available once connected."}
          </p>
          <div className="auth-divider">
            <span>or continue with email</span>
          </div>
          <form onSubmit={submit} className="workspace-auth-form">
            {signup && (
              <label>
                Full name
                <input
                  name="name"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={80}
                  placeholder="Your name"
                />
              </label>
            )}
            <label>
              Email address
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                placeholder="you@company.com"
              />
            </label>
            <label>
              Password
              <div className="auth-password">
                <input
                  name="password"
                  aria-label="Password"
                  type={visible ? "text" : "password"}
                  autoComplete={signup ? "new-password" : "current-password"}
                  minLength={10}
                  maxLength={128}
                  required
                  placeholder={
                    signup ? "At least 10 characters" : "Your password"
                  }
                />
                <button
                  type="button"
                  aria-label={visible ? "Hide password" : "Show password"}
                  onClick={() => setVisible(!visible)}
                >
                  {visible ? "Hide" : "Show"}
                </button>
              </div>
            </label>
            {error && (
              <p role="alert" className="workspace-error">
                {error}
              </p>
            )}
            <button className="workspace-primary" disabled={busy}>
              {busy ? "Please wait…" : signup ? "Create account" : "Sign in"}
            </button>
          </form>
          <p className="auth-switch">
            {signup ? "Already have an account?" : "New to Vyoma?"}{" "}
            <Link
              href={`/auth/${signup ? "login" : "signup"}?next=${encodeURIComponent(next)}`}
            >
              {signup ? "Sign in" : "Create an account"}
            </Link>
          </p>
          <p className="auth-local-note">
            Local workspace access. Accounts are stored on this server. Email
            verification and password recovery are not connected yet.
          </p>
          <nav className="auth-legal" aria-label="Account policies">
            <Link href="/legal/terms">Terms</Link>
            <Link href="/legal/privacy">Privacy</Link>
          </nav>
        </div>
      </main>
    </div>
  );
}
