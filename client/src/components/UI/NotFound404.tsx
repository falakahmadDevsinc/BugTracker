import React from "react";
import notFound from "../../assets/NotFound404/notFound404.svg";
import { useLocation } from "react-router-dom";

const NotFound404 = () => {
  const location = useLocation();
  return (
    <div className="flex flex-col items-center justify-center bg-base-100 text-center">
      <img src={notFound} alt="404 Not Found" className="max-w-md w-full" />
      <p className="text-lg text-base-content/80 font-semibold mb-2">
        The requested URL{" "}
        <code className="bg-base-200 px-2 rounded">{location.pathname}</code>{" "}
        was not found.
      </p>
      <p className="text-lg text-base-content/80 font-semibold">
        Please enter a valid URL to continue.
      </p>
    </div>
  );
};

export default NotFound404;
