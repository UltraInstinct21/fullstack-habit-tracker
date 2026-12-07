import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Admin = () => {
    const [users, setUsers] = useState([]);
    const [email, setEmail] = useState("");
    const [msg, setMsg] = useState(null);
    const navigate = useNavigate();

    const fetchUsers = () => {
        api.get("/api/admin/users")
            .then((res) => setUsers(res.data))
            .catch(() => navigate("/habits"));
    };

    useEffect(() => { fetchUsers(); }, []);

    const handleMakeAdmin = async () => {
        if (!email) return;
        try {
            const res = await api.patch("/api/admin/make-admin", { email });
            setMsg({ ok: true, text: res.data.message });
            setEmail("");
            fetchUsers();
        } catch (err) {
            setMsg({ ok: false, text: err.response?.data?.message || "Failed" });
        }
    };

    return (
        <div className="p-6 md:p-10 space-y-6">
            <h1 className="text-2xl font-bold">Admin Panel — Users</h1>

            {/* Make Admin */}
            <div className="flex items-end gap-3 p-4 rounded-lg border border-border">
                <div className="flex-1">
                    <label className="text-sm text-muted-foreground mb-1 block">Promote user to admin</label>
                    <Input
                        placeholder="Enter email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <Button onClick={handleMakeAdmin}>Make Admin</Button>
                {msg && (
                    <p className={`text-sm ${msg.ok ? "text-green-400" : "text-red-400"}`}>
                        {msg.text}
                    </p>
                )}
            </div>

            {/* Users table */}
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
