import React from "react";

function Hero() {
  return (
    <div className="container p-5 bg-primary" style={{ color: "white" }}>
      <div className="row">
        <div className="col mx-5">
          <h5 className="mb-5">Support Portal</h5>
          <p className="fs-4">
            Search for an answer or browse help topics to create a ticket
          </p>
          <input className="p-3" type="search" placeholder="Eg: how do i activate F&O" style={{width:"90%", borderRadius:"10px", border:"none"}} /> <br />
          <div className="mt-3">
            <a className="" style={{ textDecoration: "underline", color: "white" }}>
              Track account opening
            </a>
            <a className="mx-3" style={{ textDecoration: "underline", color: "white" }}>
              Track segment activation
            </a>
            <a className="mx-2" style={{ textDecoration: "underline", color: "white" }}>
              intraday
            </a>
            <a className="mx-3" style={{ textDecoration: "underline", color: "white" }}>
              margins
            </a>
            <a className="mx-2" style={{ textDecoration: "underline", color: "white" }}>
              Kite user manual
            </a>
          </div>
        </div>
        <div className="col">
            <a className="" style={{textDecoration:"underline", color:"white"}}>Track Tickets</a>
            <h5 className="">Featured</h5>
            <p className="">1. <a className="" style={{textDecoration:"underline", color:"white"}}>Current Takeovers and Delisting - January 2024</a> </p>
            <p className="">2. <a className="" style={{textDecoration:"underline", color:"white"}}>Latest Intraday leverages - MIS & CO</a> </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
