/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState, useTransition } from "react";
import Image from "next/image";
import { searchCoins } from "@/actions/searchCoins";
import { useSearch } from "@/provider/SearchProvider";
import Link from "next/link";

export default function SearchModal() {
  const { open, closeModal } = useSearch();
  const [query, setQuery] = useState("");
  const [coins, setCoins] = useState<any[]>([]);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!query) {
        setCoins([]);
        return;
      }
      startTransition(async () => {
        const result = await searchCoins(query);
        setCoins(result);
      });
    }, 400);
    return () => clearTimeout(timeout);
  }, [query]);

  if (!open) return null;

  return (
    <div
      onClick={closeModal}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0,0,0,0.5)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "480px",
          maxWidth: "95vw",
          background: "#d4d0c8",
          borderTop: "2px solid #ffffff",
          borderLeft: "2px solid #ffffff",
          borderRight: "2px solid #404040",
          borderBottom: "2px solid #404040",
          boxShadow: "2px 2px 4px rgba(0,0,0,0.5)",
          fontFamily: "Tahoma, 'MS Sans Serif', sans-serif",
        }}
      >
        {/* Title bar */}
        <div
          style={{
            background: "linear-gradient(to right, #0a246a, #a6b4d0)",
            color: "#ffffff",
            fontSize: "12px",
            fontWeight: "bold",
            padding: "3px 6px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            userSelect: "none",
          }}
        >
          <span>🔍 Find Coin</span>
          <button
            onClick={closeModal}
            style={{
              background: "#d4d0c8",
              borderTop: "1px solid #ffffff",
              borderLeft: "1px solid #ffffff",
              borderRight: "1px solid #808080",
              borderBottom: "1px solid #808080",
              width: "16px",
              height: "14px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "9px",
              color: "#000",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            ✕
          </button>
        </div>

        {/* Dialog content */}
        <div style={{ padding: "12px" }}>
          {/* Search label */}
          <div style={{ marginBottom: "6px", fontSize: "11px" }}>
            Search for a cryptocurrency:
          </div>

          {/* Search input */}
          <div
            style={{
              background: "#ffffff",
              borderTop: "2px solid #808080",
              borderLeft: "2px solid #808080",
              borderRight: "2px solid #ffffff",
              borderBottom: "2px solid #ffffff",
              boxShadow: "inset 1px 1px 0 #404040",
              display: "flex",
              alignItems: "center",
              padding: "2px 6px",
              marginBottom: "8px",
            }}
          >
            <span style={{ marginRight: "4px", fontSize: "11px" }}>🔍</span>
            <input
              autoFocus
              placeholder="Type coin name..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{
                border: "none",
                outline: "none",
                background: "transparent",
                fontSize: "11px",
                fontFamily: "Tahoma, sans-serif",
                width: "100%",
                color: "#000",
              }}
            />
          </div>

          {/* Results list */}
          <div
            style={{
              background: "#ffffff",
              borderTop: "2px solid #808080",
              borderLeft: "2px solid #808080",
              borderRight: "2px solid #ffffff",
              borderBottom: "2px solid #ffffff",
              maxHeight: "280px",
              overflowY: "auto",
              minHeight: "60px",
            }}
          >
            {isPending && (
              <div style={{ padding: "8px", fontSize: "11px", color: "#444" }}>
                Searching...
              </div>
            )}

            {!isPending && coins.length === 0 && query && (
              <div style={{ padding: "8px", fontSize: "11px", color: "#808080" }}>
                No results found for &quot;{query}&quot;
              </div>
            )}

            {!isPending && coins.length === 0 && !query && (
              <div style={{ padding: "8px", fontSize: "11px", color: "#808080" }}>
                Enter a search term above.
              </div>
            )}

            {coins.map((coin, i) => (
              <Link
                href={`/coins/${coin.id}`}
                key={coin.id}
                onClick={closeModal}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "4px 8px",
                  textDecoration: "none",
                  color: "#000",
                  fontSize: "11px",
                  borderBottom: "1px solid #e0ddd6",
                  background: i % 2 === 0 ? "#ffffff" : "#f5f4ef",
                  transition: "none",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "#0a246a";
                  (e.currentTarget as HTMLAnchorElement).style.color = "#ffffff";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = i % 2 === 0 ? "#ffffff" : "#f5f4ef";
                  (e.currentTarget as HTMLAnchorElement).style.color = "#000";
                }}
              >
                <Image
                  src={coin.thumb}
                  width={16}
                  height={16}
                  alt={coin.name}
                  style={{ border: "1px solid #808080" }}
                />
                <span style={{ fontWeight: "bold" }}>{coin.name}</span>
                <span style={{ color: "#808080", fontSize: "10px", textTransform: "uppercase" }}>
                  ({coin.symbol})
                </span>
              </Link>
            ))}
          </div>

          {/* Footer buttons */}
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: "6px",
              marginTop: "10px",
            }}
          >
            <button
              onClick={closeModal}
              style={{
                background: "#d4d0c8",
                borderTop: "2px solid #ffffff",
                borderLeft: "2px solid #ffffff",
                borderRight: "2px solid #808080",
                borderBottom: "2px solid #808080",
                boxShadow: "inset -1px -1px 0 #404040, inset 1px 1px 0 #dfdfdf",
                padding: "3px 20px",
                fontSize: "11px",
                cursor: "pointer",
                fontFamily: "Tahoma, sans-serif",
                color: "#000",
                minWidth: "70px",
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
