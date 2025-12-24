import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface LoginProps {
    setToken: (token: string) => void;
}
interface LoginResponse {
    accessToken: string;
    role: string;
    profileId: number;
}

const Login = ({ setToken }: LoginProps) => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async () => {
        try {
            setLoading(true);

            const response = await axios.post<LoginResponse>(
                "https://freshwayz.dexpertsystems.com/auth/login",
                {
                    username,
                    password,
                }
            );

            const { accessToken, role, profileId } = response.data;


            // Store auth data
            localStorage.setItem("accessToken", accessToken);
            localStorage.setItem("role", role);
            localStorage.setItem("profileId", profileId.toString());

            setToken(accessToken);

            toast.success("Login successful");
            navigate("/", { replace: true });
        } catch (error) {
            console.error(error);
            toast.error("Invalid username or password");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <div className="w-full max-w-md p-6 border rounded-lg bg-white shadow">
                <h2 className="text-2xl font-bold mb-4 text-center">Admin Login</h2>

                <Input
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="mb-3"
                />

                <Input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mb-4"
                />

                <Button
                    className="w-full"
                    onClick={handleLogin}
                    disabled={loading}
                >
                    {loading ? "Logging in..." : "Login"}
                </Button>
            </div>
        </div>
    );
};

export default Login;
