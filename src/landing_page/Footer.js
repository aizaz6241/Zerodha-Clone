import React from 'react'

function Footer() {
    return (
        <footer className="bg-light">
            <div className="container mt-5 border-top ">
                <div className="row p-5">
                    <div className="col-3">
                        <img src='media/images/logo.svg' style={{ width: "70%" }} />
                        <p className="mt-3 mb-3">
                            &copy; 2010 - 2025, Not Zerodha Broking Ltd. All Rights Reserved
                        </p>
                        <i class="fa-brands fa-twitter"></i>
                        <div className="">

                        </div>
                    </div>
                    <div className="col-3">
                        <h4 className="">Account</h4>

                        <a className="">Open demat account</a><br />
                        <a className="">Minor demat account</a><br />
                        <a className="">NRI demat account</a><br />
                        <a className="">Commodity</a><br />
                        <a className="">Demateriaasation</a><br />
                        <a className="">Fund transfer</a><br />
                        <a className="">MTF</a><br />
                        <a className="">Referral program</a><br />
                    </div>
                    <div className="col-3">
                        <h4 className="">Support</h4>

                        <a className="">Contact us</a><br />
                        <a className="">How to file a complaint?</a><br />
                        <a className="">Support portal</a><br />
                        <a className="">Status of your complaints</a><br />
                        <a className="">Bulletin</a><br />
                        <a className="">Circular</a><br />
                        <a className="">Z-Connect blog</a><br />
                        <a className="">Downloads</a><br />
                    </div>
                    <div className="col-3">
                        <h4 className="">Account</h4>

                        <a className="">Upcoming IPOs</a><br />
                        <a className="">Brokerage charges</a><br />
                        <a className="">Market holidays</a><br />
                        <a className="">Economic calendar</a><br />
                        <a className="">Calculators</a><br />
                        <a className="">Markets</a><br />
                        <a className="">Sectors</a><br />
                    </div>
                </div>
                <div className="container">
                    <p className="mt-5 text-small text-muted">Zerodha Broking Ltd.: Member of NSE, BSE​ &​ MCX – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to complaints@zerodha.com, for DP related to dp@zerodha.com. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF </p>

                    <p className="text-small text-muted">Procedure to file a complaint on SEBI SCORES: Register on SCORES portal. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of the grievances</p>

                    <p className="text-small text-muted"> Smart Online Dispute Resolution | Grievances Redressal Mechanism</p>

                    <p className='text-small text-muted'>Investments in securities market are subject to market risks; read all the related documents carefully before investing.</p><br /><br />
                </div>
            </div>
        </footer>
    );
}

export default Footer; 