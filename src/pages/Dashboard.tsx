import { BarChart3, Users, UserCheck, UserX } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    {
      title: '总员工数',
      value: '168',
      icon: Users,
      color: 'bg-blue-500',
      change: '+12%',
    },
    {
      title: '在职员工',
      value: '156',
      icon: UserCheck,
      color: 'bg-green-500',
      change: '+8%',
    },
    {
      title: '离职员工',
      value: '12',
      icon: UserX,
      color: 'bg-red-500',
      change: '-3%',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="page-header">
        <div className="header-content">
          <div className="title-section">
            <BarChart3 className="page-icon" size={32} />
            <h1>仪表板</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 统计卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={stat.title}
                className="bg-white shadow rounded-lg p-6"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-600 mb-1">
                      {stat.title}
                    </p>
                    <p className="text-3xl font-bold text-gray-900">
                      {stat.value}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      <span className="text-green-600">{stat.change}</span>{' '}
                      较上月
                    </p>
                  </div>
                  <div
                    className={`${stat.color} rounded-lg p-3 text-white flex items-center justify-center`}
                  >
                    <IconComponent size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 图表区域 */}
        <div className="bg-white shadow rounded-lg p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            员工统计图表
          </h3>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <p className="text-gray-500">图表组件待开发</p>
          </div>
        </div>

        {/* 最近活动 */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            最近活动
          </h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3 pb-4 border-b">
              <div className="bg-blue-100 rounded-full p-2">
                <Users size={16} className="text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-900 font-medium">
                  新员工入职
                </p>
                <p className="text-xs text-gray-500">张三 于 2小时前加入公司</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 pb-4 border-b">
              <div className="bg-green-100 rounded-full p-2">
                <UserCheck size={16} className="text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-900 font-medium">
                  员工信息更新
                </p>
                <p className="text-xs text-gray-500">
                  李四 更新了个人信息
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="bg-gray-100 rounded-full p-2">
                <BarChart3 size={16} className="text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-900 font-medium">
                  报告生成
                </p>
                <p className="text-xs text-gray-500">
                  月度员工报告已生成
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;