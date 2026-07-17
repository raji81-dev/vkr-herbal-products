import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function OrderPlaced(cart) {
    const navigate = useNavigate();

    useEffect(() => {
        // Redirect to home after 3 seconds
        const timer = setTimeout(() => {
            navigate("/home");
        }, 3000);
      
        return () => clearTimeout(timer);
    }, [navigate]);
    console.log(cart)
    if(cart.length!==0){
        cart.cart.length=0;
        console.log(cart.cart.length)
    }
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <img 
                src="https://i.gifer.com/VAyR.gif" 
                alt="Order Success" 
                className="w-48 h-48"
            />
            <h1 className="text-3xl font-bold text-green-700 mt-4">Order Placed Successfully!</h1>
            <p className="text-lg text-gray-600 mt-2">Thank you for shopping with us. Redirecting to home...</p>
        </div>
    );
}
