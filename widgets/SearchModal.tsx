/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState, useTransition } from "react";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { searchCoins } from "@/actions/searchCoins";
import { useSearch } from "@/provider/SearchProvider";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function SearchModal() {
  const { open, closeModal } = useSearch();
  const [query, setQuery] = useState("");
  const [coins, setCoins] = useState<any[]>([]);
  const [isPending, startTransition] = useTransition();

  // debounce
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-1/2 h-1/2 bg-zinc-900 rounded-2xl shadow-2xl p-6 pt-16 flex flex-col max-md:w-[90%]"
      >
        <Input
          autoFocus
          placeholder="Search coin..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="mb-4 bg-zinc-800 border-zinc-700 text-white"
        />

        <div className="overflow-y-auto space-y-2 custom-scrollbar">
          {isPending && (
            <p className="text-gray-400">Searching...</p>
          )}

          {!isPending && coins.length === 0 && query && (
            <p className="text-gray-500">No results</p>
          )}

          {coins.map((coin) => (
            <Link
              href={`/coins/${coin.id}`}
              key={coin.id}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-800 cursor-pointer transition"
              onClick={closeModal}
            >
              <Image src={coin.thumb} width={24} height={2} alt={coin.name} />
              <span className="text-white">
                {coin.name} ({coin.symbol.toUpperCase()})
              </span>
            </Link>
          ))}
        </div>

        <Button
          onClick={closeModal}
          className="absolute top-3 right-3"
          variant="outline"
        >
          ✕
        </Button>
      </div>
    </div>
  );
}
