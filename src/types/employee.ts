/**
 * 员工信息类型定义
 *
 * @author System
 * @version 1.0
 */

export interface Employee {
  id: number;
  employeeNumber: string;
  name: string;
  gender?: string;
  email?: string;
  phone?: string;
  unit?: string;
  department?: string;
  position?: string;
  hireDate?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateEmployeeRequest {
  employeeNumber: string;
  name: string;
  gender?: string;
  email?: string;
  phone?: string;
  unit?: string;
  department?: string;
  position?: string;
  hireDate: string;
}

export interface UpdateEmployeeRequest {
  employeeNumber?: string;
  name?: string;
  gender?: string;
  email?: string;
  phone?: string;
  unit?: string;
  department?: string;
  position?: string;
  hireDate?: string;
}

export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface EmployeeFilters {
  search?: string;
  department?: string;
  position?: string;
  gender?: string;
}