import { Link } from 'react-router-dom';
import { Users, Settings, BarChart3, Clock } from 'lucide-react';

const HomePage = () => {
  const quickActions = [
    {
      title: '员工管理',
      description: '查看和管理所有员工信息',
      icon: Users,
      path: '/employees',
      color: 'bg-blue-500',
    },
    {
      title: '系统设置',
      description: '配置系统参数和设置',
      icon: Settings,
      path: '/settings',
      color: 'bg-gray-500',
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
        <div className="bg-white shadow rounded-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            欢迎使用员工管理系统
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            高效管理员工信息，提升企业人力资源管理效率
          </p>
          <div className="flex items-center text-sm text-gray-500">
            <Clock size={16} className="mr-2" />
            <span>系统已正常运行</span>
          </div>
        </div>

        {/* 快速操作 */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            快速操作
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {quickActions.map((action) => {
              const IconComponent = action.icon;
              return (
                <Link
                  key={action.path}
                  to={action.path}
                  className="block bg-white shadow rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start space-x-4">
                    <div className={`${action.color} rounded-lg p-3`}>
                      <IconComponent className="text-white" size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-1">
                        {action.title}
                      </h4>
                      <p className="text-gray-600">{action.description}</p>
                    </div>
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
          <dl className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <dt className="text-sm font-medium text-gray-500 mb-1">
                版本
              </dt>
              <dd className="text-lg font-semibold text-gray-900">v1.0.0</dd>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <dt className="text-sm font-medium text-gray-500 mb-1">
                部署环境
              </dt>
              <dd className="text-lg font-semibold text-gray-900">开发环境</dd>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <dt className="text-sm font-medium text-gray-500 mb-1">
                技术栈
              </dt>
              <dd className="text-lg font-semibold text-gray-900">
                React + SpringBoot
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
};

export default HomePage;