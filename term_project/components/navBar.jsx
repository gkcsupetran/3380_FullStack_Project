const NavBar = () => {
    const navItems = [{name: "Home", href: "#"},
                      {name: "Orders", href: "#"},
                      {name: "Clients", href: "#"},
                      {name: "Drivers", href: "#"},
                      {name: "Vehicles", href: "#"}
                     ]
    
    return ( 
        <nav className="navBar">
            <ul className="navbar-list">
                <li className="navbar-item"><a href="#" className="navbar-link">Home</a></li>
                <li className="navbar-item"><a href="#" className="navbar-link">Orders</a></li>
                <li className="navbar-item"><a href="#" className="navbar-link">Clients</a></li>
                <li className="navbar-item"><a href="#" className="navbar-link">Drivers</a></li>
                <li className="navbar-item"><a href="#" className="navbar-link">Vehicles</a></li>
            </ul>
        </nav>
    );
}
 
export default NavBar;