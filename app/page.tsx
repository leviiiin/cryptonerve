import CoinOverview from "@/widgets/CoinOverview/CoinOverview";
import TrendingCoins from "@/widgets/TrendingCoins/TrendingCoins";
import Categories from "@/widgets/Categories/Categories";
import { Suspense } from "react";
import { CategoriesFallback } from "@/widgets/Categories/CategoriesFallback";
import { CoinOverviewFallback } from "@/widgets/CoinOverview/CoinOverviewFallback";
import { TrendingCoinsFallback } from "@/widgets/TrendingCoins/TrendingCoinsFallback";

const Page = async () => {
  return (
    <main className="main-container">
      {/* Win2K status bar at top */}
      <div
        style={{
          background: "#d4d0c8",
          borderTop: "2px solid #ffffff",
          borderLeft: "2px solid #ffffff",
          borderRight: "2px solid #808080",
          borderBottom: "2px solid #808080",
          padding: "3px 8px",
          fontSize: "11px",
          fontFamily: "Tahoma, 'MS Sans Serif', sans-serif",
          display: "flex",
          alignItems: "center",
          gap: "16px",
          marginBottom: "4px",
        }}
      >
        <span>📈 Market Dashboard</span>
        <span
          style={{
            background: "#d4d0c8",
            borderTop: "2px solid #808080",
            borderLeft: "2px solid #808080",
            borderRight: "2px solid #ffffff",
            borderBottom: "2px solid #ffffff",
            padding: "1px 8px",
            fontSize: "10px",
          }}
        >
          Powered by CoinGecko API
        </span>
        <span style={{ marginLeft: "auto", color: "#808080", fontSize: "10px" }}>
          Ready
        </span>
      </div>

      <section className="home-grid">
        <Suspense fallback={<CoinOverviewFallback />}>
          <CoinOverview />
        </Suspense>

        <Suspense fallback={<TrendingCoinsFallback />}>
          <TrendingCoins />
        </Suspense>
      </section>

      <section className="w-full mt-3 space-y-3">
        <Suspense fallback={<CategoriesFallback />}>
          <Categories />
        </Suspense>
      </section>

      {/* Win2K taskbar at bottom */}
      <div
        style={{
          background: "#d4d0c8",
          borderTop: "2px solid #ffffff",
          padding: "3px 8px",
          fontSize: "10px",
          fontFamily: "Tahoma, 'MS Sans Serif', sans-serif",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          color: "#808080",
          marginTop: "12px",
        }}
      >
        <span>© 2000 CryptoNerve Corporation. All rights reserved.</span>
        <span style={{ marginLeft: "auto" }}>
          Data provided by CoinGecko. Not financial advice.
        </span>
      </div>
    </main>
  );
};

export default Page;
