"use client";

import { useEffect, useState, FormEvent } from "react";
import styles from "./page.module.css";

interface Item {
  _id: string;
  text: string;
  createdAt: string;
}

export default function Home() {
  const [items, setItems] = useState<Item[]>([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadItems() {
    try {
      setError(null);
      const res = await fetch("/api/items", { cache: "no-store" });
      const data = await res.json();
      setItems(data.items ?? []);
    } catch {
      setError("Failed to load items");
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err?.error || "Request failed");
      }
      setText("");
      await loadItems();
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message || "Failed to add item");
      } else {
        setError("Failed to add item");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>MongoDB Items</h1>
        <form onSubmit={onSubmit} style={{ display: "flex", gap: 8 }}>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter item text"
            aria-label="Item text"
          />
          <button disabled={loading} type="submit">
            {loading ? "Adding..." : "Add"}
          </button>
        </form>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <ul>
          {items.map((item) => (
            <li key={item._id}>
              <span>{item.text}</span>
              <span style={{ opacity: 0.6, marginLeft: 8 }}>
                {new Date(item.createdAt).toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
