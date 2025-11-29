import { FaHeart, FaTrash } from "react-icons/fa"

// Accept 'order' as a single prop which is the object from the backend
const Orders = ({order, onViewDetails=f=>f}) => {
    // Destructure properties from the order object
    const { client, serviceType, driver, vehicle, status } = order;

    // Access the name fields from the populated client, driver, and vehicle objects
    const clientName = client?.name || client; // Use a 'name' field, or fallback to the object if needed
    const driverName = driver?.name || driver;
    const vehicleName = vehicle?.type || vehicle; // Assuming 'type' is the field for vehicle name

    return ( <>
        <tr>
            {/* Display the names from the populated objects */}
            <td>{clientName}</td>
            <td>{serviceType}</td>
            <td>{driverName}</td>
            <td>{vehicleName}</td>
            <td>{status}</td>
            <td><button onClick={onViewDetails} className="view-details-btn"> View Order Details </button> </td>
        </tr>
    </>  );
}

 
export default Orders;