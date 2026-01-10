import React from "react";
import OpenAccount from "../OpenAccount";

function Hero() {
  return (
    <div className="container mt-5 p-5">
      <div className="row text-center mb-5">
        <h1 className="">Pricing</h1>
        <h5 className="text-muted mt-3">
          Free equity investments and flat RS. 20 traday and F&O trades
        </h5>
      </div>
      <div className="row border-top mt-5">
        <div className="col-4 text-center">
          <img className="p-5" src="/media/images/pricingEquity.svg" />
          <h1 className="fs-2">Free Equity Delivery</h1>
          <p className="text-muted">
            All equity delivery investments (NSE, BSE), are absolutely free — ₹
            0 brokerage.
          </p>
        </div>
        <div className="col-4 text-center">
          <img className="p-5" src="media/images/intradayTrades.svg" />
          <h1 className="fs-2">Intraday and F&O trades</h1>
          <p className="text-muted">
            Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades. Flat
            ₹20 on all option trades.
          </p>
        </div>
        <div className="col-4 text-center">
          <img className="p-5" src="media/images/pricingEquity.svg" />
          <h1 className="fs-2">Free direct MF</h1>
          <p className="text-muted">
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.
          </p>
        </div>
      </div>
      <OpenAccount/>
      <div className="row mt-3 border-top">
        <div className="col-7 mt-5">
            <h4 className="text-center mb-5" style={{color:"skyblue"}}>Brokerage Calculator</h4>
            <ul className="text-muted ">
                <li className="">Call & Trade and RMS auto-squareoff: Additional charges of rs. 50 +GST per order.</li>
                <li className="">Digital contract notes will be sent via e-mail</li>
                <li className="">Physical copies of contract notes, if required shall be charged rs. 20 per contract note. Courier charges apply.</li>
                <li className="">For NRI account(non-PIS), 0.5% or 100rs per executed order for equity (whichever is lower)</li>
                <li className="">For NRI account(PIS), 0,5% or 200rs per executed order for equity (whichever is lower).</li>
                <li className="">if the account is in debit balance, any order placed will be harged 40rs per executed order instead of 20 res per executed order.</li>
            </ul>
        </div>
        <div className="col-5 mt-5">
            <h4 className="text-center" style={{color:"skyblue"}}>List of Charges</h4>
        </div>
      </div>
    </div>
  );
}

export default Hero;
