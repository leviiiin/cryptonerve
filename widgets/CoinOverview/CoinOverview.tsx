/* eslint-disable react-hooks/error-boundaries */
import { coinGeckoApi } from '@/services/coingecko.actions';
import Image from 'next/image';
import { formatCurrency } from '@/utils/utils';
import CandlestickChart from '@/components/CandlestickChart';
import { CoinOverviewFallback } from './CoinOverviewFallback';

const CoinOverview = async () => {
  try {
    const [coin, coinOHLCData] = await Promise.all([
      coinGeckoApi<CoinDetailsData>('/coins/bitcoin', {
        dex_pair_format: 'symbol',
      }),
      coinGeckoApi<OHLCData[]>('/coins/bitcoin/ohlc', {
        vs_currency: 'usd',
        days: 1,
        precision: 'full',
      }),
    ]);

    return (
      <div id="coin-overview">
        <div
          style={{
            background: "linear-gradient(to right, #0a246a, #a6b4d0)",
            color: "#ffffff",
            fontSize: "12px",
            fontWeight: "bold",
            padding: "3px 8px",
            fontFamily: "Tahoma, 'MS Sans Serif', sans-serif",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          📊 Bitcoin Overview (BTC/USD)
        </div>
        <CandlestickChart data={coinOHLCData} coinId="bitcoin">
          <div className="header">
            <Image src={coin.image.large} alt={coin.name} width={48} height={48} style={{ border: "1px solid #808080" }} />
            <div className="info">
              <p>
                {coin.name} / {coin.symbol.toUpperCase()}
              </p>
              <h1>{formatCurrency(coin.market_data.current_price.usd)}</h1>
            </div>
          </div>
        </CandlestickChart>
      </div>
    );
  } catch (error) {
    console.error('Error fetching coin overview:', error);
    return <CoinOverviewFallback />;
  }
};

export default CoinOverview;
