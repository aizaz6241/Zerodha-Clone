import React from 'react'

function Award() {
    return ( 
        <div className="container">
            <div className="row mt-5 p-5">
                <div className="col-6">
                    <img src='media/images/largestBroker.svg' alt='Broker Image'/>
                </div>
                <div className="col-6 mt-5">
                    <h1 className="">Largest Stock Broker In Pakistan</h1>
                    <p className="mb-4">2+ million Zerodha clients contribute to over 15% of all retail order volumes in Pakistan daily by trading and investing in :</p>
                    <ul>
                        <div className="row">
                            <div className="col-6">
                                <li>Futures & Options</li>
                                <li>Commodity Derivatives</li>
                                <li>Currency Derivatives</li>
                            </div>
                            <div className="col-6">
                                <li>Stocks & IPOs</li>
                                <li>Direct Mutual Funds</li>
                                <li>Bonds And Gov Loan</li>
                            </div>
                        </div>
                        
                    </ul>
                    <img src='/media/images/pressLogos.png' alt='press pics' style={{width:"90%"}}/>
                </div>
            </div>
        </div>
     );
}

export default Award;