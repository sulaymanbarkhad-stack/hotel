import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:5000/bookings';

export const fetchBookings = createAsyncThunk('bookings/fetchBookings', async () => {
    const response = await axios.get(API_URL);
    return response.data;
});

export const createBooking = createAsyncThunk('bookings/createBooking', async (bookingData) => {
    const response = await axios.post(API_URL, bookingData);
    return response.data;
});

export const updateBookingStatus = createAsyncThunk('bookings/updateStatus', async ({ id, status }) => {
    const response = await axios.patch(`${API_URL}/${id}`, { status });
    return response.data;
});

const bookingSlice = createSlice({
    name: 'bookings',
    initialState: {
        bookings: [],
        status: 'idle',
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchBookings.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchBookings.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.bookings = action.payload;
            })
            .addCase(fetchBookings.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            })
            .addCase(createBooking.fulfilled, (state, action) => {
                state.bookings.push(action.payload);
            })
            .addCase(updateBookingStatus.fulfilled, (state, action) => {
                const index = state.bookings.findIndex((b) => b.id === action.payload.id);
                if (index !== -1) {
                    state.bookings[index] = action.payload;
                }
            });
    },
});

export default bookingSlice.reducer;
