import api from './api';
import type { Employee, CreateEmployeeRequest, UpdateEmployeeRequest } from '../types/employee';

/**
 * 员工服务类
 * 封装所有与员工相关的API调用
 *
 * @author System
 * @version 1.0
 */
class EmployeeService {
  /**
   * 获取所有员工列表
   */
  async getAllEmployees(): Promise<Employee[]> {
    const response = await api.get<Employee[]>('/employees');
    return response.data;
  }

  /**
   * 根据ID获取员工信息
   */
  async getEmployeeById(id: number): Promise<Employee> {
    const response = await api.get<Employee>(`/employees/${id}`);
    return response.data;
  }

  /**
   * 创建新员工
   */
  async createEmployee(employeeData: CreateEmployeeRequest): Promise<Employee> {
    const response = await api.post<Employee>('/employees', employeeData);
    return response.data;
  }

  /**
   * 更新员工信息
   */
  async updateEmployee(id: number, employeeData: UpdateEmployeeRequest): Promise<Employee> {
    const response = await api.put<Employee>(`/employees/${id}`, employeeData);
    return response.data;
  }

  /**
   * 删除员工
   */
  async deleteEmployee(id: number): Promise<void> {
    await api.delete(`/employees/${id}`);
  }

  /**
   * 根据员工编号获取员工信息
   */
  async getEmployeeByEmployeeNumber(employeeNumber: string): Promise<Employee> {
    const response = await api.get<Employee>(`/employees/number/${employeeNumber}`);
    return response.data;
  }

  /**
   * 搜索员工
   */
  async searchEmployees(keyword: string): Promise<Employee[]> {
    const response = await api.get<Employee[]>('/employees', {
      params: { search: keyword }
    });
    return response.data;
  }
}

export default new EmployeeService();