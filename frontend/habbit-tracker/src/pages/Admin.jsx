import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../lib/api";

const Admin = () => {
    const [users, setUsers] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        api.get("/api/admin/users")
            .then((res) => setUsers(res.data))
            .catch(() => navigate("/habits"));
    }, []);

    return (
        <div className="p-6 md:p-10">
            <h1 className="text-2xl font-bold mb-6">Admin Panel — Users</h1>
            <div className="overflow-x-auto rounded-lg border border-border">
                <table className="w-full text-sm">
                    <thead className="bg-muted/50 text-muted-foreground text-left">
                        <tr>
                            <th className="p-3 font-medium">Email</th>
                            <th className="p-3 font-medium">Username</th>
                            <th className="p-3 font-medium">Role</th>
                            <th className="p-3 font-medium">Habits</th>
                            <th className="p-3 font-medium">Provider</th>
                            <th className="p-3 font-medium">Last Active</th>
                            <th className="p-3 font-medium">Joined</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {users.map((u) => (
                            <tr key={u._id} className="hover:bg-muted/20">
                                <td className="p-3">{u.email}</td>
                                <td className="p-3">{u.username || "—"}</td>
                                <td className="p-3">
                                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                        u.role === "admin" ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                                    }`}>
                                        {u.role}
                                    </span>
                                </td>
                                <td className="p-3">{u.habitCount}</td>
                                <td className="p-3 text-muted-foreground">{u.authProvider}</td>
                                <td className="p-3 text-muted-foreground">
                                    {u.lastActive ? new Date(u.lastActive).toLocaleDateString() : "—"}
                                </td>
                                <td className="p-3 text-muted-foreground">
                                    {new Date(u.createdAt).toLocaleDateString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {users.length === 0 && (
                    <p className="p-6 text-center text-muted-foreground">No users found.</p>
                )}
            </div>
        </div>
    );
};

export default Admin;
