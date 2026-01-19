import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { TableRow, CreateTableRowRequest, UpdateTableRowRequest, SelectorOption } from '../../types/tableRow';
import * as api from '../../api/tableRowApi';

interface TableRowState {
  data: TableRow[];
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    size: number;
  };
  filters: {
    selector: SelectorOption | null;
    search: string;
  };
  sort: {
    field: string;
    direction: 'asc' | 'desc';
  };
}

const initialState: TableRowState = {
  data: [],
  loading: false,
  error: null,
  pagination: {
    page: 0,
    size: 20,
  },
  filters: {
    selector: null,
    search: '',
  },
  sort: {
    field: 'createdAt',
    direction: 'desc',
  },
};

// Async thunk to fetch table rows
export const fetchTableRowsAsync = createAsyncThunk(
  'tableRows/fetchAll',
  async (_, { getState }) => {
    const state = getState() as { tableRows: TableRowState };
    const { pagination, filters, sort } = state.tableRows;
    
    const params = {
      page: pagination.page,
      size: pagination.size,
      sort: sort.field,
      direction: sort.direction,
      ...(filters.selector && { selector: filters.selector }),
      ...(filters.search && { search: filters.search }),
    };
    
    return await api.fetchTableRows(params);
  }
);

// Async thunk to create table row
export const createTableRowAsync = createAsyncThunk(
  'tableRows/create',
  async (data: CreateTableRowRequest) => {
    return await api.createTableRow(data);
  }
);

// Async thunk to update table row
export const updateTableRowAsync = createAsyncThunk(
  'tableRows/update',
  async ({ id, data }: { id: number; data: UpdateTableRowRequest }) => {
    return await api.updateTableRow(id, data);
  }
);

// Async thunk to delete table row
export const deleteTableRowAsync = createAsyncThunk(
  'tableRows/delete',
  async (id: number) => {
    await api.deleteTableRow(id);
    return id;
  }
);

const tableRowSlice = createSlice({
  name: 'tableRows',
  initialState,
  reducers: {
    setPage: (state, action: PayloadAction<number>) => {
      state.pagination.page = action.payload;
    },
    setPageSize: (state, action: PayloadAction<number>) => {
      state.pagination.size = action.payload;
    },
    setFilters: (state, action: PayloadAction<{ selector?: SelectorOption | null; search?: string }>) => {
      if (action.payload.selector !== undefined) {
        state.filters.selector = action.payload.selector;
      }
      if (action.payload.search !== undefined) {
        state.filters.search = action.payload.search;
      }
      state.pagination.page = 0;
    },
    setSort: (state, action: PayloadAction<{ field: string; direction: 'asc' | 'desc' }>) => {
      state.sort = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchTableRowsAsync.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchTableRowsAsync.fulfilled, (state, action) => {
      state.loading = false;
      state.data = action.payload;
    });
    builder.addCase(fetchTableRowsAsync.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Failed to fetch table rows';
    });
    builder.addCase(createTableRowAsync.fulfilled, (state, action) => {
      state.data.unshift(action.payload);
    });
    builder.addCase(updateTableRowAsync.fulfilled, (state, action) => {
      const index = state.data.findIndex(row => row.id === action.payload.id);
      if (index !== -1) {
        state.data[index] = action.payload;
      }
    });
    builder.addCase(deleteTableRowAsync.fulfilled, (state, action) => {
      state.data = state.data.filter(row => row.id !== action.payload);
    });
  },
});

export const { setPage, setPageSize, setFilters, setSort } = tableRowSlice.actions;
export default tableRowSlice.reducer;

