import { FiArrowLeftCircle } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useCart } from "../Pages/CartContext";
import { GoPlusCircle } from "react-icons/go";
import { FiMinusCircle } from "react-icons/fi";
import { useAuth } from "../Pages/AuthContext";

export const AddToCart = () => {

    const navigate = useNavigate();
    const { cartItems, removeFromCart, clearCart, updateQuantity } = useCart();

    const handleBack = () => navigate(-1);

    const handleIncreaseQty = (item) => {
        updateQuantity(item.id, item.quantity + 1);
    };

    const handleDecreaseQty = (item) => {
        if (item.quantity > 1) {
            updateQuantity(item.id, item.quantity - 1);
        }
    };

    // Calculate Grand Total
    const grandTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

    const { user } = useAuth();

    useEffect(() => {
        if (!user) {
            navigate("/login");
        }
    }, [user]);

    return (

        <div className="container py-4">

            {/* HEADER */}
            <div className="d-flex align-items-center mb-4">
                <FiArrowLeftCircle
                    size={35}
                    onClick={handleBack}
                    style={{ cursor: "pointer" }}
                />
                {/* <h2 className="ms-3 fw-bold">Your Cart</h2> */}
            </div>

            {/* EMPTY CART UI */}
            {cartItems.length === 0 ? (
                <div className="text-center mt-5">
                    <img
                        src="/Images/emptyCart.png"
                        width="120"
                        alt="empty-cart"
                        className="mb-3 opacity-75"
                    />
                    <h4>Your cart is empty</h4>
                    <p className="text-muted">Start adding items to your cart.</p>
                </div>
            ) : (
                <div className="row">

                    {/* LEFT SIDE – ITEMS */}
                    <div className="col-lg-8">

                        {cartItems.map((item, index) => (
                            <div
                                key={index}
                                className="d-flex align-items-center p-3 mb-3 shadow-sm rounded bg-white"
                            >
                                <img
                                    src={item.img}
                                    alt={item.title}
                                    width={90}
                                    className="rounded me-4 border"
                                />

                                <div className="flex-grow-1">
                                    <h5 className="fw-semibold">{item.title}</h5>
                                    <p className="text-muted mb-2">Price: ₹{item.price}</p>

                                    {/* QUANTITY BOX */}
                                    <div className="d-flex align-items-center">
                                        <FiMinusCircle
                                            size={24}
                                            style={{ cursor: "pointer" }}
                                            onClick={() => handleDecreaseQty(item)}
                                        />

                                        <span className="mx-3 fs-5 fw-bold">{item.quantity}</span>

                                        <GoPlusCircle
                                            size={24}
                                            style={{ cursor: "pointer" }}
                                            onClick={() => handleIncreaseQty(item)}
                                        />
                                    </div>

                                    <p className="fw-bold mt-2">
                                        Total: ₹{item.price * item.quantity}
                                    </p>
                                </div>

                                <button
                                    className="btn btn-outline-danger btn-sm"
                                    onClick={() => removeFromCart(item.id)}
                                >
                                    Remove
                                </button>
                            </div>
                        ))}

                        <button
                            className="btn btn-warning w-100 mt-3 fw-bold py-2"
                            onClick={clearCart}
                        >
                            Clear Cart
                        </button>
                    </div>

                    {/* RIGHT SIDE – SUMMARY */}
                    <div className="col-lg-4">
                        <div className="shadow-sm p-4 bg-white rounded sticky-top" style={{ top: "90px" }}>
                            <h4 className="fw-bold mb-3">Order Summary</h4>

                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">Items Count</span>
                                <span className="fw-semibold">{cartItems.length}</span>
                            </div>

                            <div className="d-flex justify-content-between mb-3">
                                <span className="text-muted">Grand Total</span>
                                <span className="fw-bold fs-5">₹{grandTotal}</span>
                            </div>

                            <button className="btn btn-primary w-100 py-2 fw-bold">
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>

                </div>
            )}

        </div>
    );
};


