import Navbar from "@/components/Navbar";

export default function SignupPage() {
    return (
      <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 flex bg-gradient-to-b from-sky-200 to-white items-center justify-center">
        <div className="w-full max-w-md bg-white rounded-lg shadow p-8">
          <h1 className="text-2xl font-semibold text-center text-gray-800 mb-6">
            Sign Up
          </h1>
  
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-sky-300"
              />
            </div>
  
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email / Mobile no
              </label>
              <input
                type="email"
                placeholder="Enter your email / mobile no"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-sky-300"
              />
            </div>
  
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="Create a password"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-sky-300"
              />
            </div>
  
            <button
              type="submit"
              className="w-full bg-sky-600 hover:bg-sky-700 text-white font-medium py-2 rounded-lg"
            >
              Sign Up
            </button>
          </form>
  
          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-2 text-gray-500">or</span>
            </div>
          </div>
  
          {/* Google Signup */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-lg py-2 hover:bg-gray-50"
          >
            <svg
              className="w-5 h-5"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
            >
              <path
                fill="#EA4335"
                d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.64 30.3 0 24 0 14.64 0 6.54 5.84 2.46 14.3l7.94 6.17C12.48 13.25 17.74 9.5 24 9.5z"
              />
              <path
                fill="#34A853"
                d="M46.98 24.55c0-1.61-.15-3.15-.43-4.55H24v9.09h12.94c-.56 2.85-2.26 5.27-4.79 6.9l7.73 6c4.53-4.18 7.1-10.36 7.1-17.44z"
              />
              <path
                fill="#4A90E2"
                d="M9.4 28.47A14.5 14.5 0 0 1 8 24c0-1.54.27-3.02.76-4.47L.82 13.3C-.3 16.01-1 19.04-1 22.24c0 3.14.66 6.13 1.84 8.84l8.56-2.61z"
              />
              <path
                fill="#FBBC05"
                d="M24 48c6.48 0 11.93-2.14 15.91-5.81l-7.73-6c-2.13 1.43-4.79 2.27-8.18 2.27-6.26 0-11.52-3.75-13.6-9.01l-8.56 2.61C6.54 42.16 14.64 48 24 48z"
              />
            </svg>
            <span className="text-gray-700 font-medium">Sign up with Google</span>
          </button>
  
          <p className="mt-4 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <a href="/login" className="text-sky-600 hover:underline">
              Log in
            </a>
          </p>
        </div>
      </div>
      </>
    );
  }
  