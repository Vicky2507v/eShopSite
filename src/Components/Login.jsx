import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../Service/supabase.js";

const loginWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
    });

    if (error) alert(error.message);
};

export const Login = () => {
    const [loginData, setLoginData] = useState({
        email: "",
        password: "",
        rememberMe: false,
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setLoginData({
            ...loginData,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const { error } = await supabase.auth.signInWithPassword({
            email: loginData.email,
            password: loginData.password,
        });

        if (error) {
            toast.error(error.message);
        } else {
            toast.success("Login successful");
            navigate("/");
        }
    };


    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-4">
                    <div className="card shadow">
                        <div className="card-body">
                            <h3 className="text-center mb-4">Login</h3>

                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        name="email"
                                        required
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="mb-3">
                                    <label>Password</label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        name="password"
                                        required
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="d-flex justify-content-between mb-3">
                                    <div className="form-check">
                                        <input
                                            type="checkbox"
                                            className="form-check-input"
                                            name="rememberMe"
                                            onChange={handleChange}
                                        />
                                        <label className="form-check-label">Remember Me</label>
                                    </div>

                                    <Link to="/forgot-password">Forgot Password?</Link>
                                </div>

                                <button className="btn btn-primary w-100 mb-3">
                                    Login
                                </button>

                                <hr />

                                <button
                                    type="button"
                                    className="btn btn-danger w-100"
                                    onClick={loginWithGoogle}
                                >
                                    Login with Google
                                </button>

                                <div className="text-center mt-3">
                                    <span>Don't have an account? </span>
                                    <Link to="/registration">Register here</Link>
                                </div>
                            </form>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
