import { CiInstagram } from "react-icons/ci";
import { CiFacebook } from "react-icons/ci";
import { FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { NavLink } from "react-router-dom";


export const Footer = () => {
    return (
        <>
            <footer className="bg-dark text-light pt-5 pb-3 mt-5">
                <div className="container">

                    
                    <div className="row text-center text-md-start mb-4">

                        
                        <div className="col-md-4 mb-3">
                            <h3 className="fw-bold">Shop Central</h3>
                            <p className="text-secondary mt-2">
                                Everything you need, all in one place —
                                from fashion to tech, built for your lifestyle.
                            </p>

                            <div className="d-flex gap-3 fs-3 mt-3 justify-content-center justify-content-md-start">
                                <CiInstagram />
                                <CiFacebook />
                                <FaWhatsapp />
                                <FaXTwitter />
                            </div>
                        </div>

                        
                        <div className="col-md-4 mb-3">
                            <h5 className="fw-bold">Quick Links</h5>
                            <ul className="list-unstyled mt-3">
                                <li><NavLink className="text-secondary text-decoration-none" to="#">Home</NavLink></li>
                                <li><NavLink className="text-secondary text-decoration-none" to="#">About Us</NavLink></li>
                                <li><NavLink className="text-secondary text-decoration-none" to="#">Contact</NavLink></li>
                                <li><NavLink className="text-secondary text-decoration-none" to="#">Reviews</NavLink></li>
                            </ul>
                        </div>

                        
                        <div className="col-md-4 mb-3">
                            <h5 className="fw-bold">Support</h5>
                            <ul className="list-unstyled mt-3">
                                <li><NavLink className="text-secondary text-decoration-none" to="#">FAQ</NavLink></li>
                                <li><NavLink className="text-secondary text-decoration-none" to="#">Shipping</NavLink></li>
                                <li><NavLink className="text-secondary text-decoration-none" to="#">Return Policy</NavLink></li>
                                <li><NavLink className="text-secondary text-decoration-none" to="#">Privacy Policy</NavLink></li>
                            </ul>
                        </div>
                    </div>

                    <hr/>

                    <div className="text-center text-secondary mt-3">
                        © 2025 ShopCentral. All rights reserved.
                    </div>
                
                </div>
            
            </footer>
        </>
    )
}