const Header = ({heading}) => {
    return ( 
        <div className = "appHeader">
            <h1>{heading}</h1>
            <h2>View and manage orders below.</h2> 
        </div> );
}
 
export default Header;