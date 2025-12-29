import { useState } from "react";
import { BiPurchaseTag } from "react-icons/bi";
import { CiHeart, CiShoppingCart } from "react-icons/ci";
import { FiArrowLeftCircle } from "react-icons/fi"
import { NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../Pages/CartContext";

export const manProducts = [
        {
            id: 9,
            img: "/Images/newWinterSweater.png",
            title: "Warmth wrapped in style, Stay cozy. Stay classy, Feel the warmth. Love the color.",
            price: "8,000",
        },
        {
            id: 10,
            img: "/Images/blackJeans.png",
            title: "A wardrobe essential — versatile black jeans designed to pair effortlessly with any outfit.",
            price: "1,200",
        },
        {
            id: 11,
            img: "/Images/touserMen.png",
            title: "These men’s blue trousers offer a perfect blend of comfort, for office wear or casual outings.",
            price: "1,500",
        },
        {
            id: 12,
            img: "/Images/menWatch.png",
            title: "Bold and oversized design with high-precision quartz movement for a premium look.",
            price: "25,000",
        },
        {
            id: 13,
            img: "/Images/sunglasses.png",
            title: "Lightweight frame with high-definition polarized lenses for outdoor performance.",
            price: "45,000",
        },
        {
            id: 14,
            img: "/Images/shop6.png",
            title: "Warm, soft, and stylish — this premium orange hoodie offers all-day comfort with a modern fit.",
            price: "5,500",
        },
        {
            id: 15,
            img: "/Images/shop4.png",
            title: "Premium white hoodie made with ultra-soft fleece fabric for a clean, modern everyday style.",
            price: "8,550",
        },
        {
            id: 16,
            img: "/Images/featured2.png",
            title: "Vibrant multi-color sneakers designed for comfort, durability, and a bold street-style look.",
            price: "9,500",
        },
        {
            id: 17,
            img: "/Images/newBlueJeans.png",
            title: "Stylish red sneakers with breathable mesh design, cushioned sole, and all-day comfort fit.",
            price: "6,555",
        }
    ]

export const Men = () => {
    const { addToCart } = useCart();
    const navigate = useNavigate();
    const handleGoBackButton = () => {
        navigate(-1);
    }


    const [product, setProducts] = useState(manProducts);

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

                                    <NavLink to={`/men/${item.id}`}> <img src={item.img} className="card-img-top p-2" height="180px" style={{ objectFit: "contain" }} /> </NavLink>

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