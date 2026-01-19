// Matches backend SelectorOption enum
export enum SelectorOption {
  OPTION_A = 'OPTION_A',
  OPTION_B = 'OPTION_B',
  OPTION_C = 'OPTION_C'
}

// Matches backend TableRowDTO
export interface TableRow {
  id: number;
  numberField: number;
  selectorField: string; // "Option A", "Option B", or "Option C"
  textField: string;
  createdAt: string;
  updatedAt: string;
  version: number;
}

// Matches backend CreateTableRowRequest
export interface CreateTableRowRequest {
  numberField: number;
  selectorField: SelectorOption;
  textField: string;
}

// Matches backend UpdateTableRowRequest
export interface UpdateTableRowRequest {
  numberField: number;
  selectorField: SelectorOption;
  textField: string;
  version: number;
}

// For authentication
export interface User {
  username: string;
  roles: string[];
}

export interface LoginCredentials {
  username: string;
  password: string;
}

