import { CategoriesFallback, CoinOverviewFallback, TrendingCoinsFallback } from "@/components/ui/fallback";
import CoinOverview from "@/widgets/CoinOverview";
import TrendingCoins from "@/widgets/TrendingCoins";
import Categories from "@/widgets/Categories";
import { Suspense } from "react";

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
