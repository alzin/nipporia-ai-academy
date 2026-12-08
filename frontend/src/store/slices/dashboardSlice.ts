// frontend/src/store/slices/dashboardSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { dashboardService, DashboardData } from '../../services/dashboardService';

interface DashboardState {
    data: DashboardData | null;
    loading: boolean;
    error: string | null;
    lastFetched: string | null;
    /** A request is on its way. */
    fetching: boolean;
}

const initialState: DashboardState = {
    data: null,
    loading: true,
    error: null,
    lastFetched: null,
    fetching: false,
};

export const fetchDashboardData = createAsyncThunk(
    'dashboard/fetchData',
    async () => {
        const response = await dashboardService.getDashboardData();
        return response;
    },
    {
        // The app loads this at startup and the Home page asks again when it opens: while one
        // request is on its way, a second one is skipped instead of sent.
        condition: (_, { getState }) => !(getState() as { dashboard: DashboardState }).dashboard.fetching,
    }
);

const dashboardSlice = createSlice({
    name: 'dashboard',
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
        updateStats: (state, action) => {
            if (state.data) {
                state.data.stats = { ...state.data.stats, ...action.payload };
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchDashboardData.pending, (state) => {
                state.fetching = true;
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchDashboardData.fulfilled, (state, action) => {
                state.fetching = false;
                state.loading = false;
                state.data = action.payload;
                state.lastFetched = new Date().toISOString();
            })
            .addCase(fetchDashboardData.rejected, (state, action) => {
                state.fetching = false;
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch dashboard data';
            });
    },
});

export const { clearError, updateStats } = dashboardSlice.actions;
export default dashboardSlice.reducer;