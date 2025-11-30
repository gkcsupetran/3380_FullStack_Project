import OrderDetails from './orderDetails.jsx';
import Orders from './order.jsx';
import Receipt from './receipt.jsx';
import { useState, useEffect } from 'react'; 

const OrderSummary = () => {
    // 1. Add loading and error states for API fetching
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [view, setView] = useState(null);
    const [selectedOrder, setSelectedOrder] = useState(null);

    // 2. Use useEffect to fetch data when the component mounts
    useEffect(() => {
        const fetchOrders = async () => {
            try {
                // Adjust the URL to match your backend's running port and route
                const response = await fetch('http://localhost:3000/api/orders'); 
                
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                setOrders(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []); // Empty dependency array ensures this runs only once on mount

    //To allow user to view order details
    const handleViewDetails = (orderData) => { 
        setSelectedOrder(orderData); 
        setView('details');
    };

    //Switch from OrderDetails to Receipt
    const viewReceipt = () => { setView('receipt')};

    //Switch back to Details
    const returnToDetails = () => { setView('details')};

    // --- Conditional Rendering for Loading/Errors ---
    if (loading) {
        return <div>Loading orders...</div>;
    }

    if (error) {
        return <div>Error loading orders: {error}</div>;
    }
    // ------------------------------------------------

    if(view === 'receipt' && selectedOrder) {
        return <Receipt orderData={selectedOrder} onBack={returnToDetails} />;
    }

    // 3. Update the data passed to <Orders />
    return ( <>
        <table style={{ borderCollapse: "collapse", width: "100%" }} border="1" cellPadding="8">
            <thead><tr>
                    <th>Client</th>
                    <th>Service Type</th>
                    <th>Driver</th>
                    <th>Vehicle</th>
                    <th>Status</th>
                    <th>Action(s)</th>
                </tr></thead>
            <tbody>{orders.length === 0 ? 
                    (<tr><td colSpan="6"> There are no orders in the database. </td>
                    </tr>) : (orders.map(order => (
                        // Pass the entire order object to the Orders component
                        <Orders 
                             key={order._id} 
                             order={order} // Pass the order object directly
                             onViewDetails={() => handleViewDetails(order)}
                        />
                    )))} 
            </tbody>
        </table>

        {selectedOrder && view === 'details' && (<OrderDetails orderData={selectedOrder} onViewReceipt={viewReceipt}/> )} 
    </> );
}
 
export default OrderSummary;