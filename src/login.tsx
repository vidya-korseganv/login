import { useForm } from "react-hook-form";

type LoginForm = {
  username: string;
  mobile: string;
  password: string;
};

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>();

  const onSubmit = (data: LoginForm) => {
    console.log(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-[400px] bg-white p-8 rounded-lg shadow-lg"
      >
        <h1 className="text-3xl font-bold text-center mb-6">
          Login
        </h1>

        {/* Username */}
        <div className="mb-4">
          <label className="block mb-2 font-medium">
            Username
          </label>

          <input
            type="text"
            placeholder="Enter username"
            className="w-full border p-2 rounded"
            {...register("username", {
              required: "Username is required",
              minLength: {
                value: 3,
                message:
                  "Username must be at least 3 characters",
              },
            })}
          />

          {errors.username && (
            <p className="text-red-500 text-sm mt-1">
              {errors.username.message}
            </p>
          )}
        </div>

        {/* Mobile Number */}
        <div className="mb-4">
          <label className="block mb-2 font-medium">
            Mobile Number
          </label>

          <input
            type="tel"
            placeholder="Enter mobile number"
            className="w-full border p-2 rounded"
            {...register("mobile", {
              required: "Mobile number is required",
              pattern: {
                value: /^[0-9]{10}$/,
                message:
                  "Mobile number must contain exactly 10 digits",
              },
            })}
          />

          {errors.mobile && (
            <p className="text-red-500 text-sm mt-1">
              {errors.mobile.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="mb-2">
          <label className="block mb-2 font-medium">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter password"
            className="w-full border p-2 rounded"
            {...register("password", {
              required: "Password is required",
              pattern: {
                value:
                  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
                message:
                  "Password does not meet requirements",
              },
            })}
          />

          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Password Instructions */}
        <div className="bg-gray-100 p-3 rounded text-sm mb-4">
          <p className="font-semibold mb-1">
            Password Requirements:
          </p>

          <ul className="list-disc pl-5">
            <li>Minimum 8 characters</li>
            <li>At least 1 uppercase letter</li>
            <li>At least 1 lowercase letter</li>
            <li>At least 1 number</li>
            <li>At least 1 special character</li>
          </ul>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;