import { CiDeliveryTruck } from "react-icons/ci"
import { FaIndianRupeeSign } from "react-icons/fa6"
import { GiCash } from "react-icons/gi"
import { RiCustomerService2Fill } from "react-icons/ri"

export const OtherInfo = () => {
    return (
        <>
            <section className="feature-section py-4">
                <div className="container">
                    <div className="row text-center">

                        <div className="col-6 col-md-3 mb-3">
                            <GiCash className="feature-icon" />
                            <p className="feature-text">Quick pay in 3 EMIs</p>
                        </div>

                        <div className="col-6 col-md-3 mb-3">
                            <CiDeliveryTruck className="feature-icon" />
                            <p className="feature-text">Free Shipping Above ₹999</p>
                        </div>

                        <div className="col-6 col-md-3 mb-3">
                            <FaIndianRupeeSign className="feature-icon" />
                            <p className="feature-text">Cash on Delivery Available</p>
                        </div>

                        <div className="col-6 col-md-3 mb-3">
                            <RiCustomerService2Fill className="feature-icon" />
                            <p className="feature-text">100% Brand New & Genuine</p>
                        </div>

                    </div>
                </div>
            </section>
        </>
    )
}