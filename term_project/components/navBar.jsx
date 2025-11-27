const NavBar = () => {
    const navItems = [{name: "Home", href: "#"},
                      {name: "Orders", href: "#"},
                      {name: "Clients", href: "#"},
                      {name: "Drivers", href: "#"},
                      {name: "Vehicles", href: "#"}
                     ]
    
    return ( 
        <nav class="navBar">
            <ul class="navbar-list">
                <li class="navbar-item"><a href="#" class="navbar-link">Home</a></li>
                <li class="navbar-item"><a href="#" class="navbar-link">Orders</a></li>
                <li class="navbar-item"><a href="#" class="navbar-link">Clients</a></li>
                <li class="navbar-item"><a href="#" class="navbar-link">Drivers</a></li>
                <li class="navbar-item"><a href="#" class="navbar-link">Vehicles</a></li>
            </ul>
        </nav>
    );
}
 
export default NavBar;