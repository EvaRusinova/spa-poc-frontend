import axiosInstance from './axiosConfig';
import { TableRow, CreateTableRowRequest, UpdateTableRowRequest, SelectorOption } from '../types/tableRow';

// Pagination parameters
export interface PaginationParams {
  page?: number;
  size?: number;
  sort?: string;
  direction?: 'asc' | 'desc';
  selector?: SelectorOption;
  search?: string;
}

// GET /api/table-rows
export const fetchTableRows = async (params: PaginationParams = {}): Promise<TableRow[]> => {
  const response = await axiosInstance.get<TableRow[]>('/table-rows', { params });
  return response.data;
};

// GET /api/table-rows/{id}
export const fetchTableRowById = async (id: number): Promise<TableRow> => {
  const response = await axiosInstance.get<TableRow>(`/table-rows/${id}`);
  return response.data;
};

// POST /api/table-rows
export const createTableRow = async (data: CreateTableRowRequest): Promise<TableRow> => {
  const response = await axiosInstance.post<TableRow>('/table-rows', data);
  return response.data;
};

// PUT /api/table-rows/{id}
export const updateTableRow = async (id: number, data: UpdateTableRowRequest): Promise<TableRow> => {
  const response = await axiosInstance.put<TableRow>(`/table-rows/${id}`, data);
  return response.data;
};

// DELETE /api/table-rows/{id}
export const deleteTableRow = async (id: number): Promise<void> => {
  await axiosInstance.delete(`/table-rows/${id}`);
};

// GET /api/table-rows/selector-options
export const fetchSelectorOptions = async (): Promise<string[]> => {
  const response = await axiosInstance.get<string[]>('/table-rows/selector-options');
  return response.data;
};

// Login validation
export const login = async (username: string, password: string): Promise<boolean> => {
  try {
    const tempAuth = btoa(`${username}:${password}`);
    console.log('🔐 Attempting login for user:', username);
    console.log('🔑 Auth header:', `Basic ${tempAuth}`);
    console.log('🌐 API URL:', axiosInstance.defaults.baseURL + '/table-rows');

    const response = await axiosInstance.get('/table-rows', {
      headers: { Authorization: `Basic ${tempAuth}` }
    });

    console.log('✅ Login successful! Status:', response.status);
    console.log('📦 Response data:', response.data);
    return response.status === 200;
  } catch (error: any) {
    console.error('❌ Login failed!');
    console.error('Error details:', error);
    console.error('Response status:', error.response?.status);
    console.error('Response data:', error.response?.data);
    console.error('Error message:', error.message);
    return false;
  }
};

