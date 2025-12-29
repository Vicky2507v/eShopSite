import { useState } from "react";
import { BiPurchaseTag } from "react-icons/bi";
import { CiHeart, CiShoppingCart } from "react-icons/ci";
import { FiArrowLeftCircle } from "react-icons/fi"
import { NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../Pages/CartContext";
import { useAuth } from "../Pages/AuthContext";
import { toast } from "react-toastify";

export const womanProducts = [
        {
            id: 18,
            img: "/Images/p8.png",
            title: "A bold multicolor hoodie crafted for warmth, uniqueness, and street-style fashion.",
            price: "9,500",
        },
        {
            id: 19,
            img: "/Images/womenCoat.png",
            title: "A stylish outer coat paired with a soft inner layer for extra insulation and versatility.",
            price: "7,200",
        },
        {
            id: 20,
            img: "/Images/womenJacket.png",
            title: "Warm, soft, and stylish — this premium orange hoodie offers all-day comfort with a modern fit",
            price: "1,500",
        },
        {
            id: 21,
            img: "/Images/womenMiddie.png",
            title: "A beautifully designed midi dress ideal for parties, brunches, and everyday outings.",
            price: "25,000",
        },
        {
            id: 22,
            img: "/Images/womenSaree_1.png",
            title: "A traditional red sari crafted with elegant detailing — perfect for weddings and celebrations",
            price: "45,000",
        },
        {
            id: 23,
            img: "/Images/skirt.png",
            title: "A beautifully designed white-grey skirt with a flowing silhouette perfect for casual and semi-formal styling",
            price: "5,500",
        },
        {
            id: 24,
            img: "/Images/womenSaree_2.png",
            title: "A radiant orange sari crafted for celebrations, weddings, and traditional events.",
            price: "8,550",
        },
        {
            id: 25,
            img: "/Images/womenKurta_.png",
            title: "A stylish red kurta crafted from breathable fabric, ideal for daily wear or festive moments.",
            price: "9,500",
        },
        {
            id: 26,
            img: "/Images/featured1.png",
            title: "rendy, comfortable shoes designed to complement any modern outfit.",
            price: "6,955",
        },
        {
            id: 27,
            img: "/Images/p4.png",
            title: "“A premium Adidas black hoodie with soft fabric and a sporty design — perfect for everyday wear.",
            price: "6,555",
        }
    ]

export const Woman = () => {

    const { addToCart } = useCart();
    const navigate = useNavigate();
    const handleGoBackButton = () => {
        navigate(-1);
    }

    

    const [product, setProducts] = useState(womanProducts);

    const convertPrice = (price) => {
        return Number(price.replace(/,/g, ""));
    }

    const handleAscendingOrder = () => {
        const sorted = [...product].sort((a, b) => {
            return convertPrice(a.price) - convertPrice(b.price);
        })
        setProducts(sorted);
    }

    const handleDescendingOrder = () => {
        const sorted = [...product].sort((a, b) => {
            return convertPrice(b.price) - convertPrice(a.price);
        })
        setProducts(sorted);
    }

    return (
        <>
            <div className="container mt-3">

                <FiArrowLeftCircle onClick={handleGoBackButton} size={35} className="mb-3 cursor-pointer" />

                <div className="d-flex justify-content-end mb-3">
                    <div className="dropdown">

                        <button className="btn btn-dark dropdown-toggle" type="button" data-bs-toggle="dropdown">
                            Sort By Price
                        </button>

                        <ul className="dropdown-menu">

                            <li className="dropdown-item" onClick={handleDescendingOrder} style={{ cursor: "pointer" }}>Hight to Low</li>
                            <li className="dropdown-item" onClick={handleAscendingOrder} style={{ cursor: "pointer" }}>Low to High</li>

                        </ul>
                    </div>
                </div>

                <div className="row">
                    {
                        product.map((item) => (
                            <div className="col-md-3 mb-4" key={item.id}>
                                <div className="card shadow-sm h-100">

                                    <NavLink to={`/woman/${item.id}`}> <img src={item.img} className="card-img-top p-2" height="180px" style={{ objectFit: "contain" }} /> </NavLink>

                                    <div className="card-body">
                                        <p className="card-text" style={{ height: "70px" }}>{item.title}</p>
                                        <h5 className="fw-bold text-success">₹ {item.price}</h5>
                                    </div>

                                    <div className="px-3 pb-3">

                                        <div className="d-flex justify-content-between mb-2">
                                            <button className="btn btn-outline-primary btn-sm" onClick={() => addToCart(item)}>
                                                Add to Cart <CiShoppingCart size={18} />
                                            </button>

                                            <button className="btn btn-outline-danger btn-sm">
                                                Wishlist <CiHeart size={18} />
                                            </button>
                                        </div>

                                        <button className="btn btn-warning w-100 fw-bold">
                                            Buy Now <BiPurchaseTag size={20} />
                                        </button>

                                    </div>

                                </div>
                            </div>
                        ))}
                </div>

            </div>

        </>
    )
}