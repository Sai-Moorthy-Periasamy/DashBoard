import {Link} from 'react-router-dom';
function Navbar(){
    return <>
    <nav className="navbar navbar-expand-lg px-3">
        <Link className="navbar-brand" to="/">MyDashBoard</Link>
        <ul className="navbar-nav">
            <li className="nav-item mx-2"><Link class="nav-link" to="/">Home</Link></li>
            <li className="nav-item mx-2"><Link class="nav-link" to="/user">User</Link></li>
            <li className="nav-item mx-2"><Link class="nav-link" to="/profile">Profile</Link></li>
            <li className="nav-item mx-2"><Link class="nav-link" to="/setting">Settings</Link></li>
            <li className="nav-item mx-2"><Link class="nav-link" to="/help">Help</Link></li>
        </ul>
    </nav>
    </>
}
export default Navbar;