import React, { useEffect } from "react";
import { Navigate } from "react-router-dom";

const Register = () => {
  useEffect(() => {
    document.title = "Admin Login | AS Full Home Deep Cleaning Service";
  }, []);

  return <Navigate to="/login" replace />;
};

export default Register;
