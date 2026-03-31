import { useState, useEffect } from "react";

function Hooks() {
    const [cart, setCart] = useState([]);
    const [timeLeft, setTimeLeft] = useState(null);

    useEffect(() => {
        let timer;
      
        if (timeLeft !== null && timeLeft > 0) {
            timer = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            clearInterval(timer); 
        }
        
        
        return () => clearInterval(timer);
    }, [timeLeft]);


    const formatTime = (seconds) => {
        if (seconds === null) return "";
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    const addToCart = () => {
       
        const newItem = { id: Date.now(), name: `Item ${cart.length + 1}` };
        setCart([...cart, newItem]);
        
        
        setTimeLeft(300);
    };

    const clearCart = () => {
        setCart([]);
        setTimeLeft(null); 
    };

    return (
        <div className="container py-5 text-center">
            <h2 className="mb-4 fw-bold">🛒 Simple Cart</h2>
            
            <div className="mb-4">
                <button 
                    onClick={addToCart} 
                    className="btn btn-primary me-3 px-4 py-2 fw-bold shadow-sm"
                >
                    + Add to Cart
                </button>
                
                <button 
                    onClick={clearCart} 
                    disabled={cart.length === 0}
                    className="btn btn-danger px-4 py-2 fw-bold shadow-sm"
                >
                    🗑️ Clear Data
                </button>
            </div>

            {/* Timer Display */}
            {timeLeft !== null && (
                <div className="mb-4">
                    <div className="alert alert-warning d-inline-block px-5 py-3 fw-bold fs-3 shadow-sm mb-0">
                        ⏱️ Time Left: <span className="text-danger">{formatTime(timeLeft)}</span>
                        
                        {/* Show "Time is up" when it reaches 0 */}
                        {timeLeft === 0 && (
                            <div className="fs-5 mt-2 text-danger">Time is up!</div>
                        )}
                    </div>
                </div>
            )}

            {/* Cart Items List */}
            <div className="card shadow-sm mx-auto border-0" style={{ maxWidth: "400px" }}>
                <div className="card-header bg-light border-bottom fw-bold py-3 text-dark">
                    Cart Items ({cart.length})
                </div>
                <div className="card-body p-0">
                    {cart.length === 0 ? (
                        <p className="text-muted p-4 mb-0">Your cart is empty.</p>
                    ) : (
                        <ul className="list-group list-group-flush text-start">
                            {cart.map((item) => (
                                <li key={item.id} className="list-group-item py-3 px-4">
                                    {item.name}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Hooks;
