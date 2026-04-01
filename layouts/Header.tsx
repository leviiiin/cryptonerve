"use client";

import { useSearch } from "@/provider/SearchProvider";
import { cn } from "@/utils/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Header = () => {
  const pathname = usePathname();
  const { openModal } = useSearch();

  return (
    <header>
      {/* Windows 2000 title bar */}
      <div
        style={{
          background: "linear-gradient(to right, #0a246a, #a6b4d0)",
          color: "#ffffff",
          fontWeight: "bold",
          fontSize: "12px",
          padding: "3px 6px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          userSelect: "none",
          fontFamily: "Tahoma, 'MS Sans Serif', sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          {/* Pixel globe icon */}
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="7" cy="7" r="6" stroke="#a0c0ff" strokeWidth="1" fill="#0a246a"/>
            <ellipse cx="7" cy="7" rx="3" ry="6" stroke="#a0c0ff" strokeWidth="0.8" fill="none"/>
            <line x1="1" y1="7" x2="13" y2="7" stroke="#a0c0ff" strokeWidth="0.8"/>
            <line x1="2" y1="4" x2="12" y2="4" stroke="#a0c0ff" strokeWidth="0.6"/>
            <line x1="2" y1="10" x2="12" y2="10" stroke="#a0c0ff" strokeWidth="0.6"/>
          </svg>
          <span>CryptoNerve - Cryptocurrency Screener</span>
        </div>
        {/* Window control buttons */}
        <div style={{ display: "flex", gap: "2px" }}>
          {["─", "□", "✕"].map((sym, i) => (
            <div
              key={i}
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
                color: "#000000",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              {sym}
            </div>
          ))}
        </div>
      </div>

      {/* Menu bar */}
      <div
        style={{
          background: "#d4d0c8",
          borderBottom: "1px solid #808080",
          padding: "2px 4px",
          display: "flex",
          alignItems: "center",
          gap: "2px",
          fontFamily: "Tahoma, 'MS Sans Serif', sans-serif",
          fontSize: "11px",
        }}
      >
        {/* Logo area */}
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            marginRight: "8px",
            textDecoration: "none",
            color: "#000",
          }}
        >
          <Image
            src="/assets/logo.png"
            alt="CryptoNerve"
            width={20}
            height={20}
            style={{ imageRendering: "pixelated" }}
          />
        </Link>

        {/* Separator */}
        <div style={{ width: "1px", height: "20px", background: "#808080", margin: "0 4px" }} />

        {/* Nav buttons */}
        <nav>
          <Link
            href="/"
            className={cn("nav-link", {
              "is-active": pathname === "/",
              "is-home": true,
            })}
          >
            🏠 Home
          </Link>

          <Link
            href="/coins"
            className={cn("nav-link", {
              "is-active": pathname === "/coins",
            })}
          >
            📊 All Coins
          </Link>

          <button
            className="nav-link"
            onClick={openModal}
          >
            🔍 Search Coin
          </button>
        </nav>

        {/* Right-side status */}
        <div
          style={{
            marginLeft: "auto",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "10px",
            color: "#444",
          }}
        >
          <span
            style={{
              background: "#d4d0c8",
              borderTop: "2px solid #808080",
              borderLeft: "2px solid #808080",
              borderRight: "2px solid #ffffff",
              borderBottom: "2px solid #ffffff",
              padding: "1px 6px",
              fontSize: "10px",
            }}
          >
            🟢 Live
          </span>
          <span
            style={{
              background: "#d4d0c8",
              borderTop: "2px solid #808080",
              borderLeft: "2px solid #808080",
              borderRight: "2px solid #ffffff",
              borderBottom: "2px solid #ffffff",
              padding: "1px 6px",
              fontSize: "10px",
            }}
          >
            USD
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
