import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ScheduleBlock {
  id: string;
  title: string;
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  category: string;
  color: string;
  dayOfWeek?: number; // For recurring
}

interface ScheduleState {
  blocks: ScheduleBlock[];
}

const initialState: ScheduleState = {
  blocks: [
    {
      id: '1',
      title: 'Deep Work Session',
      startTime: '09:00',
      endTime: '11:00',
      category: 'Work',
      color: '#4F46E5', // Indigo
    },
    {
      id: '2',
      title: 'Lunch Break',
      startTime: '12:00',
      endTime: '13:00',
      category: 'Personal',
      color: '#10B981', // Emerald
    }
  ],
};

const scheduleSlice = createSlice({
  name: 'schedule',
  initialState,
  reducers: {
    addScheduleBlock: (state, action: PayloadAction<ScheduleBlock>) => {
      state.blocks.push(action.payload);
    },
    updateScheduleBlock: (state, action: PayloadAction<ScheduleBlock>) => {
      const index = state.blocks.findIndex(b => b.id === action.payload.id);
      if (index !== -1) {
        state.blocks[index] = action.payload;
      }
    },
    deleteScheduleBlock: (state, action: PayloadAction<string>) => {
      state.blocks = state.blocks.filter(b => b.id !== action.payload);
    },
  },
});

export const { addScheduleBlock, updateScheduleBlock, deleteScheduleBlock } = scheduleSlice.actions;
export default scheduleSlice.reducer;
