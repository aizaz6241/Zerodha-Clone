import React from 'react'

function LeftSection({ imageURL, productName, productDescription, tryDemo, learnMore, googlePlay, appleStore }) {
    return (
        <div className="container mt-5 p-5">
            <div className="row">
                <div className="col-6">
                    <img className="" src={imageURL} />
                </div>
                <div className="col-6 mt-4 p-5">
                    <h1 className="">{productName}</h1>
                    <p className="mt-4">{productDescription}</p>
                    <div className="">
                        <a className="" href={tryDemo}>Try Demo </a>
                        <a className="mx-3" href={learnMore}>Learn More </a>
                    </div>
                    <div className="mt-3">
                        <a className="" href={googlePlay}><img className="" src="media/images/googlePlayBadge.svg" /> </a>
                        <a className="" href={appleStore}><img className="" src="media/images/appstoreBadge.svg" /> </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LeftSection;