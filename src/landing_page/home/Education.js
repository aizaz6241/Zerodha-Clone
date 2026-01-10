import React from 'react'

function Education() {
    return ( 
        <div className="container mt-5 p-5">
            <div className="row">
                <div className="col-6">
                    <img src='/media/images/education.svg' />
                </div>
                <div className="col-6 mt-4">
                    <h1 className="mb-3">Free & Open Market Education</h1>
                    <div className="mb-5">
                        <p className="">Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                        <a href='' >Versity <i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                    <div className="">
                        <p className="">TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                        <a href=''>TradingQ&A <i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Education;