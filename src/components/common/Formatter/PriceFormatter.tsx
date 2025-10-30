import React from 'react';
import "../../../styles/common/formatter/priceFormatter.scss"

interface PriceFormatterProps {
    amountUAH: number;
    rateUSD?: number;
}

const PriceFormatter: React.FC<PriceFormatterProps> = ({ amountUAH, rateUSD = 41.75 }) => {
    const amountUSD = amountUAH / rateUSD;

    return (
        <div className="price-formatter">
            <span className="price-formatter__usd">{amountUSD.toFixed(2)} $</span>
            <span className="price-formatter__uah">{amountUAH.toLocaleString()} ₴</span>
        </div>
    );
};

export default PriceFormatter;