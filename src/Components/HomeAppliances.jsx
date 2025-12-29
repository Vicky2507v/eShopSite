import { useState } from "react";
import { BiPurchaseTag } from "react-icons/bi";
import { CiHeart, CiShoppingCart } from "react-icons/ci";
import { FiArrowLeftCircle } from "react-icons/fi"
import { NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../Pages/CartContext";
import { useAuth } from "../Pages/AuthContext";
import { toast } from "react-toastify";

export const homeAppliancesProducts = [
        {
            id: 28,
            img: "/Images/AC.png",
            title: "A powerful air conditioner designed for fast cooling, silent performance, and energy efficiency.",
            price: "35,000",
        },
        {
            id: 29,
            img: "/Images/fridge.png",
            title: "A spacious, energy-efficient fridge designed to keep your food fresh longer.",
            price: "55,000",
        },
        {
            id: 30,
            img: "/Images/iron.png",
            title: "A lightweight iron with fast heating and smooth glide for effortless ironing.",
            price: "1,400",
        },
        {
            id: 31,
            img: "/Images/kettle.png",
            title: "A modern electric kettle designed for quick boiling and easy handling.",
            price: "5,000",
        },
        {
            id: 32,
            img: "/Images/latest_Tv.png",
            title: "A high-definition smart TV with vibrant colors and cinematic sound.",
            price: "45,500",
        },
        {
            id: 33,
            img: "/Images/microwaveOven.png",
            title: "A versatile microwave ideal for heating, cooking, and defrosting with ease.",
            price: "9,500",
        },
        {
            id: 34,
            img: "/Images/toaster.png",
            title: "A 2-slice toaster with browning controls for customized crispiness.",
            price: "5500",
        },
        {
            id: 35,
            img: "/Images/oven.png",
            title: "A multipurpose oven designed for baking, grilling, and toasting with precision.",
            price: "9999",
        },
        {
            id: 36,
            img: "/Images/washingMachine.png",
            title: "A fully automatic washing machine with deep-clean technology and low power usage.",
            price: "27,500",
        },
        {
            id: 37,
            img: "/Images/vecumCleaner.png",
            title: "A high-performance vacuum cleaner ideal for dust, pet hair, and deep cleaning.",
            price: "46,555",
        }
    ]

export const HomeAppliances = () => {

    const { addToCart } = useCart();

    const navigate = useNavigate();
    const handleGoBackButton = () => {
        navigate(-1);
    }

    

    const [product, setProducts] = useState(homeAppliancesProducts);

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

                                     <NavLink to={`/home-appliances/${item.id}`}> <img src={item.img} className="card-img-top p-2" height="180px" style={{ objectFit: "contain" }} /> </NavLink>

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