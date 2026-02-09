import { Settings as SettingsIcon } from 'lucide-react';

const SystemSettings = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="page-header">
        <div className="header-content">
          <div className="title-section">
            <SettingsIcon className="page-icon" size={32} />
            <h1>系统设置</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow rounded-lg p-6">
          <div className="text-center py-16">
            <SettingsIcon
              size={64}
              className="mx-auto text-gray-400 mb-4"
            />
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">
              系统设置页面
            </h2>
            <p className="text-gray-500 mb-8">
              此页面正在开发中，暂未开放。
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-gray-50 p-6 rounded-lg border-2 border-dashed border-gray-300">
                <h3 className="font-semibold text-gray-700 mb-2">
                  用户管理
                </h3>
                <p className="text-sm text-gray-500">
                  即将推出：用户角色管理、权限设置
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border-2 border-dashed border-gray-300">
                <h3 className="font-semibold text-gray-700 mb-2">
                  系统配置
                </h3>
                <p className="text-sm text-gray-500">
                  即将推出：系统参数、数据库配置
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border-2 border-dashed border-gray-300">
                <h3 className="font-semibold text-gray-700 mb-2">
                  操作日志
                </h3>
                <p className="text-sm text-gray-500">
                  即将推出：系统操作记录、日志查询
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border-2 border-dashed border-gray-300">
                <h3 className="font-semibold text-gray-700 mb-2">
                  备份与恢复
                </h3>
                <p className="text-sm text-gray-500">
                  即将推出：数据备份、恢复功能
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border-2 border-dashed border-gray-300">
                <h3 className="font-semibold text-gray-700 mb-2">
                  安全设置
                </h3>
                <p className="text-sm text-gray-500">
                  即将推出：密码策略、安全审计
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border-2 border-dashed border-gray-300">
                <h3 className="font-semibold text-gray-700 mb-2">
                  通知设置
                </h3>
                <p className="text-sm text-gray-500">
                  即将推出：邮件通知、系统公告
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemSettings;