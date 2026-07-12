import { Link } from "react-router-dom";
import './navbar.css';

function Navbar({pagename}) {
    return (
        <nav className="navbar">
            <div className="navbar-glow"></div>
            <button className="back-btn">
                <Link to={'/'}><span className="back-btn-icon">&lt;</span></Link>
            </button>
            <h2 className="page-title">{pagename}</h2>
            <div className="navbar-badge">
                <span className="badge-dot"></span>
                Expense Tracker
            </div>
        </nav>
    );
}

export default Navbar;