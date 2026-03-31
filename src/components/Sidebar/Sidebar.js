import './Sidebar.css';
import { NavLink } from 'react-router-dom';

function Sidebar() {
  return (
  <div className="Sidebar">
    <NavLink to="/products">products</NavLink>
  </div>
  );
}

export default Sidebar;
