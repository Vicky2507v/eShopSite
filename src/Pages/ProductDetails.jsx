import { FiArrowLeftCircle } from "react-icons/fi";
import { useNavigate, useParams } from "react-router-dom";
import { womanProducts } from "../Components/Woman";
import { kidProducts } from "../Components/Children";
import { homeAppliancesProducts } from "../Components/HomeAppliances";
import { manProducts } from "../Components/Men";
import { techProducts } from "../Components/TechProducts";
import { OtherInfo } from "./OtherInfo";
import { useCart } from "./CartContext";
import { CustomerReview } from "./CustomerReview";

export const ProductDetails = () => {

    // back button handle
    const navigate = useNavigate();
    const handleGoBackButton = () => {
        navigate(-1);
    }

    // add-to-cart 
    const { addToCart } = useCart();

    // use param for to get the id 
    const {id} = useParams();

    // console.log(param);

    const allProduct = [
        ...manProducts,
        ...techProducts,
        ...homeAppliancesProducts,
        ...kidProducts,
        ...womanProducts
    ];

    // id's from params are string we need to convert it into Number.
    const product = allProduct.find((curElem)=> curElem.id === Number(id) );

    console.log(product.id, product.price, product.title, product.img);
    
    // if product not found. 
    if(!product) {
        return <h3>Product not found !!</h3>
    }

    return (
        <>
            <div className="container my-5">

            {/* Back Button */}
            <div className="mb-4">
                <FiArrowLeftCircle 
                    onClick={() => handleGoBackButton()} 
                    size={40} 
                    className="cursor-pointer text-dark"
                    style={{ cursor: "pointer" }}
                />
            </div>

            {/* Product Details Section */}
            <div className="row g-4">

                {/* Left Column - Image */}
                <div className="col-md-6 text-center">
                    <div className="p-4 shadow rounded bg-white">
                        <img 
                            src={product.img} 
                            alt={product.title}
                            className="img-fluid rounded product-image"
                        />
                    </div>
                </div>

                {/* Right Column - Info */}
                <div className="col-md-6">
                    <div className="p-4 shadow rounded bg-white">

                        <h2 className="fw-bold mb-3">{product.title}</h2>

                        <h4 className="text-success fw-bold mb-3">
                            ₹ {product.price}
                        </h4>

                        <p className="text-muted mb-4">
                            High-quality product with premium build, durability and modern design.
                        </p>

                        {/* Buttons */}
                        <div className="d-flex gap-3">
                            <button className="btn btn-primary btn-lg w-50">
                                Buy Now
                            </button>

                            <button className="btn btn-outline-dark btn-lg w-50" onClick={() => addToCart(product)}>
                                Add to Cart
                            </button>
                        </div>

                    </div>
                </div>

            </div>

            <div>
                <CustomerReview/>
            </div>
            <div className="mt-5">
                <OtherInfo />
            </div>

        </div>
        </>
    )
}