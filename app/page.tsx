import CoinOverview from "@/widgets/CoinOverview/CoinOverview";
import TrendingCoins from "@/widgets/TrendingCoins/TrendingCoins";
import Categories from "@/widgets/Categories/Categories";
import { Suspense } from "react";
import { CategoriesFallback } from "@/widgets/Categories/CategoriesFallback";
import { CoinOverviewFallback } from "@/widgets/CoinOverview/CoinOverviewFallback";
import { TrendingCoinsFallback } from "@/widgets/TrendingCoins/TrendingCoinsFallback";

const Page = async () => {

  return <main className="main-container">
    <section className="home-grid">
      <Suspense fallback={<CoinOverviewFallback />}>
        <CoinOverview />
      </Suspense>

      <Suspense fallback={<TrendingCoinsFallback />}>
        <TrendingCoins />
      </Suspense>
    </section>

    <section className="w-full mt-7 space-y-4">
      <Suspense fallback={<CategoriesFallback />}>
        <Categories />
      </Suspense>
    </section>
  </main>
};

export default Page;
