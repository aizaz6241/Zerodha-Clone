import React from 'react'

function Stats() {
    return ( 
        <div className="container mt-4 p-5">
            <div className="row">
                <div className="col-6">
                    <h1 className="mb-5">Trust With Confidence</h1>
                    <div className="">
                        <h3 className="">Customer-First Always</h3>
                        <p className="" style={{width:"75%"}}>That's why 1.3+ crore customers trust Zerodha with PKR 3.5+ lakh crore worth of equity investments </p>
                    </div>
                    <div className="">
                        <h3 className="">No spam or gimmicks</h3>
                        <p className="" style={{width:"75%"}}>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. Our philosophies.</p>
                    </div>
                    <div className="">
                        <h3 className="">The Zerodha universe</h3>
                        <p className="" style={{width:"75%"}}>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
                    </div>
                    <div className="">
                        <h3 className="">Do better with money</h3>
                        <p className="" style={{width:"75%"}}>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
                    </div>
                </div>
                <div className="col-6 mt-5">
                    <img src='/media/images/ecosystem.png' style={{width:"90%"}} />
                    <div className="text-center">
                        <a href='' className='mx-5'>Explore Our Products <i class="fa-solid fa-arrow-right"></i></a>
                        <a href=''>Try Kite Demo <i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Stats;