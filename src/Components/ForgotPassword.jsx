import { useState } from "react";
import { Link } from "react-router-dom";

export const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simulated DB email check
    const registeredEmails = ["test@gmail.com", "user@gmail.com"];

    if (!registeredEmails.includes(email)) {
      setError("Email is not registered");
      return;
    }

    setError("");
    alert("Password reset link sent to your email");
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body">
              <h3 className="text-center mb-3">Forgot Password</h3>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                {error && (
                  <div className="alert alert-danger py-2">
                    {error}
                  </div>
                )}

                <button className="btn btn-primary w-100 mb-3">
                  Send Reset Link
                </button>

                <div className="text-center">
                  <Link to="/login">Back to Login</Link>
                </div>
              </form>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
