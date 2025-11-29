// orderDetails.jsx
const OrderDetails = ({orderData, onViewReceipt}) => {
    if(!orderData) return null; //When there is no existing order data
    // Updated destructuring to get 'cargo' object
    const { client, serviceType, status, origin, destination, cargo } = orderData;
    
    // Access names from populated objects (assuming 'name' is the field)
    const clientName = client?.name || client;

    //Show green/red depending on service status
    // Note: Use 'in_progress' from the backend enum for accurate status checks
    let statusColor = status === "completed"? "red": "green"; 

    return ( 
        <div className ="orderDetails" style={{ borderCollapse: "collapse", width: "100%" }} border="1" cellPadding="8">
            <h2> Order Details </h2>
            <h4> {serviceType} </h4>
            <p><b>Client</b> {clientName} </p>
            <p><b>Status</b><span style={{color: statusColor}}> {status} </span></p> 
            <p><b>Service Type</b> {serviceType} </p>
            <p><b>Origin</b> {origin} </p>
            <p><b>Destination</b> {destination} </p>
            <p><b>Cargo Description</b> {cargo?.description || "N/A"} </p>

            <div className = "receipt-action">
                <button onClick = {onViewReceipt} className = "view-receipt-btn"> View Receipt </button>
            </div>
        </div>  
    );
}

export default OrderDetails;