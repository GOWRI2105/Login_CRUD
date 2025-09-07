import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";

// ✅ Validation schema
const schema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
  remember: yup.boolean(),
});

const LoginPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log("Login Data:", data);
    // TODO: Call backend API for authentication
    alert("Login submitted! Check console for data.");
    // On successful login, navigate to dashboard
    // navigate("/dashboard");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "0 auto" }}>
      <h2>Login</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Email field */}
        <div className="mb-3">
          <label>Email:</label>
          <input type="email" className="form-control" {...register("email")} />
          <p className="text-danger">{errors.email?.message}</p>
        </div>

        {/* Password field with show/hide */}
        <div className="mb-3">
          <label>Password:</label>
          <div className="input-group">
            <input
              type={showPassword ? "text" : "password"}
              className="form-control"
              {...register("password")}
            />
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <p className="text-danger">{errors.password?.message}</p>
        </div>

        {/* Remember me checkbox */}
        <div className="mb-3 form-check">
          <input type="checkbox" className="form-check-input" {...register("remember")} />
          <label className="form-check-label">Remember me</label>
        </div>

        {/* Submit button */}
        <button type="submit" className="btn btn-primary w-100">Login</button>
      </form>

      {/* Link to RegisterPage */}
      <p className="mt-3 text-center">
        Don’t have an account?{" "}
        <span
          style={{ color: "blue", cursor: "pointer", textDecoration: "underline" }}
          onClick={() => navigate("/register")}
        >
          Register here
        </span>
      </p>
    </div>
  );
};

export default LoginPage;
