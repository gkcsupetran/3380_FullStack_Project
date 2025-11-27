import { FaHeart, FaTrash } from "react-icons/fa"

const Orders = ({client, serviceType, driver, vehicle, status, onViewDetails=f=>f}) => {
    return ( <>
        <tr>
            <td>{client}</td>
            <td>{serviceType}</td>
            <td>{driver}</td>
            <td>{vehicle}</td>
            <td>{status}</td>
            <td><button onClick={onViewDetails} className="view-details-btn"> View Order Details </button> </td>
        </tr>
    </>  );
}

 
export default Orders;