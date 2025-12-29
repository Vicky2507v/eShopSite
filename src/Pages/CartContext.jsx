import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    
    
    // Load from localStorage
    const [cartItems, setCartItems] = useState(() => {
        const saved = localStorage.getItem("cartItems");
        return saved ? JSON.parse(saved) : [];
    });

    // Add item
    const addToCart = (product) => {

        const numberPrice = Number(product.price.replace(/,/g, ""));
        // if already exist
        const exists = cartItems.find((item) => item.id === product.id);

        if (exists) {
            setCartItems(prev =>
                prev.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            );
        } else {
            setCartItems(prev => [...prev, {
                ...product,
                price: numberPrice,
                quantity: 1
            }]);
        }
    };

    // Remove item
    const removeFromCart = (id) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
    };

    // Clear cart
    const clearCart = () => setCartItems([]);

    // Calculate total
    const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    // Save to localStorage
    useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }, [cartItems]);

    // update the qty
    const updateQuantity = (id, qty) => {
        setCartItems( prev=> 
            prev.map(item => item.id === id ? {...item, quantity : qty } : item )
        );
    };

    return (
        <CartContext.Provider 
        value={{
            updateQuantity,
            cartItems,
            addToCart,
            removeFromCart,
            clearCart,
            totalItems,
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);






