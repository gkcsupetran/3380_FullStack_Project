import React from "react";

const Receipt = ({orderData, onBack}) => {
    if(!orderData) {return <div className = "receipt"> No receipt data available. </div>}
    const { _id, client, serviceType, route, cargo, driver, vehicle, cost, taxRate } = orderData;

    //Calculate Totals
    const subtotal = cost;
    const taxAmount = subtotal * (taxRate || 0);
    const finalAmount = subtotal + taxAmount;
    const currencyFormat = (amount) => `$${amount.toFixed(2)}`;

    const clientName = client?.name || client;
    const driverName = driver?.name || driver;
    const vehicleName = vehicle?.type || vehicle;

    return ( 
        <div className = "receipt">
            <h2 className = "receipt-title"> Official Transport Receipt </h2>
            <div className = "receipt-id">
                <p><b> Receipt ID: </b> {_id} </p>
            </div>

            <div className = "receipt-clientInfo">
                <h3>Client & Service</h3>
                <p><b>Client:</b> {clientName} </p>
                <p><b>Service:</b> {serviceType} </p>
                <p><b>Route:</b> {route} </p>
                <p><b>Cargo:</b> {cargo} </p>
            </div>

            <div className = "receipt-driverInfo">
                <h3>Logistics</h3>
                <p><b>Driver:</b> {driver} </p>
                <p><b>Vehicle:</b> {vehicle} </p>
            </div>

            <table className ="receipt-items">
                <thead>
                    <tr>
                        <th>Description</th>
                        <th className="text-right">Amount</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>{serviceType} Fee</td>
                        <td className = "text-right">{currencyFormat(subtotal)}</td>
                    </tr>
                </tbody>
            </table>

            <div className="receipt-summary">
                <p>Subtotal: <span className="text-right">{currencyFormat(subtotal)}</span></p>
                <p>Sales Tax: ({taxRate * 100}%) <span className="text-right">{currencyFormat(taxAmount)}</span></p>
                <div className="receipt-finalAmt">
                    <b><span>TOTAL:</span></b>
                    <b className="text-right">{currencyFormat(finalAmount)}</b>
                </div>
            </div>

            <button onClick={onBack} className="back-btn">
                &larr; Back to Order Details
            </button>
        </div>
    );
}
 
export default Receipt;