import { Link } from 'react-router-dom';
import { Users, Settings, BarChart3, Clock } from 'lucide-react';

const HomePage = () => {
  const quickActions = [
    {
      title: '员工管理',
      description: '查看和管理所有员工信息',
      icon: Users,
      path: '/employees',
      colorClass: 'blue',
    },
    {
      title: '系统设置',
      description: '配置系统参数和设置',
      icon: Settings,
      path: '/settings',
      colorClass: 'gray',
    },
  ];

  return (
    <div className="homepage-section">
      <div className="homepage-container">
        {/* 欢迎区域 */}
        <div className="homepage-welcome">
          <h1 className="carbon-type-h2">欢迎使用员工管理系统</h1>
          <p className="carbon-type-body-02 carbon-text-secondary">
            高效管理员工信息，提升企业人力资源管理效率
          </p>
          <div className="homepage-welcome-subtitle">
            <Clock size={16} className="carbon-text-tertiary" />
            <span className="carbon-type-label-01 carbon-text-tertiary">系统已正常运行</span>
          </div>
        </div>

        {/* 快速操作 */}
        <div className="carbon-card carbon-shadow carbon-radius-lg carbon-spacing-05">
          <h2 className="carbon-type-h4 carbon-text-primary carbon-spacing-04">快速操作</h2>
          <div className="quick-actions-grid">
            {quickActions.map((action) => {
              const IconComponent = action.icon;
              return (
                <Link
                  key={action.path}
                  to={action.path}
                  className="quick-action-card"
                >
                  <div className={`quick-action-icon-wrapper ${action.colorClass}`}>
                    <IconComponent size={24} className="quick-action-icon" />
                  </div>
                  <div className="quick-action-content">
                    <h3 className="quick-action-title">{action.title}</h3>
                    <p className="quick-action-description">{action.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* 系统信息 */}
        <div className="carbon-card carbon-shadow carbon-radius-lg carbon-spacing-05" style={{ marginTop: '1.5rem' }}>
          <h2 className="carbon-type-h4 carbon-text-primary carbon-spacing-04">系统信息</h2>
          <div className="system-info-grid">
            <div className="system-info-item">
              <p className="system-info-label">版本</p>
              <p className="system-info-value">v1.0.0</p>
            </div>
            <div className="system-info-item">
              <p className="system-info-label">部署环境</p>
              <p className="system-info-value">开发环境</p>
            </div>
            <div className="system-info-item">
              <p className="system-info-label">技术栈</p>
              <p className="system-info-value">React + SpringBoot</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
