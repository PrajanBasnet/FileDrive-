import { useNavigate } from "react-router-dom";

function Logout() {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            const res = await fetch("/api/auth/logout", {
                method: "POST",
                credentials: "include"
            });

            if (!res.ok) {
                throw new Error("Logout failed");
            }

            navigate("/login");

        } catch (error) {
            console.error(error);
        }
    };

    return (
        <button onClick={handleLogout}>
            Logout
        </button>
    );
}

export default Logout;