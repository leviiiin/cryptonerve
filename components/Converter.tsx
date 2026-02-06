'use client'

import { useState } from "react";
import { Input } from "./ui/input";
import Image from "next/image";
import { formatCurrency } from "@/utils/utils";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

const Converter = ({ symbol, icon, priceList }: ConverterProps) => {
  const [currency, setCurrency] = useState('usd');
  const [amount, setAmound] = useState('10');

  const converterPrice = (parseFloat(amount) || 0) * (priceList[currency] || 0)

  return <div id="converter">
    <h4>{symbol.toUpperCase()} Converter</h4>

    <div className="panel">
      <div className="input-wrapper">
        <Input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmound(e.target.value)}
          className="input"
        />
        <div className="coin-info">
          <Image src={icon} width={20} height={20} alt={symbol} />
          <p>{symbol.toUpperCase()}</p>
        </div>
      </div>

      <div>
        <div className="line">
          <Image src="/assets/converter.svg" alt="converter" width={32} height={32} className="icon mb-1.5" />
        </div>

        <div className="output-wrapper">
          <p>{formatCurrency(converterPrice, 2, currency, false)}</p>

          <Select value={currency} onValueChange={setCurrency}>
            <SelectTrigger className="select-trigger" value={currency}>
              <SelectValue className="select-value" placeholder="Select">
                {currency.toUpperCase()}
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="select-content" data-converter>
              {Object.keys(priceList).map((currencyCode) => (
                <SelectItem value={currencyCode} key={currencyCode} className="select-item">
                  {currencyCode.toUpperCase()}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  </div>;
};

export default Converter;
