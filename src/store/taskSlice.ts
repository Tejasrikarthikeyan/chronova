import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Task {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  priority: 'High' | 'Medium' | 'Low';
  completed: boolean;
  category?: string;
}

interface TaskState {
  tasks: Task[];
}

const initialState: TaskState = {
  tasks: [
    {
      id: '1',
      title: 'Finish React Native App',
      description: 'Complete the Individual Schedule module.',
      date: new Date().toISOString().split('T')[0],
      time: '14:00',
      priority: 'High',
      completed: false,
      category: 'Work',
    },
    {
      id: '2',
      title: 'Review PRs',
      description: 'Review pending pull requests for the team.',
      date: new Date().toISOString().split('T')[0],
      time: '16:00',
      priority: 'Medium',
      completed: false,
      category: 'Work',
    }
  ],
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<Task>) => {
      state.tasks.push(action.payload);
    },
    updateTask: (state, action: PayloadAction<Task>) => {
      const index = state.tasks.findIndex(t => t.id === action.payload.id);
      if (index !== -1) {
        state.tasks[index] = action.payload;
      }
    },
    deleteTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
    },
    toggleTaskCompletion: (state, action: PayloadAction<string>) => {
      const task = state.tasks.find(t => t.id === action.payload);
      if (task) {
        task.completed = !task.completed;
      }
    },
  },
});

export const { addTask, updateTask, deleteTask, toggleTaskCompletion } = taskSlice.actions;
export default taskSlice.reducer;
