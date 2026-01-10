import React from 'react'

function Pricing() {
    return ( 
        <div className="container mt-5 p-5">
            <div className="row">
                <div className="col-4">
                    <h2 className="mb-4">Unbeatable pricing</h2>
                    <p className="">We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                    <a className="" href=''>See Pricing <i class="fa-solid fa-arrow-right"></i></a>
                </div>                
                <div className="col-2"></div>                
                <div className="col-6">
                    <div className="row text-center">
                        <div className="col border p-3">
                            <h1 className="mb-3">0</h1>
                            <p className="">Free equity delivery and <br/> direct mutual funds</p>
                        </div>
                        <div className="col border p-3">
                            <h1 className="mb-3">20</h1>
                            <p className="">Intraday and F&O</p>
                        </div>
                    </div>    
                </div>                
            </div>
        </div>
     );
}

export default Pricing;