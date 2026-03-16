import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:5000/rooms';

export const fetchRooms = createAsyncThunk('rooms/fetchRooms', async () => {
    const response = await axios.get(API_URL);
    return response.data;
});

export const addRoom = createAsyncThunk('rooms/addRoom', async (newRoom) => {
    const response = await axios.post(API_URL, newRoom);
    return response.data;
});

export const deleteRoom = createAsyncThunk('rooms/deleteRoom', async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    return id;
});

const roomSlice = createSlice({
    name: 'rooms',
    initialState: {
        rooms: [],
        status: 'idle',
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchRooms.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchRooms.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.rooms = action.payload;
            })
            .addCase(fetchRooms.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            })
            .addCase(addRoom.fulfilled, (state, action) => {
                state.rooms.push(action.payload);
            })
            .addCase(deleteRoom.fulfilled, (state, action) => {
                state.rooms = state.rooms.filter((room) => room.id !== action.payload);
            });
    },
});

export default roomSlice.reducer;
