import { useState, useEffect } from 'react';
import type { Employee, CreateEmployeeRequest, UpdateEmployeeRequest } from '../../types/employee';
import employeeService from '../../services/employeeService';
import { X, Save } from 'lucide-react';

interface EmployeeFormProps {
  employee?: Employee | null;
  onSuccess: () => void;
  onCancel: () => void;
}

const EmployeeForm: React.FC<EmployeeFormProps> = ({ employee, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState<CreateEmployeeRequest>({
    employeeNumber: '',
    name: '',
    gender: '',
    email: '',
    phone: '',
    unit: '',
    department: '',
    position: '',
    hireDate: ''
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (employee) {
      setFormData({
        employeeNumber: employee.employeeNumber || '',
        name: employee.name || '',
        gender: employee.gender || '',
        email: employee.email || '',
        phone: employee.phone || '',
        unit: employee.unit || '',
        department: employee.department || '',
        position: employee.position || '',
        hireDate: employee.hireDate || ''
      });
    }
  }, [employee]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.employeeNumber.trim()) {
      newErrors.employeeNumber = '员工编号不能为空';
    }

    if (!formData.name.trim()) {
      newErrors.name = '员工姓名不能为空';
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = '邮箱格式不正确';
    }

    if (formData.phone && !/^1[3-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = '手机号格式不正确';
    }

    if (!formData.hireDate) {
      newErrors.hireDate = '入职日期不能为空';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);

      if (employee && employee.id) {
        // 更新员工
        const updateData: UpdateEmployeeRequest = formData;
        await employeeService.updateEmployee(employee.id, updateData);
      } else {
        // 创建员工
        await employeeService.createEmployee(formData);
      }

      alert(employee ? '更新成功！' : '创建成功！');
      onSuccess();
    } catch (error: any) {
      console.error('保存员工失败:', error);
      const message = error.response?.data?.message || '保存失败，请重试';
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{employee ? '编辑员工' : '添加员工'}</h2>
          <button className="close-btn" onClick={onCancel}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="employee-form">
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="employeeNumber">员工编号 *</label>
              <input
                type="text"
                id="employeeNumber"
                name="employeeNumber"
                value={formData.employeeNumber}
                onChange={handleChange}
                className={errors.employeeNumber ? 'error' : ''}
                placeholder="例如: EMP001"
              />
              {errors.employeeNumber && <span className="error-message">{errors.employeeNumber}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="name">员工姓名 *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? 'error' : ''}
                placeholder="请输入员工姓名"
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="gender">性别</label>
              <select
                id="gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="">请选择</option>
                <option value="男">男</option>
                <option value="女">女</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="email">邮箱</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'error' : ''}
                placeholder="example@email.com"
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">手机号</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={errors.phone ? 'error' : ''}
                placeholder="13800138000"
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="unit">单位</label>
              <input
                type="text"
                id="unit"
                name="unit"
                value={formData.unit}
                onChange={handleChange}
                placeholder="例如: 技术部"
              />
            </div>

            <div className="form-group">
              <label htmlFor="department">部门</label>
              <input
                type="text"
                id="department"
                name="department"
                value={formData.department}
                onChange={handleChange}
                placeholder="例如: 研发部"
              />
            </div>

            <div className="form-group">
              <label htmlFor="position">职位</label>
              <input
                type="text"
                id="position"
                name="position"
                value={formData.position}
                onChange={handleChange}
                placeholder="例如: 高级工程师"
              />
            </div>

            <div className="form-group">
              <label htmlFor="hireDate">入职日期 *</label>
              <input
                type="date"
                id="hireDate"
                name="hireDate"
                value={formData.hireDate}
                onChange={handleChange}
                className={errors.hireDate ? 'error' : ''}
              />
              {errors.hireDate && <span className="error-message">{errors.hireDate}</span>}
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              取消
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              <Save size={16} />
              {loading ? '保存中...' : '保存'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeForm;