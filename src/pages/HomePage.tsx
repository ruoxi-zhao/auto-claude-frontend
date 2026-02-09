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
    <section className="homepage-section">
      <div className="homepage-container">
        <div className="page-header">
          <div className="header-content">
            <div className="title-section">
              <BarChart3 className="page-icon" size={32} />
              <h1>员工管理系统</h1>
            </div>
          </div>
        </div>

        {/* 欢迎区域 */}
        <div className="homepage-welcome">
          <h2>欢迎使用员工管理系统</h2>
          <p>高效管理员工信息，提升企业人力资源管理效率</p>
          <div className="homepage-welcome-subtitle">
            <Clock size={16} />
            <span>系统已正常运行</span>
          </div>
        </div>

        {/* 快速操作 */}
        <div className="homepage-actions">
          <h3>快速操作</h3>
          <div className="quick-actions-grid">
            {quickActions.map((action) => {
              const IconComponent = action.icon;
              return (
                <Link
                  key={action.path}
                  to={action.path}
                  className="quick-action-card"
                >
                  <div className="carbon-flex carbon-items-start carbon-gap-05">
                    <div className={`quick-action-icon-wrapper ${action.colorClass}`}>
                      <IconComponent className="quick-action-icon" size={24} />
                    </div>
                    <div className="quick-action-content">
                      <h4 className="quick-action-title">{action.title}</h4>
                      <p className="quick-action-description">{action.description}</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* 系统信息 */}
        <div className="homepage-recent-activity">
          <h3>系统信息</h3>
          <dl className="system-info-grid">
            <div className="system-info-item">
              <dt className="system-info-label">版本</dt>
              <dd className="system-info-value">v1.0.0</dd>
            </div>
            <div className="system-info-item">
              <dt className="system-info-label">部署环境</dt>
              <dd className="system-info-value">开发环境</dd>
            </div>
            <div className="system-info-item">
              <dt className="system-info-label">技术栈</dt>
              <dd className="system-info-value">React + SpringBoot</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
};

export default HomePage;
