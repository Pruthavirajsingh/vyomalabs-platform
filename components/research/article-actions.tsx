"use client";

import { useState } from "react";

export function ArticleActions() {
  const [message, setMessage] = useState("");
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href.split("#")[0]);
      setMessage("Link copied.");
    } catch {
      setMessage("Copy the address from your browser to share this article.");
    }
  }
  return (
    <div className="article-actions">
      <button type="button" onClick={copyLink}>
        Copy article link
      </button>
      <span role="status">{message}</span>
    </div>
  );
}
