import React from "react";

const Error = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-6">
            <div className="text-center">
                <h1 className="text-9xl font-extrabold text-gray-800">404</h1>

                <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 mt-4">
                    Oops! Page not found
                </h2>

                <p className="text-gray-500 mt-2 max-w-md mx-auto">
                    The page you are looking for might have been removed, had its name changed,
                    or is temporarily unavailable.
                </p>

                <div className="mt-6">
                    <a
                        href="/"
                        className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 transition duration-300"
                    >
                        Go Back Home
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Error;