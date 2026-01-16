import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    companyData: null,
    hasCompany: false,
    loading: false,
    error: null,
};

const companySlice = createSlice({
    name: 'company',
    initialState,
    reducers: {
        setCompanyLoading: (state, action) => {
            state.loading = action.payload;
        },
        setCompanyProfile: (state, action) => {
            state.companyData = action.payload;
            state.hasCompany = !!action.payload;
            state.loading = false;
            state.error = null;
        },
        updateCompanyProfile: (state, action) => {
            state.companyData = {
                ...state.companyData,
                ...action.payload,
            };
            state.loading = false;
            state.error = null;
        },
        clearCompany: (state) => {
            state.companyData = null;
            state.hasCompany = false;
            state.loading = false;
            state.error = null;
        },
        setCompanyError: (state, action) => {
            state.error = action.payload;
            state.loading = false;
        },
        clearCompanyError: (state) => {
            state.error = null;
        },
    },
});

export const {
    setCompanyLoading,
    setCompanyProfile,
    updateCompanyProfile,
    clearCompany,
    setCompanyError,
    clearCompanyError,
} = companySlice.actions;

export default companySlice.reducer;
