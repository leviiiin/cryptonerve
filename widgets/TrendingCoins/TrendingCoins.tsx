import { coinGeckoApi } from "@/services/coingecko.actions";
import { formatCurrency } from "@/utils/utils";
import Image from "next/image";
import Link from "next/link";
import DataTable from "@/components/DataTable";
import Percentage from "@/components/Percentage";

const TrendingCoins = async () => {
  const trendingCoins = await coinGeckoApi<{ coins: TrendingCoin[] }>('/search/trending', undefined, 300)

  const columns: DataTableColumn<TrendingCoin>[] = [
    {
      header: 'Name',
      cellClassName: 'name-cell',
      cell: (coin) => {
        const item = coin.item;

        return (
          <Link href={`/coins/${item.id}`}>
            <Image
              src={item.large}
              alt={item.name}
              width={36}
              height={36}
            />
            <p>{item.name}</p>
          </Link>
        )
      },
    },
    {
      header: '24h Change',
      cellClassName: 'name-cell',
      cell: (coin) => {
        return <Percentage percentage={coin.item.data.price_change_percentage_24h.usd} />
      }
    },
    {
      header: 'Price',
      cellClassName: 'price-cell',
      cell: (coin) => formatCurrency(coin.item.data.price)
    },
  ];

  return <div id="trending-coins">
    <h2 className="text-xl mb-5 ml-5 font-medium">Trending Coins</h2>

    <DataTable
      data={trendingCoins.coins.slice(0, 6) || []}
      columns={columns}
      rowKey={(coin) => coin.item.id}
      tableClassName="trending-coins-table"
      headerCellClassName="py-3!"
      bodyCellClassName="py-2!"
    />
  </div>;
};

export default TrendingCoins;
