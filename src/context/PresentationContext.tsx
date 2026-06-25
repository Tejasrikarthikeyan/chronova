import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import StorageService from '../services/StorageService';

export interface Slide {
  id: string;
  title: string;
  content: string;
  speakerNotes: string;
  slideNumber: number;
}

export interface QAItem {
  id: string;
  question: string;
  answer: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
}

export interface ConfidenceMetrics {
  overall: number;
  delivery: number;
  content: number;
  timing: number;
  feedback: string[];
  suggestions: string[];
}

export interface Course {
  id: string;
  title: string;
  hoursPerWeek: number;
  category: string;
  preferredDays: string[];
  location: string;
}

export interface Department {
  id: string;
  name: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  departmentId?: string;
  subjects?: string[];
}

export interface Room {
  id: string;
  name: string;
  capacity?: number;
  type?: 'classroom' | 'lab';
}

export interface ScheduledSlot {
  id: string;
  courseId: string;
  title: string;
  day: string;
  start: string;
  end: string;
  location: string;
  color: string;
}

export interface PresentationState {
  userName: string;
  courses: Course[];
  schedule: ScheduledSlot[];
  isLoading: boolean;
  tasks?: any[];
  profile?: any;
  departments?: Department[];
  faculty?: FacultyMember[];
  rooms?: Room[];
}

interface PresentationContextType extends PresentationState {
  setUserName: (name: string) => void;
  addCourse: (course: Course) => void;
  removeCourse: (id: string) => void;
  setSchedule: (schedule: ScheduledSlot[]) => void;
  setIsLoading: (loading: boolean) => void;
  resetPresentation: () => void;
  setTasks?: (tasks: any[]) => void;
  addTask?: (task: any) => void;
  setProfile?: (profile: any) => void;
  addDepartment?: (d: Department) => void;
  removeDepartment?: (id: string) => void;
  addFacultyMember?: (f: FacultyMember) => void;
  removeFacultyMember?: (id: string) => void;
  addRoom?: (r: Room) => void;
  removeRoom?: (id: string) => void;
  updateDepartment?: (d: Department) => void;
  updateFacultyMember?: (f: FacultyMember) => void;
  updateRoom?: (r: Room) => void;
}

const defaultState: PresentationState = {
  userName: '',
  courses: [],
  schedule: [],
  isLoading: false,
  tasks: [],
  profile: {},
  departments: [],
  faculty: [],
  rooms: [],
};

const PresentationContext = createContext<PresentationContextType | undefined>(undefined);

export const PresentationProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<PresentationState>(defaultState);

  // Load persisted state on mount
  useEffect(() => {
    (async () => {
      try {
        const saved = await StorageService.loadState('timely_state');
        if (saved) setState(s => ({ ...s, ...saved }));
      } catch (e) {
        // ignore
      }
    })();
  }, []);

  // Persist when state changes
  useEffect(() => {
    (async () => {
      try {
        await StorageService.saveState('timely_state', {
          userName: state.userName,
          courses: state.courses,
          schedule: state.schedule,
          tasks: state.tasks,
          profile: state.profile,
          departments: state.departments,
          faculty: state.faculty,
          rooms: state.rooms,
        });
      } catch (e) {
        // ignore
      }
    })();
  }, [
    state.userName,
    state.courses,
    state.schedule,
    state.tasks,
    state.profile,
    state.departments,
    state.faculty,
    state.rooms,
  ]);

  const setUserName = (userName: string) => setState(s => ({ ...s, userName }));
  const addCourse = (course: Course) => setState(s => ({ ...s, courses: [...s.courses, course] }));
  const removeCourse = (id: string) => setState(s => ({ ...s, courses: s.courses.filter(c => c.id !== id) }));
  const setSchedule = (schedule: ScheduledSlot[]) => setState(s => ({ ...s, schedule }));
  const setIsLoading = (loading: boolean) => setState(s => ({ ...s, isLoading: loading }));
  const setTasks = (tasks: any[]) => setState(s => ({ ...s, tasks }));
  const addTask = (task: any) => setState(s => ({ ...s, tasks: [...(s.tasks || []), task] }));
  const setProfile = (profile: any) => setState(s => ({ ...s, profile }));
  const addDepartment = (d: Department) => setState(s => ({ ...s, departments: [...(s.departments || []), d] }));
  const removeDepartment = (id: string) => setState(s => ({ ...s, departments: (s.departments || []).filter(d => d.id !== id) }));
  const updateDepartment = (d: Department) => setState(s => ({ ...s, departments: (s.departments || []).map(x => x.id === d.id ? d : x) }));
  const addFacultyMember = (f: FacultyMember) => setState(s => ({ ...s, faculty: [...(s.faculty || []), f] }));
  const removeFacultyMember = (id: string) => setState(s => ({ ...s, faculty: (s.faculty || []).filter(f => f.id !== id) }));
  const updateFacultyMember = (f: FacultyMember) => setState(s => ({ ...s, faculty: (s.faculty || []).map(x => x.id === f.id ? f : x) }));
  const addRoom = (r: Room) => setState(s => ({ ...s, rooms: [...(s.rooms || []), r] }));
  const removeRoom = (id: string) => setState(s => ({ ...s, rooms: (s.rooms || []).filter(r => r.id !== id) }));
  const updateRoom = (r: Room) => setState(s => ({ ...s, rooms: (s.rooms || []).map(x => x.id === r.id ? r : x) }));
  const resetPresentation = () => setState(defaultState);

  return (
    <PresentationContext.Provider
      value={{
        ...state,
        setUserName,
        addCourse,
        removeCourse,
        setSchedule,
          setIsLoading,
          setTasks,
          addTask,
          setProfile,
          addDepartment,
          removeDepartment,
          updateDepartment,
          addFacultyMember,
          removeFacultyMember,
          updateFacultyMember,
          addRoom,
          removeRoom,
          updateRoom,
        resetPresentation,
      }}
    >
      {children}
    </PresentationContext.Provider>
  );
};

export const usePresentation = () => {
  const ctx = useContext(PresentationContext);
  if (!ctx) throw new Error('usePresentation must be used within PresentationProvider');
  return ctx;
};
