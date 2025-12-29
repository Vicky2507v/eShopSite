import { FiArrowLeftCircle } from "react-icons/fi"
import { NavLink, useNavigate } from "react-router-dom";
import { CiShoppingCart } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { BiPurchaseTag } from "react-icons/bi";
import { useState } from "react";
import { useCart } from "../Pages/CartContext";
import { useAuth } from "../Pages/AuthContext";
import { toast } from "react-toastify";
// import { WishlistProvider } from "../../../../project/My_Shop/eShop/src/Pages/WishlistContext";

// array
export const techProducts = [
    {
        id: 1,
        img: "/Images/gamingCpu.png",
        title: "Built on next-gen architectures for superior efficiency and thermal stability.",
        price: "80,000",
    },
    {
        id: 2,
        img: "/Images/gaming-keyboard.png",
        title: "Light up your game. Fully customizable RGB lighting profiles let you personalize every key.",
        price: "1,20,000",
    },
    {
        id: 3,
        img: "/Images/gaming-laptop-2.jpg",
        title: "Affordable but fierce — this gaming laptop offers a solid GPU, a 144 Hz screen, and upgradable components.",
        price: "1,50,000",
    },
    {
        id: 4,
        img: "/Images/sound-system.png",
        title: "High-power subover for earth-shaking bass, Compact design, high fidelity.",
        price: "1,00,000",
    },
    {
        id: 5,
        img: "/Images/monitor.png",
        title: "Enjoy ultra-smooth gameplay with a high-refresh-rate display, low response time, and fast-paced action.",
        price: "90,000",
    },
    {
        id: 6,
        img: "/Images/GPU.png",
        title: "Experience cutting-edge ray tracing, AI-powered performance boosts, and ultra-smooth 4K gaming.",
        price: "1,50,500",
    },
    {
        id: 7,
        img: "/Images/headphones.png",
        title: "Enjoy powerful bass, crisp treble — all with seamless wireless connectivity and all-day comfort.",
        price: "1,20,000",
    },
    {
        id: 8,
        img: "/Images/ipad.png",
        title: "With a brilliant Retina display, fast processors, and all-day battery life, entertainment, and creativity.",
        price: "1,90,000",
    },
]

export const TechProducts = () => {

    const { user } = useAuth();
    const { addToCart } = useCart();
    const navigate = useNavigate();


    const handleAddToCart = (item) => {
        if (!user) {
            toast.warning("Please login first to add items to cart");
            navigate("/login");
            console.log("Logged user:", user);
            return;
        }
        addToCart(item);
        toast.success("Item added to cart");
    };

    const handleWishlist = (item) => {
        if (!user) {
            toast.info("Login required to use wishlist");
            navigate("/login");
            return;
        }
        // TODO: wishlist logic later
        toast.success("Added to wishlist");
    };

    const handleGoBackButton = () => {
        navigate(-1);
    }

    // products will change it's state.
    const [products, setProducts] = useState(techProducts);

    // convert the string into number. (/,/g, "") will remove the coma from string and Number(--) will parse it into number.

    const convertPrice = (price) => {
        return Number(price.replace(/,/g, ""));
    }

    // low to high - sort the price from products and set the products 
    const handleAscendingOrder = () => {
        const sorted = [...products].sort((a, b) => {
            return convertPrice(a.price) - convertPrice(b.price);
        })
        setProducts(sorted);
    }

    // high to low  sort the price from products and set the products
    const handleDescendingOrder = () => {
        const sorted = [...products].sort((a, b) => {
            return convertPrice(b.price) - convertPrice(a.price);
        })
        setProducts(sorted);
    }

    return (
        <div className="container mt-3">

            <FiArrowLeftCircle size={35} onClick={handleGoBackButton} className="mb-3 cursor-pointer" />

            <div className="d-flex justify-content-end mb-3">
                <div className="dropdown">

                    <button className="btn btn-dark dropdown-toggle" type="button" data-bs-toggle="dropdown">
                        Sort By Price
                    </button>

                    <ul className="dropdown-menu">

                        <li className="dropdown-item" onClick={handleDescendingOrder} style={{ cursor: "pointer" }}>High to Low</li>
                        <li className="dropdown-item" onClick={handleAscendingOrder} style={{ cursor: "pointer" }}>Low to High</li>

                    </ul>

                </div>
            </div>

            <div className="row">
                {products.map((item) => (
                    <div className="col-md-3 mb-4" key={item.id}>
                        <div className="card shadow-sm h-100">

                            <NavLink to={`/tech-products/${item.id}`}> <img src={item.img} className="card-img-top p-2" height="180px" style={{ objectFit: "contain" }} /> </NavLink>

                            <div className="card-body">
                                <p className="card-text" style={{ height: "70px" }}>{item.title}</p>
                                <h5 className="fw-bold text-success">₹ {item.price}</h5>
                            </div>

                            <div className="px-3 pb-3">

                                <div className="d-flex justify-content-between mb-2">

                                    <button
                                        className="btn btn-outline-primary btn-sm"
                                        onClick={() => handleAddToCart(item)}>
                                        Add to Cart <CiShoppingCart size={18} />
                                    </button>

                                    <button className="btn btn-outline-danger btn-sm" onClick={() => handleWishlist}>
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
    );
};
