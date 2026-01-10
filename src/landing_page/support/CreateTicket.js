import React from "react";

function CreateTicket() {
  return (
    <div className="container border-top p-3">
      <h4 className="mb-5 mt-5">To create a ticket, select a relevant topic</h4>
      <div className="row">
        <div className="col-4">
          <h5 className="mb-4"><i class="fa-solid fa-circle-plus"></i> Account Opening</h5>
            <a href="" style={{textDecoration:"none"}}>Online Account Opening</a ><br/>
            <a href="" style={{textDecoration:"none"}}>Offline Account Opening</a ><br/>
            <a href="" style={{textDecoration:"none"}}>Company, Partnership and HUF Account Opening</a ><br/>
            <a href="" style={{textDecoration:"none"}}>NRI Account Opening</a ><br/>
            <a href="" style={{textDecoration:"none"}}>Charges at Zerodha</a ><br/>
            <a href="" style={{textDecoration:"none"}}>Zerodha IDFC First Bank 3-in-1 Account</a ><br/>
            <a href="" style={{textDecoration:"none"}}>Getting Started</a ><br/>
        </div>
        <div className="col-4">
            <h5 className="mb-4"><i class="fa-solid fa-chart-column"></i> Your Zerodha Account</h5>
            <a href="" style={{textDecoration:"none"}}>Login Credentials</a ><br/>
            <a href="" style={{textDecoration:"none"}}>Account Modification and Segment Addition</a ><br/>
            <a href="" style={{textDecoration:"none"}}>DP ID and Bank Details</a ><br/>
            <a href="" style={{textDecoration:"none"}}>Your Profile</a ><br/>
            <a href="" style={{textDecoration:"none"}}>Transfer and Conversion of Shares</a ><br/>
        </div>
        <div className="col-4">
            <h5 className="mb-4"><i class="fa-solid fa-user"></i> Your Zerodha Account</h5>
            <a href="" style={{textDecoration:"none"}} >Margin/Leverage, Product and order types</a ><br/>
            <a href="" style={{textDecoration:"none"}} >Kite Web & Mobile</a ><br/>
            <a href="" style={{textDecoration:"none"}} >Trading FAQ's</a ><br/>
            <a href="" style={{textDecoration:"none"}} >Corporate Actions</a ><br/>
            <a href="" style={{textDecoration:"none"}} >Sentinel</a ><br/>
            <a href="" style={{textDecoration:"none"}} >Kite API</a ><br/>
            <a href="" style={{textDecoration:"none"}} >Pi and other platforms</a ><br/>
            <a href="" style={{textDecoration:"none"}} >Stockreports+</a ><br/>
            <a href="" style={{textDecoration:"none"}} >GTT</a ><br/>
        </div>
      </div>
      <div className="row mt-5">
        <div className="col-4">
          <h5 className="mb-4"><i class="fa-regular fa-credit-card"></i> Funds</h5>
            <a href="" style={{textDecoration:"none"}}> Adding Funds</a ><br/>
            <a href="" style={{textDecoration:"none"}}> Funds Withdrawl</a ><br/>
            <a href="" style={{textDecoration:"none"}}> eMandates</a ><br/>
            <a href="" style={{textDecoration:"none"}}> Adding Bank Accounts</a ><br/>
        </div>
        <div className="col-4">
            <h5 className="mb-4"><i class="fa-solid fa-circle-notch"></i> Console</h5>
            <a href="" style={{textDecoration:"none"}}> Reports</a ><br/>
            <a href="" style={{textDecoration:"none"}}> Ledger</a ><br/>
            <a href="" style={{textDecoration:"none"}}> Portfolio</a ><br/>
            <a href="" style={{textDecoration:"none"}}> 60 Day Challenge</a ><br/>
            <a href="" style={{textDecoration:"none"}}> IPO</a ><br/>
            <a href="" style={{textDecoration:"none"}}> Referral Program</a ><br/>
        </div>
        <div className="col-4">
            <h5 className="mb-4"><i class="fa-solid fa-coins"></i> Coin</h5>
            <a href="" style={{textDecoration:"none"}}>Understanding Mutual Funds</a ><br/>
            <a href="" style={{textDecoration:"none"}}>About Coin</a ><br/>
            <a href="" style={{textDecoration:"none"}}>Buying and Selling </a ><br/>
            <a href="" style={{textDecoration:"none"}}>Starting an SIP</a ><br/>
            <a href="" style={{textDecoration:"none"}}>Managing your Portfolio</a ><br/>
            <a href="" style={{textDecoration:"none"}}>Coin App</a ><br/>
            <a href="" style={{textDecoration:"none"}}>Moving to Coin</a ><br/>
            <a href="" style={{textDecoration:"none"}}>Governoment Securities</a ><br/>
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;
