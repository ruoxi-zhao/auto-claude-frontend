import { Link } from 'react-router-dom';
import { Users, Settings, BarChart3, Clock } from 'lucide-react';

const HomePage = () => {
  const quickActions = [
    {
      title: '员工管理',
      description: '查看和管理所有员工信息',
      icon: Users,
      path: '/employees',
      colorClass: 'bg-blue-500',
    },
    {
      title: '系统设置',
      description: '配置系统参数和设置',
      icon: Settings,
      path: '/settings',
      colorClass: 'bg-gray-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="page-header">
        <div className="header-content">
          <div className="title-section">
            <BarChart3 className="page-icon" size={32} />
            <h1>员工管理系统</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 欢迎区域 */}
        <div className="bg-white shadow rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            欢迎使用员工管理系统
          </h2>
          <p className="text-gray-600 mb-4">
            高效管理员工信息，提升企业人力资源管理效率
          </p>
          <div className="flex items-center text-gray-500">
            <Clock size={16} className="mr-2" />
            <span className="text-sm">系统已正常运行</span>
          </div>
        </div>

        {/* 快速操作 */}
        <div className="bg-white shadow rounded-lg p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            快速操作
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {quickActions.map((action) => {
              const IconComponent = action.icon;
              return (
                <Link
                  key={action.path}
                  to={action.path}
                  className="flex items-start space-x-4 p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
                >
                  <div
                    className={`${action.colorClass} rounded-lg p-3 text-white flex items-center justify-center`}
                  >
                    <IconComponent size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900">
                      {action.title}
                    </h4>
                    <p className="text-gray-600">{action.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* 系统信息 */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            系统信息
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm font-medium text-gray-600 mb-1">版本</p>
              <p className="text-2xl font-bold text-gray-900">v1.0.0</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm font-medium text-gray-600 mb-1">部署环境</p>
              <p className="text-2xl font-bold text-gray-900">开发环境</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm font-medium text-gray-600 mb-1">技术栈</p>
              <p className="text-2xl font-bold text-gray-900">React + SpringBoot</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
