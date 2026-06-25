import { configureStore } from '@reduxjs/toolkit';
import scheduleReducer from './scheduleSlice';
import taskReducer from './taskSlice';
import goalReducer from './goalSlice';

export const store = configureStore({
  reducer: {
    schedule: scheduleReducer,
    tasks: taskReducer,
    goals: goalReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
