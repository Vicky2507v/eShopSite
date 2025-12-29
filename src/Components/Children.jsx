import { useState } from "react";
import { BiPurchaseTag } from "react-icons/bi";
import { CiHeart, CiShoppingCart } from "react-icons/ci";
import { FiArrowLeftCircle } from "react-icons/fi"
import { NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../Pages/CartContext";
import { useAuth } from "../Pages/AuthContext";
import { toast } from "react-toastify";

export const kidProducts = [
        {
            id: 38,
            img: "/Images/new3.png",
            title: "A soft and stylish kid’s cap designed for comfort and sunny day protection.",
            price: "1,100",
        },
        {
            id: 39,
            img: "/Images/new2.png",
            title: "A trendy Jordan-style backpack perfect for school, travel, or daily use.",
            price: "3,500",
        },
        {
            id: 40,
            img: "/Images/new1.png",
            title: "Eye-catching yellow shoes crafted for comfort and everyday style.",
            price: "8550",
        },
        {
            id: 41,
            img: "/Images/kidShoesPink.png",
            title: "Soft, lightweight pink shoes designed for girls who love style and comfort.",
            price: "7,950",
        },
        {
            id: 42,
            img: "/Images/kidShitShort.png",
            title: "A stylish kids outfit set including a coat, T-shirt, shorts, and shoes — perfect for outings.",
            price: "10,000",
        },
        {
            id: 43,
            img: "/Images/kid-suit.png",
            title: "A premium full black suit ideal for formal events, parties, or professional wear.",
            price: "9,500",
        },
        {
            id: 44,
            img: "/Images/kidShoes.png",
            title: "Trendy purple shoes designed for comfort, durability, and unique styling.",
            price: "9990",
        },
        {
            id: 45,
            img: "/Images/kidTshirt.png",
            title: "A soft, breathable lining/striped T-shirt perfect for casual everyday wear.",
            price: "8000",
        }
    ]

export const Children = () => {

    const { addToCart } = useCart();

    const navigate = useNavigate();
    const handleGoBackButton = () => {
        navigate(-1);
    }

    const [product, setProducts] = useState(kidProducts);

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

                                    <NavLink to={`/children/${item.id}`}> <img src={item.img} className="card-img-top p-2" height="180px" style={{ objectFit: "contain" }} /> </NavLink>

                                    <div className="card-body">
                                        <p className="card-text" style={{ height: "70px" }}>{item.title}</p>
                                        <h5 className="fw-bold text-success">₹ {item.price}</h5>
                                    </div>

                                    <div className="px-3 pb-3">

                                        <div className="d-flex justify-content-between mb-2">
                                            <button className="btn btn-outline-primary btn-sm" onClick={() => handleAddToCart(item)}>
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