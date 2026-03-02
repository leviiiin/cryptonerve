'use server';

import { coinGeckoApi } from "@/services/coingecko.actions";

interface SearchResponse {
  coins: {
    id: string;
    name: string;
    symbol: string;
    thumb: string;
  }[];
}

export async function searchCoins(query: string) {
  if (!query) return [];

  const data = await coinGeckoApi<SearchResponse>(
    'search',
    { query },
    0
  );

  return data.coins.slice(0, 10);
}
