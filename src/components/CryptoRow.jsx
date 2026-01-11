import React from "react";

const CryptoRow = ({ coin }) => {
  const priceChange = coin.price_change_percentage_24h;

  return (
    <tr>
      <td>{coin.market_cap_rank}</td>

      <td className="coin-name">
        <img src={coin.image} alt={coin.name} />
        <span>{coin.name}</span>
      </td>

      <td>{coin.symbol.toUpperCase()}</td>

      <td>
        $
        {coin.current_price.toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
      </td>

      <td>${coin.market_cap.toLocaleString()}</td>

      <td className={priceChange >= 0 ? "positive" : "negative"}>
        {priceChange >= 0 && "+"}
        {priceChange.toFixed(2)}%
      </td>
    </tr>
  );
};

export default CryptoRow;
