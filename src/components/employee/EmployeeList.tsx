import { useState, useEffect } from 'react';
import type { Employee } from '../../types/employee';
import employeeService from '../../services/employeeService';
import { mockEmployees } from '../../data/mockEmployees';
import {
  Users,
  Search,
  Plus,
  UserCheck
} from 'lucide-react';
import EmployeeForm from './EmployeeForm';

const EmployeeList: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // 加载员工列表
  const loadEmployees = async () => {
    try {
      setLoading(true);
      const data = await employeeService.getAllEmployees();
      setEmployees(data);
    } catch (error) {
      console.error('获取员工列表失败:', error);
      // 使用假数据
      setEmployees(mockEmployees);
    } finally {
      setLoading(false);
    }
  };

  // 初始加载
  useEffect(() => {
    loadEmployees();
  }, []);

  // 处理搜索
  useEffect(() => {
    if (searchTerm.trim() === '') {
      loadEmployees();
    } else {
      const filtered = employees.filter(employee =>
        employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.employeeNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.department?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setEmployees(filtered);
    }
  }, [searchTerm]);

  // 处理删除
  const handleDelete = async (id: number) => {
    if (window.confirm('确定要删除这个员工吗？')) {
      try {
        await employeeService.deleteEmployee(id);
        alert('删除成功');
        loadEmployees();
      } catch (error) {
        console.error('删除员工失败:', error);
        alert('删除失败，请重试');
      }
    }
  };

  // 处理编辑
  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    setShowForm(true);
  };

  // 处理表单成功
  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingEmployee(null);
    loadEmployees();
  };

  return (
    <div className="employee-management">
      {/* 标题和操作栏 */}
      <div className="page-header">
        <div className="header-content">
          <div className="title-section">
            <Users className="page-icon" />
            <h1>员工管理</h1>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setShowForm(true)}
          >
            <Plus size={16} />
            添加员工
          </button>
        </div>
      </div>

      {/* 搜索栏 */}
      <div className="search-section">
        <div className="search-container">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="搜索员工姓名、编号、邮箱或部门..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {/* 员工列表 */}
      <div className="employee-list">
        {loading ? (
          <div className="loading">加载中...</div>
        ) : employees.length === 0 ? (
          <div className="empty-state">
            <Users size={48} />
            <p>暂无员工数据</p>
          </div>
        ) : (
          <div className="employee-table-container">
            <table className="employee-table">
              <thead>
                <tr>
                  <th>员工信息</th>
                  <th>员工编号</th>
                  <th>性别</th>
                  <th>部门</th>
                  <th>职位</th>
                  <th>邮箱</th>
                  <th>电话</th>
                  <th>入职日期</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((employee) => (
                  <tr key={employee.id}>
                    <td>
                      <div className="employee-info-cell">
                        <div className="employee-avatar-table">
                          <UserCheck size={20} />
                        </div>
                        <div className="employee-basic-info">
                          <div className="employee-name">{employee.name}</div>
                          <div className="employee-number-small">
                            {employee.employeeNumber}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>{employee.employeeNumber}</td>
                    <td>
                      {employee.gender && (
                        <span className={`gender-badge ${employee.gender === '男' ? 'male' : 'female'}`}>
                          {employee.gender}
                        </span>
                      )}
                    </td>
                    <td>
                      {employee.department && (
                        <span className="department-tag">{employee.department}</span>
                      )}
                    </td>
                    <td>{employee.position || '-'}</td>
                    <td>{employee.email || '-'}</td>
                    <td>{employee.phone || '-'}</td>
                    <td>{employee.hireDate || '-'}</td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="action-btn action-btn-edit"
                          onClick={() => handleEdit(employee)}
                          title="编辑"
                        >
                          编辑
                        </button>
                        <button
                          className="action-btn action-btn-delete"
                          onClick={() => handleDelete(employee.id)}
                          title="删除"
                        >
                          删除
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 员工表单弹窗 */}
      {showForm && (
        <EmployeeForm
          employee={editingEmployee}
          onSuccess={handleFormSuccess}
          onCancel={() => {
            setShowForm(false);
            setEditingEmployee(null);
          }}
        />
      )}
    </div>
  );
};

export default EmployeeList;