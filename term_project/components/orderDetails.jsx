const OrderDetails = ({orderData, onViewReceipt}) => {
    if(!orderData) return null; //When there is no existing order data
    const { client, serviceType, status, route, cargoWeight } = orderData;

    //Show green/red depending on service status
    let statusColor = status === "Completed"? "red": "green";

    return ( 
        <div className ="orderDetails" style={{ borderCollapse: "collapse", width: "100%" }} border="1" cellPadding="8">
            <h2> Order Details </h2>
            <h4> {serviceType} </h4>
            <p><b>Client</b> {client} </p>
            <p><b>Status</b><span style={{color: statusColor}}> {status} </span></p> 
            <p><b>Service Type</b> {serviceType} </p>
            <p><b>Route</b> {route} </p>
            <p><b>Cargo Weight</b> {cargoWeight} </p>

            <div className = "receipt-action">
                <button onClick = {onViewReceipt} className = "view-receipt-btn"> View Receipt </button>
            </div>
        </div>  
    );
}

export default OrderDetails;