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
    <section className="homepage-section carbon-bg-secondary">
      <div className="homepage-container">
        <div className="page-header carbon-bg-primary carbon-border-bottom">
          <div className="header-content">
            <div className="title-section carbon-flex carbon-items-center carbon-gap-04">
              <BarChart3 className="page-icon carbon-text-interactive" size={32} />
              <h1 className="carbon-type-h2 carbon-text-primary">员工管理系统</h1>
            </div>
          </div>
        </div>

        {/* 欢迎区域 */}
        <div className="homepage-welcome carbon-bg-primary carbon-shadow carbon-radius-lg">
          <h2 className="carbon-type-h2 carbon-text-primary">欢迎使用员工管理系统</h2>
          <p className="carbon-type-body-02 carbon-text-secondary">高效管理员工信息，提升企业人力资源管理效率</p>
          <div className="homepage-welcome-subtitle carbon-flex carbon-items-center carbon-gap-03">
            <Clock size={16} />
            <span className="carbon-type-body-01 carbon-text-tertiary">系统已正常运行</span>
          </div>
        </div>

        {/* 快速操作 */}
        <div className="homepage-actions">
          <h3 className="carbon-type-h3 carbon-text-primary">快速操作</h3>
          <div className="quick-actions-grid carbon-grid carbon-gap-06">
            {quickActions.map((action) => {
              const IconComponent = action.icon;
              return (
                <Link
                  key={action.path}
                  to={action.path}
                  className="quick-action-card carbon-card carbon-card-interactive carbon-shadow-hover carbon-radius-md"
                >
                  <div className="carbon-flex carbon-items-start carbon-gap-05">
                    <div className={`quick-action-icon-wrapper carbon-radius-md ${action.colorClass}`}>
                      <IconComponent className="quick-action-icon carbon-text-inverse" size={24} />
                    </div>
                    <div className="quick-action-content">
                      <h4 className="quick-action-title carbon-type-h4 carbon-text-primary">{action.title}</h4>
                      <p className="quick-action-description carbon-type-body-01 carbon-text-secondary">{action.description}</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* 系统信息 */}
        <div className="homepage-recent-activity carbon-bg-primary carbon-shadow carbon-radius-lg">
          <h3 className="carbon-type-h3 carbon-text-primary">系统信息</h3>
          <dl className="system-info-grid carbon-grid carbon-gap-05">
            <div className="system-info-item carbon-bg-secondary carbon-radius-md">
              <dt className="system-info-label carbon-type-label-01 carbon-text-tertiary">版本</dt>
              <dd className="system-info-value carbon-type-h4 carbon-text-primary">v1.0.0</dd>
            </div>
            <div className="system-info-item carbon-bg-secondary carbon-radius-md">
              <dt className="system-info-label carbon-type-label-01 carbon-text-tertiary">部署环境</dt>
              <dd className="system-info-value carbon-type-h4 carbon-text-primary">开发环境</dd>
            </div>
            <div className="system-info-item carbon-bg-secondary carbon-radius-md">
              <dt className="system-info-label carbon-type-label-01 carbon-text-tertiary">技术栈</dt>
              <dd className="system-info-value carbon-type-h4 carbon-text-primary">React + SpringBoot</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
};

export default HomePage;
