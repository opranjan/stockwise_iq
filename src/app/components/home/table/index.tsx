import Image from "next/image";

interface Stock {
  index: number;
  name: string;
  ticker: string;
  price: number;
  change: number;
  cap: number;
  action: string;
  imgSrc: string;
}

const stockData: Stock[] = [
  {
    index: 1,
    name: "Apple Inc.",
    ticker: "AAPL",
    imgSrc: "/images/stocks/apple.svg",
    price: 178.85,
    change: 1.25,
    cap: 2800, // in billions
    action: "Buy",
  },
  {
    index: 2,
    name: "Tesla Inc.",
    ticker: "TSLA",
    imgSrc: "/images/stocks/tesla.svg",
    price: 265.12,
    change: -0.85,
    cap: 840,
    action: "Sell",
  },
  {
    index: 3,
    name: "Amazon.com Inc.",
    ticker: "AMZN",
    imgSrc: "/images/stocks/amazon.svg",
    price: 134.50,
    change: 0.65,
    cap: 1380,
    action: "Buy",
  },
  {
    index: 4,
    name: "Microsoft Corp.",
    ticker: "MSFT",
    imgSrc: "/images/stocks/microsoft.svg",
    price: 330.21,
    change: 2.15,
    cap: 2460,
    action: "Buy",
  },
];

const StockTable = () => {
  return (
    <section id="stock-section" className="scroll-mt-20">
      <div className="container">
        <div className="rounded-2xl bg-tablebg p-8 relative z-10 overflow-hidden">
          <p className="text-white/80 text-2xl">📈 Stock Market Live Updates</p>
          <div className="overflow-x-scroll lg:overflow-auto">
            <table className="table-auto w-full mt-10 border border-border">
              <thead>
                <tr className="text-white bg-border rounded-2xl">
                  <th className="px-4 py-4 font-normal rounded-s-lg">#</th>
                  <th className="px-4 py-4 text-start font-normal">COMPANY</th>
                  <th className="px-4 py-4 font-normal">PRICE</th>
                  <th className="px-4 py-4 font-normal">CHANGE</th>
                  <th className="px-4 py-4 font-normal">MARKET CAP (B$)</th>
                  <th className="px-4 py-4 font-normal rounded-e-lg">ACTION</th>
                </tr>
              </thead>
              <tbody>
                {stockData.map((item, i) => (
                  <tr key={i} className="border-b border-b-border">
                    <td className="px-4 py-6 text-center text-white">
                      {item.index}
                    </td>
                    <td className="px-4 py-6 text-white flex items-center gap-5">
                      <Image
                        src={item.imgSrc}
                        alt={item.name}
                        height={40}
                        width={40}
                      />
                      <div>
                        <p>{item.name}</p>
                        <span className="text-xs text-gray-400">
                          {item.ticker}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-6 text-center text-white">
                      ${item.price.toLocaleString()}
                    </td>
                    <td
                      className={`px-4 py-6 text-center ${
                        item.change < 0 ? "text-primary" : "text-secondary"
                      }`}
                    >
                      {item.change}%
                    </td>
                    <td className="px-4 py-6 text-center text-white">
                      ${item.cap.toLocaleString()}
                    </td>
                    <td
                      className={`px-4 py-6 text-center ${
                        item.action === "Buy" ? "text-secondary" : "text-primary"
                      }`}
                    >
                      {item.action}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StockTable;
