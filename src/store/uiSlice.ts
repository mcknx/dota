import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface UIState {
    isLoading: boolean;
    error: string | null;
    isDayTime: boolean;
    gameTime: string;
}

const initialState: UIState = {
    isLoading: true,
    error: null,
    isDayTime: true,
    gameTime: '00:00',
};

const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        setLoading(state, action: PayloadAction<boolean>) {
            state.isLoading = action.payload;
        },
        setError(state, action: PayloadAction<string | null>) {
            state.error = action.payload;
        },
        setGameTime(state, action: PayloadAction<string>) {
            state.gameTime = action.payload;
        },
        toggleDayNight(state) {
            state.isDayTime = !state.isDayTime;
        }
    },
});

export const { setLoading, setError, setGameTime, toggleDayNight } = uiSlice.actions;
export default uiSlice.reducer;
