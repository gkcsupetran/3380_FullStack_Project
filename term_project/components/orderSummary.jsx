import OrderDetails from './orderDetails.jsx';
import Orders from './order';
import Receipt from './receipt.jsx';
import { useState } from 'react';
import {orders as orderList} from './orderList.js';

const OrderSummary = () => {
    const [orders, setOrders] = useState(orderList);
    const [view, setView] = useState(null);
    const [selectedOrder, setSelectedOrder] = useState(null);

    //To allow user to view order details
    const handleViewDetails = (orderData) => { 
        setSelectedOrder(orderData); 
        setView('details');
    };

    //Switch from OrderDetails to Receipt
    const viewReceipt = () => { setView('receipt')};

    //Switch back to Receipt
    const returnToDetails = () => { setView('details')};

    if(view === 'receipt' && selectedOrder) {
        return <Receipt orderData={selectedOrder} onBack={returnToDetails} />;
    }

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
            <tbody> {orders.length === 0 ? 
                    (<tr><td colSpan="6"> There are no orders in the database. </td>
                    </tr>) : (orders.map(order => (<Orders key = {order.id} {...order}
                             onViewDetails={() => handleViewDetails(order)}
                    />)))} 
            </tbody>
        </table>

        {selectedOrder && view === 'details' && (<OrderDetails orderData={selectedOrder} onViewReceipt={viewReceipt}/> )} 
    </> );
}
 
export default OrderSummary;