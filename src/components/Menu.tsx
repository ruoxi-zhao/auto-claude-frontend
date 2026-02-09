import { Link, useLocation } from 'react-router-dom';
import { Users, Settings, Home, BarChart3 } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/', label: '首页', icon: Home },
    { path: '/employees', label: '员工管理', icon: Users },
    { path: '/dashboard', label: '仪表板', icon: BarChart3 },
    { path: '/settings', label: '系统设置', icon: Settings },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <Link to="/" className="logo">
          <div className="logo-icon">EM</div>
          <span className="logo-text">员工管理系统</span>
        </Link>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${isActive(item.path) ? 'nav-item-active' : ''}`}
            >
              <IconComponent size={20} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;