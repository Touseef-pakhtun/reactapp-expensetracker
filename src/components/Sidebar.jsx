import { Link } from "react-router-dom";
import './sidebar.css';

const Sidebar = () => {
    const navItems = [
        { icon: 'fa-home', label: 'Home', color: '#ff6b6b', path: '/' },
        { icon: 'fa-list', label: 'List', color: '#4ecdc4', path: '/list' },
        { icon: 'fa-info-circle', label: 'Info', color: '#45b7d1', path: '/info' },
        { icon: 'fa-plus-circle', label: 'Add', color: '#a29bfe', path: '/add' }
    ];

    return (
        <nav className="sidebar">
            {navItems.map((item, index) => (
                <li key={index} className="sidebar-item" style={{ '--item-color': item.color }}>
                    <Link to={item.path}>
                        <i className={`fa ${item.icon}`}></i>
                        <span className="sidebar-label">{item.label}</span>
                    </Link>
                </li>
            ))}
        </nav>
    )
}

export default Sidebar