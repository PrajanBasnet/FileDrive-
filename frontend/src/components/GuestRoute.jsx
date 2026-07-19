import { useEffect,useState } from "react"
import { Navigate } from "react-router-dom"


function GuestRoute({children}){
    const [ isAuthenticated, SetIsAuthenticated]  = useState(null);
    useEffect(()=>{
        fetch("/api/auth/me")
        .then((res)=>{
            if(res.ok) SetIsAuthenticated(true);
            else SetIsAuthenticated(false);
        })
    },[]);
    if(isAuthenticated === null) return <p>Loading....</p>;
    if(isAuthenticated) return <Navigate to="/dashboard" replace />;
    return children;
}

export default GuestRoute;