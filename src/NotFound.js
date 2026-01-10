import React from 'react'
import { Link } from 'react-router-dom';

function NotFound() {
    return ( 
        <div className='container p-5'>
            <div className="row text-center">
                <h1 className='mt-5'>404 - Page Not Found</h1>
                <p>The Page You Are Looking For Does Not Exists</p>
                <Link to="/" style={{color:"white", textDecoration:"none", }}><button className='p-2 btn btn-primary fs-5' style={{width:"20%", margin: "0 auto"}}> Go Home</button></Link>
            </div>
        </div>
     );
}

export default NotFound;