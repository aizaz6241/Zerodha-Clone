import React from 'react'

function RightSection({imageURL, productName, productDescription, tryDemo, learnMore}) {
    return ( 
        <div className="container p-5 mt-5">
            <div className="row ">
                <div className="col-6 mt-5 p-5">
                    <h2 className="">{productName}</h2>
                    <h4 className="">{productDescription} </h4>
                    <div className="">
                        <a className="" href={tryDemo}>Try Demo</a> 
                        <a className="mx-3" href={learnMore}>Learn More</a> 
                    </div>
                </div>
                <div className="col-6">
                    <img className="" src={imageURL}/>
                </div>
            </div>
        </div>
     );
}

export default RightSection;