import { BarChart3, Users, UserCheck, UserX } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    {
      title: '总员工数',
      value: '168',
      icon: Users,
      color: 'interactive',
      change: '+12%',
    },
    {
      title: '在职员工',
      value: '156',
      icon: UserCheck,
      color: 'success',
      change: '+8%',
    },
    {
      title: '离职员工',
      value: '12',
      icon: UserX,
      color: 'danger',
      change: '-3%',
    },
  ];

  return (
    <div className="dashboard-section">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>仪表板</h1>
        </div>

        {/* 统计卡片 */}
        <div className="dashboard-metrics-grid">
          {stats.map((stat) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={stat.title}
                className="dashboard-metric"
              >
                <div className="dashboard-metric-header">
                  <div className="flex-1">
                    <p className="dashboard-metric-label">
                      {stat.title}
                    </p>
                    <p className="dashboard-metric-value">
                      {stat.value}
                    </p>
                    <p className="carbon-text-tertiary carbon-type-label-01">
                      <span className={`dashboard-metric-trend ${stat.change.startsWith('+') ? 'up' : 'down'}`}>
                        {stat.change}
                      </span>{' '}
                      较上月
                    </p>
                  </div>
                  <div className={`dashboard-metric-icon ${stat.color === 'success' ? 'success' : stat.color === 'danger' ? 'danger' : ''}`}>
                    <IconComponent size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 图表区域 */}
        <div className="dashboard-chart-card">
          <div className="dashboard-chart-header">
            <h3>员工统计图表</h3>
          </div>
          <div className="carbon-flex carbon-items-center carbon-justify-center carbon-bg-secondary carbon-radius-md">
            <p className="carbon-text-tertiary">图表组件待开发</p>
          </div>
        </div>

        {/* 最近活动 */}
        <div className="dashboard-activity-section">
          <div className="dashboard-activity-header">
            <h3>最近活动</h3>
          </div>
          <div className="dashboard-activity-list">
            <div className="dashboard-activity-item">
              <div className="dashboard-activity-avatar">
                <Users size={16} />
              </div>
              <div className="dashboard-activity-content">
                <p>新员工入职</p>
                <span>张三 于 2小时前加入公司</span>
              </div>
            </div>
            <div className="dashboard-activity-item">
              <div className="dashboard-activity-avatar">
                <UserCheck size={16} />
              </div>
              <div className="dashboard-activity-content">
                <p>员工信息更新</p>
                <span>李四 更新了个人信息</span>
              </div>
            </div>
            <div className="dashboard-activity-item">
              <div className="dashboard-activity-avatar">
                <BarChart3 size={16} />
              </div>
              <div className="dashboard-activity-content">
                <p>报告生成</p>
                <span>月度员工报告已生成</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
