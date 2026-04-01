export const CoinOverviewFallback = () => {
  return (
    <div id="coin-overview-fallback">
      <div
        style={{
          background: "linear-gradient(to right, #0a246a, #a6b4d0)",
          color: "#ffffff",
          fontSize: "12px",
          fontWeight: "bold",
          padding: "3px 8px",
          fontFamily: "Tahoma, 'MS Sans Serif', sans-serif",
        }}
      >
        📊 Bitcoin Overview (BTC/USD)
      </div>
      <div className="header pt-2">
        <div className="header-image skeleton" />
        <div className="info">
          <div className="header-line-sm skeleton" />
          <div className="header-line-lg skeleton" />
        </div>
      </div>
      <div className="chart">
        <div className="chart-skeleton skeleton" />
      </div>
    </div>
  );
};
