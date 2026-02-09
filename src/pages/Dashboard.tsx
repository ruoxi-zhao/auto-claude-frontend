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
    <div className="dashboard-section carbon-bg-secondary">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1 className="carbon-type-h2 carbon-text-primary">仪表板</h1>
        </div>

        {/* 统计卡片 */}
        <div className="dashboard-metrics-grid">
          {stats.map((stat) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={stat.title}
                className="dashboard-metric carbon-card"
              >
                <div className="dashboard-metric-header carbon-flex carbon-justify-between carbon-items-start">
                  <div className="flex-1">
                    <p className="dashboard-metric-label carbon-type-body-01 carbon-text-secondary">
                      {stat.title}
                    </p>
                    <p className="dashboard-metric-value carbon-type-h1">
                      {stat.value}
                    </p>
                    <p className="carbon-text-tertiary carbon-type-label-01 carbon-spacing-02">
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
        <div className="dashboard-chart-card carbon-card carbon-spacing-05">
          <div className="dashboard-chart-header carbon-flex carbon-justify-between carbon-items-center carbon-border-bottom carbon-spacing-04">
            <h3 className="carbon-type-h4 carbon-text-primary">员工统计图表</h3>
          </div>
          <div className="carbon-flex carbon-items-center carbon-justify-center carbon-bg-secondary carbon-radius-md carbon-spacing-06" style={{ minHeight: '200px' }}>
            <p className="carbon-text-tertiary carbon-type-body-01">图表组件待开发</p>
          </div>
        </div>

        {/* 最近活动 */}
        <div className="dashboard-activity-section carbon-card carbon-spacing-05">
          <div className="dashboard-activity-header carbon-flex carbon-justify-between carbon-items-center carbon-border-bottom carbon-spacing-04">
            <h3 className="carbon-type-h4 carbon-text-primary">最近活动</h3>
          </div>
          <div className="dashboard-activity-list carbon-flex carbon-flex-col carbon-gap-03">
            <div className="dashboard-activity-item carbon-flex carbon-items-center carbon-gap-03 carbon-interactive carbon-radius-md">
              <div className="dashboard-activity-avatar carbon-avatar carbon-avatar-sm">
                <Users size={16} />
              </div>
              <div className="dashboard-activity-content">
                <p className="carbon-type-body-01 carbon-text-primary">新员工入职</p>
                <span className="carbon-type-label-01 carbon-text-tertiary">张三 于 2小时前加入公司</span>
              </div>
            </div>
            <div className="dashboard-activity-item carbon-flex carbon-items-center carbon-gap-03 carbon-interactive carbon-radius-md">
              <div className="dashboard-activity-avatar carbon-avatar carbon-avatar-sm">
                <UserCheck size={16} />
              </div>
              <div className="dashboard-activity-content">
                <p className="carbon-type-body-01 carbon-text-primary">员工信息更新</p>
                <span className="carbon-type-label-01 carbon-text-tertiary">李四 更新了个人信息</span>
              </div>
            </div>
            <div className="dashboard-activity-item carbon-flex carbon-items-center carbon-gap-03 carbon-interactive carbon-radius-md">
              <div className="dashboard-activity-avatar carbon-avatar carbon-avatar-sm">
                <BarChart3 size={16} />
              </div>
              <div className="dashboard-activity-content">
                <p className="carbon-type-body-01 carbon-text-primary">报告生成</p>
                <span className="carbon-type-label-01 carbon-text-tertiary">月度员工报告已生成</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
