import { NavLink, useNavigate } from "react-router-dom"
import { Header } from "./Header";
import { Footer } from "./Footer";

export const ErrorPage = () => {

    const navigate = useNavigate();
    const handleGoBackButton = () => {
        navigate(-1);
    }

    return (
        <>
            <Header />

        <div className="container py-5 text-center">

            {/* 404 Heading */}
            <div className="row mb-4">
                <div className="col">
                    <h1 className="fw-bold display-5">404 - Page Not Found</h1>
                    <p className="text-muted">Oops! The page you are looking for doesn't exist.</p>
                </div>
            </div>

            {/* GIF Section */}
            <div className="row mb-4">
                <div className="col d-flex justify-content-center">
                    <img 
                        src="https://cdn.dribbble.com/users/722246/screenshots/3066818/404-page.gif"
                        alt="404 page"
                        className="img-fluid rounded"
                        style={{ maxWidth: "500px" }} 
                    />
                </div>
            </div>

            {/* Buttons Section */}
            <div className="row">
                <div className="col d-flex flex-column flex-md-row justify-content-center gap-3">

                    <button 
                        className="btn btn-primary px-4"
                        onClick={handleGoBackButton}
                    >
                        Go to Previous Page
                    </button>

                    <NavLink to="/" className="btn btn-danger px-4">
                        Go to Home Page
                    </NavLink>

                </div>
            </div>
        </div>

        <Footer />
        </>
    )
}