import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthProvider";

function Login() {
  const navigate = useNavigate();
  const [, setAuthUser] = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const userInfo = {
      email: data.email,
      password: data.password,
    };

    try {
      const res = await axios.post(
        import.meta.env.VITE_API_URL + "/user/login",
        userInfo
      );

      if (res.data?.user) {
        toast.success("Logged in Successfully");

        document.getElementById("my_modal_3")?.close();

        setAuthUser(res.data.user);
        localStorage.setItem("Users", JSON.stringify(res.data.user));

        navigate("/");
      } else {
        toast.error("Login failed");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Server error");
    }
  };

  return (
    <dialog id="my_modal_3" className="modal">
      <div className="modal-box max-w-2xl p-0 overflow-hidden">

        {/* Close button */}
        <button
          type="button"
          className="btn btn-sm btn-circle btn-ghost absolute right-3 top-3 z-10"
          onClick={() => document.getElementById("my_modal_3")?.close()}
        >
          ✕
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2">

          {/* LEFT SIDE */}
          <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-purple-500 to-pink-500 text-white p-8">
            <h2 className="text-3xl font-bold mb-3">Welcome Back 👋</h2>
            <p className="opacity-90">
              Login to continue exploring premium features.
            </p>
          </div>

          {/* RIGHT SIDE */}
          <div className="p-8">
            <h3 className="text-2xl font-bold mb-6 text-gray-800">
              Login
            </h3>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

              {/* Email */}
              <div>
                <label className="block text-sm font-medium mb-1">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
                  {...register("email", { required: true })}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    Email is required
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium mb-1">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
                  {...register("password", { required: true })}
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">
                    Password is required
                  </p>
                )}
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full py-2 rounded-lg bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold hover:opacity-90 transition"
              >
                Login
              </button>
            </form>

            {/* Signup link */}
            <p className="text-center text-sm mt-4">
              Don’t have an account?{" "}
              <Link
                to="/signup"
                className="text-blue-500 underline"
                onClick={() =>
                  document.getElementById("my_modal_3")?.close()
                }
              >
                Signup
              </Link>
            </p>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default Login;