import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import api from "../lib/api";

const AdminRoute = () => {
    const [role, setRole] = useState(null);
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");

    useEffect(() => {
        if (!token) {
            setLoading(false);
            return;
        }
        api.get("/auth/current-user")
            .then((res) => setRole(res.data.role))
            .catch(() => setRole(null))
            .finally(() => setLoading(false));
    }, []);

    if (!token) return <Navigate to="/login" replace />;
    if (loading) return null;
    if (role !== "admin") return <Navigate to="/habits" replace />;

    return <Outlet />;
};

export default AdminRoute;
