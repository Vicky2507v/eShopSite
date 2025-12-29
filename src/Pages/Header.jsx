import { NavLink } from "react-router-dom";
import { CiShoppingCart } from "react-icons/ci";
import { CiStar } from "react-icons/ci";


export const Header = () => {
    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm ps-3 pe-3">

                {/* Logo */}
                <NavLink to="/" className="navbar-brand d-flex align-items-center">
                    <img
                        src="/Images/eshop.png"
                        alt="Logo"
                        style={{ width: "120px", height: "auto" }}
                    />
                </NavLink>

                {/* Toggle Button */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Main Content */}
                <div className="collapse navbar-collapse" id="navbarSupportedContent">

                    {/* LEFT MENU */}
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/">Home</NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/registration">Registration</NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/login">Login</NavLink>
                        </li>

                        
                        
                        {/* DROPDOWN */}
                        <li className="nav-item dropdown">
                            <NavLink
                                className="nav-link dropdown-toggle"
                                id="navbarDropdown"
                                role="button"
                                data-bs-toggle="dropdown"
                            >
                                Categories
                            </NavLink>

                            <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                                <li><NavLink className="dropdown-item" to="/tech-products">Tech Products</NavLink></li>
                                <li><NavLink className="dropdown-item" to="/men">Men's Wear</NavLink></li>
                                <li><NavLink className="dropdown-item" to="/woman">Woman's Wear</NavLink></li>
                                <li><NavLink className="dropdown-item" to="/home-appliances">Home Appliances</NavLink></li>
                                <li><NavLink className="dropdown-item" to="/children">Kids Wear</NavLink></li>
                            </ul>
                        </li>
                    </ul>

                    {/* SEARCH BAR */}
                    <form className="d-flex me-3">
                        <input
                            className="form-control me-2"
                            type="search"
                            placeholder="Search"
                        />
                        <button className="btn btn-outline-primary" type="submit">
                            Search
                        </button>
                    </form>

                    {/* CART + STAR ICONS */}
                    <div className="d-flex align-items-center fs-3 gap-3">
                        <NavLink to="/add-to-cart">  <CiShoppingCart style={{ cursor: "pointer" }} /> </NavLink>
                        <NavLink to="/bookmark">  <CiStar style={{ cursor: "pointer" }} /> </NavLink>
                    </div>

                </div>
            </nav>

        </>
    );
};
