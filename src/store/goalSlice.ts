import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Goal {
  id: string;
  title: string;
  type: 'Daily' | 'Weekly' | 'Monthly';
  progress: number; // 0 to 100
  target: number;
  current: number;
}

interface GoalState {
  goals: Goal[];
}

const initialState: GoalState = {
  goals: [
    {
      id: '1',
      title: 'Read 20 pages',
      type: 'Daily',
      progress: 50,
      target: 20,
      current: 10,
    },
    {
      id: '2',
      title: 'Workout 4 times',
      type: 'Weekly',
      progress: 25,
      target: 4,
      current: 1,
    }
  ],
};

const goalSlice = createSlice({
  name: 'goals',
  initialState,
  reducers: {
    addGoal: (state, action: PayloadAction<Goal>) => {
      state.goals.push(action.payload);
    },
    updateGoalProgress: (state, action: PayloadAction<{ id: string, current: number }>) => {
      const goal = state.goals.find(g => g.id === action.payload.id);
      if (goal) {
        goal.current = action.payload.current;
        goal.progress = Math.min(100, Math.round((goal.current / goal.target) * 100));
      }
    },
    deleteGoal: (state, action: PayloadAction<string>) => {
      state.goals = state.goals.filter(g => g.id !== action.payload);
    },
  },
});

export const { addGoal, updateGoalProgress, deleteGoal } = goalSlice.actions;
export default goalSlice.reducer;
