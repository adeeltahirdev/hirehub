
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

function Sidebar({ title, navigation }) {
  return (
    <aside className="dashboard-sidebar">
      <NavLink to="/" className="sidebar-brand">
        hirehub<span>.</span>
      </NavLink>

      <div className="sidebar-role">
        <span className="sidebar-role-label">WORKSPACE</span>
        <h3>{title}</h3>
      </div>

      <nav className="sidebar-navigation">
        {navigation.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-user">
          <div className="sidebar-avatar">A</div>

          <div className="sidebar-user-info">
            <strong>Alex Morgan</strong>
            <span>{title}</span>
          </div>
        </div>

        <button className="sidebar-signout">
          Sign out
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
