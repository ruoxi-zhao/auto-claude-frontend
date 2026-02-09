import { useState, useEffect } from 'react';
import {
  BarChart3,
  Users,
  UserCheck,
  UserX,
  Building2,
  Clock,
  FileText,
  UserPlus,
  Settings,
  ArrowRight,
} from 'lucide-react';

// Structured data interface for dashboard metrics
interface DashboardMetric {
  id: string;
  title: string;
  value: string | number;
  unit?: string;
  icon: React.ComponentType<{ size?: number }>;
  color: 'interactive' | 'success' | 'danger' | 'warning';
  change: string;
  changeType: 'increase' | 'decrease' | 'neutral';
  changePeriod: string;
}

// Structured data interface for recent activities
interface ActivityItem {
  id: string;
  type: 'hire' | 'update' | 'report' | 'leave' | 'system';
  title: string;
  description: string;
  timestamp: string;
  relativeTime: string;
}

// Structured data interface for department statistics
interface DepartmentStat {
  name: string;
  count: number;
  percentage: number;
}

// Loading state interface
interface DashboardState {
  loading: boolean;
  error: string | null;
  metrics: DashboardMetric[];
  activities: ActivityItem[];
  departmentStats: DepartmentStat[];
}

const Dashboard = () => {
  const [state, setState] = useState<DashboardState>({
    loading: true,
    error: null,
    metrics: [],
    activities: [],
    departmentStats: [],
  });

  // Simulate data fetching with loading state
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 800));

        // Structured metrics data
        const metricsData: DashboardMetric[] = [
          {
            id: 'total-employees',
            title: '总员工数',
            value: 168,
            unit: '人',
            icon: Users,
            color: 'interactive',
            change: '+12%',
            changeType: 'increase',
            changePeriod: '较上月',
          },
          {
            id: 'active-employees',
            title: '在职员工',
            value: 156,
            unit: '人',
            icon: UserCheck,
            color: 'success',
            change: '+8%',
            changeType: 'increase',
            changePeriod: '较上月',
          },
          {
            id: 'departments',
            title: '部门数量',
            value: 8,
            unit: '个',
            icon: Building2,
            color: 'warning',
            change: '+2',
            changeType: 'increase',
            changePeriod: '较上月',
          },
          {
            id: 'turnover-rate',
            title: '离职员工',
            value: 12,
            unit: '人',
            icon: UserX,
            color: 'danger',
            change: '-3%',
            changeType: 'decrease',
            changePeriod: '较上月',
          },
        ];

        // Structured activities data
        const activitiesData: ActivityItem[] = [
          {
            id: '1',
            type: 'hire',
            title: '新员工入职',
            description: '张三 于 2小时前加入公司，担任技术部工程师',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
            relativeTime: '2小时前',
          },
          {
            id: '2',
            type: 'update',
            title: '员工信息更新',
            description: '李四 更新了个人信息，联系方式已修改',
            timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
            relativeTime: '4小时前',
          },
          {
            id: '3',
            type: 'report',
            title: '报告生成',
            description: '月度员工报告已生成，包含部门分布分析',
            timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
            relativeTime: '6小时前',
          },
          {
            id: '4',
            type: 'leave',
            title: '离职手续完成',
            description: '王五 的离职手续已办理完成',
            timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
            relativeTime: '1天前',
          },
          {
            id: '5',
            type: 'system',
            title: '系统设置更新',
            description: '管理员更新了员工管理模块的权限配置',
            timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
            relativeTime: '2天前',
          },
        ];

        // Department statistics
        const departmentStatsData: DepartmentStat[] = [
          { name: '技术部', count: 45, percentage: 26.8 },
          { name: '市场部', count: 32, percentage: 19.0 },
          { name: '销售部', count: 28, percentage: 16.7 },
          { name: '人力资源', count: 18, percentage: 10.7 },
          { name: '财务部', count: 15, percentage: 8.9 },
          { name: '运营部', count: 15, percentage: 8.9 },
          { name: '客服部', count: 10, percentage: 6.0 },
          { name: '其他', count: 5, percentage: 3.0 },
        ];

        setState({
          loading: false,
          error: null,
          metrics: metricsData,
          activities: activitiesData,
          departmentStats: departmentStatsData,
        });
      } catch {
        setState((prev) => ({
          ...prev,
          loading: false,
          error: '数据加载失败，请刷新页面重试',
        }));
      }
    };

    fetchDashboardData();
  }, []);

  // Get activity icon based on type
  const getActivityIcon = (type: ActivityItem['type']) => {
    switch (type) {
      case 'hire':
        return UserPlus;
      case 'update':
        return Settings;
      case 'report':
        return FileText;
      case 'leave':
        return UserX;
      default:
        return Clock;
    }
  };

  // Get activity icon color class
  const getActivityIconClass = (type: ActivityItem['type']) => {
    switch (type) {
      case 'hire':
        return 'success';
      case 'update':
        return 'interactive';
      case 'report':
        return 'warning';
      case 'leave':
        return 'danger';
      default:
        return '';
    }
  };

  // Loading state component
  if (state.loading) {
    return (
      <div className="dashboard-section carbon-bg-secondary">
        <div className="dashboard-container">
          <div className="dashboard-header">
            <h1 className="carbon-type-h2 carbon-text-primary">仪表板</h1>
          </div>
          <div className="carbon-flex carbon-items-center carbon-justify-center carbon-spacing-06" style={{ minHeight: '400px' }}>
            <div className="carbon-type-body-01 carbon-text-secondary">
              <span className="carbon-spacing-02">加载中...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error state component
  if (state.error) {
    return (
      <div className="dashboard-section carbon-bg-secondary">
        <div className="dashboard-container">
          <div className="dashboard-header">
            <h1 className="carbon-type-h2 carbon-text-primary">仪表板</h1>
          </div>
          <div className="carbon-flex carbon-items-center carbon-justify-center carbon-spacing-06" style={{ minHeight: '400px' }}>
            <div className="carbon-type-body-01 carbon-text-danger">
              {state.error}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-section carbon-bg-secondary">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1 className="carbon-type-h2 carbon-text-primary">仪表板</h1>
          <p className="carbon-type-body-01 carbon-text-secondary carbon-spacing-03">
            欢迎使用员工管理系统，这里是您的人力资源概览
          </p>
        </div>

        {/* 统计卡片 - Structured Metrics Grid */}
        <div className="dashboard-metrics-grid">
          {state.metrics.map((stat) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={stat.id}
                className="dashboard-metric carbon-card"
              >
                <div className="dashboard-metric-header carbon-flex carbon-justify-between carbon-items-start">
                  <div style={{ flex: 1 }}>
                    <p className="dashboard-metric-label carbon-type-body-01 carbon-text-secondary">
                      {stat.title}
                    </p>
                    <p className="dashboard-metric-value carbon-type-h1">
                      {stat.value}
                      {stat.unit && (
                        <span className="carbon-type-body-02 carbon-text-secondary carbon-spacing-02">
                          {stat.unit}
                        </span>
                      )}
                    </p>
                    <p className="carbon-text-tertiary carbon-type-label-01 carbon-spacing-02">
                      <span
                        className={`dashboard-metric-trend ${stat.changeType}`}
                      >
                        {stat.change}
                      </span>{' '}
                      {stat.changePeriod}
                    </p>
                  </div>
                  <div
                    className={`dashboard-metric-icon ${stat.color === 'success' ? 'success' : stat.color === 'danger' ? 'danger' : stat.color === 'warning' ? 'warning' : ''}`}
                  >
                    <IconComponent size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 图表区域 - Charts Section */}
        <div className="dashboard-charts-grid">
          {/* 部门分布图表 */}
          <div className="dashboard-chart-card carbon-card carbon-spacing-05">
            <div className="dashboard-chart-header carbon-flex carbon-justify-between carbon-items-center carbon-border-bottom carbon-spacing-04">
              <h3 className="carbon-type-h4 carbon-text-primary">部门分布</h3>
              <div className="dashboard-chart-legend">
                <div className="dashboard-legend-item">
                  <span className="dashboard-legend-dot" style={{ backgroundColor: '#0f62fe' }}></span>
                  <span>员工数量</span>
                </div>
              </div>
            </div>
            <div className="dashboard-chart-body">
              {state.departmentStats.slice(0, 6).map((dept, index) => (
                <div
                  key={dept.name}
                  className="dashboard-chart-bar"
                  style={{
                    height: `${(dept.count / 50) * 100}%`,
                    backgroundColor: `hsl(220, 90%, ${50 - index * 5}%)`,
                  }}
                  data-value={`${dept.count}人`}
                  title={`${dept.name}: ${dept.count}人 (${dept.percentage}%)`}
                ></div>
              ))}
            </div>
            <div className="carbon-flex carbon-justify-between carbon-items-center carbon-spacing-03" style={{ marginTop: '0.5rem' }}>
              <span className="carbon-type-label-01 carbon-text-tertiary">部门分布统计</span>
              <button className="carbon-btn carbon-btn-secondary carbon-btn-sm carbon-radius-sm">
                查看详情 <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* 员工趋势图表 */}
          <div className="dashboard-chart-card carbon-card carbon-spacing-05">
            <div className="dashboard-chart-header carbon-flex carbon-justify-between carbon-items-center carbon-border-bottom carbon-spacing-04">
              <h3 className="carbon-type-h4 carbon-text-primary">员工趋势</h3>
              <div className="dashboard-chart-legend">
                <div className="dashboard-legend-item">
                  <span className="dashboard-legend-dot" style={{ backgroundColor: '#0f62fe' }}></span>
                  <span>在职员工</span>
                </div>
                <div className="dashboard-legend-item">
                  <span className="dashboard-legend-dot" style={{ backgroundColor: '#198038' }}></span>
                  <span>新入职</span>
                </div>
              </div>
            </div>
            <div className="carbon-flex carbon-items-center carbon-justify-center carbon-bg-secondary carbon-radius-md carbon-spacing-06" style={{ minHeight: '200px' }}>
              <p className="carbon-text-tertiary carbon-type-body-01">
                <BarChart3 size={32} style={{ marginBottom: '0.5rem', opacity: 0.5 }} />
                <br />
                图表组件待开发
              </p>
            </div>
            <div className="carbon-flex carbon-justify-between carbon-items-center carbon-spacing-03" style={{ marginTop: '0.5rem' }}>
              <span className="carbon-type-label-01 carbon-text-tertiary">近6个月员工变动趋势</span>
              <button className="carbon-btn carbon-btn-secondary carbon-btn-sm carbon-radius-sm">
                查看详情 <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* 最近活动 - Recent Activities */}
        <div className="dashboard-activity-section carbon-card carbon-spacing-05">
          <div className="dashboard-activity-header carbon-flex carbon-justify-between carbon-items-center carbon-border-bottom carbon-spacing-04">
            <h3 className="carbon-type-h4 carbon-text-primary">最近活动</h3>
            <button className="carbon-btn carbon-btn-secondary carbon-btn-sm carbon-radius-sm">
              查看全部 <ArrowRight size={14} />
            </button>
          </div>
          <div className="dashboard-activity-list carbon-flex carbon-flex-col carbon-gap-03">
            {state.activities.map((activity) => {
              const ActivityIcon = getActivityIcon(activity.type);
              const iconClass = getActivityIconClass(activity.type);
              return (
                <div
                  key={activity.id}
                  className="dashboard-activity-item carbon-flex carbon-items-center carbon-gap-03 carbon-interactive carbon-radius-md"
                >
                  <div className={`dashboard-activity-avatar carbon-avatar carbon-avatar-sm ${iconClass}`}>
                    <ActivityIcon size={16} />
                  </div>
                  <div className="dashboard-activity-content" style={{ flex: 1 }}>
                    <p className="carbon-type-body-01 carbon-text-primary">{activity.title}</p>
                    <span className="carbon-type-label-01 carbon-text-tertiary">{activity.description}</span>
                  </div>
                  <div className="carbon-flex carbon-flex-col carbon-items-end carbon-gap-01">
                    <span className="carbon-type-label-01 carbon-text-tertiary">{activity.relativeTime}</span>
                    <button className="dashboard-activity-action view carbon-radius-sm">
                      查看
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 快速操作 - Quick Actions */}
        <div className="dashboard-quick-actions carbon-card carbon-spacing-05">
          <h3 className="carbon-type-h4 carbon-text-primary carbon-spacing-04">快速操作</h3>
          <div className="dashboard-quick-actions-grid">
            <div className="dashboard-quick-action carbon-interactive carbon-radius-md">
              <div className="dashboard-quick-action-icon">
                <UserPlus size={18} />
              </div>
              <span>添加员工</span>
            </div>
            <div className="dashboard-quick-action carbon-interactive carbon-radius-md">
              <div className="dashboard-quick-action-icon">
                <FileText size={18} />
              </div>
              <span>生成报告</span>
            </div>
            <div className="dashboard-quick-action carbon-interactive carbon-radius-md">
              <div className="dashboard-quick-action-icon">
                <BarChart3 size={18} />
              </div>
              <span>数据分析</span>
            </div>
            <div className="dashboard-quick-action carbon-interactive carbon-radius-md">
              <div className="dashboard-quick-action-icon">
                <Settings size={18} />
              </div>
              <span>系统设置</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
