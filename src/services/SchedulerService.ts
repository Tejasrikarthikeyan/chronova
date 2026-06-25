import { Course, ScheduledSlot } from '../context/PresentationContext';

export interface FacultyMember {
  id: string;
  name: string;
  departmentId?: string;
  maxHoursPerDay?: number;
  unavailable?: { day: string; start: string; end: string }[];
}

export interface Room {
  id: string;
  name: string;
  capacity?: number;
  type?: 'classroom' | 'lab';
}

// Stub: simple round-robin scheduler that fills available days
export const generateInstitutionTimetable = (
  courses: Course[],
  faculty: FacultyMember[],
  rooms: Room[],
): ScheduledSlot[] => {
  // Simple scheduler that avoids using the same room or faculty at the same slot
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const slots: ScheduledSlot[] = [];

  const occupied: Record<string, { rooms: Set<string>; faculty: Set<string> }> = {};

  const pickRoom = (idx: number) => rooms[idx % rooms.length];
  const pickFaculty = (idx: number) => faculty[idx % faculty.length];

  let assignmentIdx = 0;
  courses.forEach(course => {
    const sessions = Math.max(1, Math.round(course.hoursPerWeek / 2));
    for (let s = 0; s < sessions; s++) {
      const day = days[(assignmentIdx) % days.length];
      const startHour = 9 + ((s % 4) * 2);
      const start = `${startHour}:00`;
      const end = `${startHour + 1}:00`;

      // attempt to find a room and faculty that are free at this day/start
      let room = pickRoom(assignmentIdx % Math.max(1, rooms.length));
      let fac = pickFaculty(assignmentIdx % Math.max(1, faculty.length));

      const slotKey = `${day}-${start}`;
      occupied[slotKey] = occupied[slotKey] || { rooms: new Set(), faculty: new Set() };

      // find next available room
      for (let r = 0; r < Math.max(1, rooms.length); r++) {
        const candidate = pickRoom((assignmentIdx + r) % Math.max(1, rooms.length));
        if (!occupied[slotKey].rooms.has(candidate?.id || '')) {
          room = candidate;
          break;
        }
      }

      // find next available faculty
      for (let f = 0; f < Math.max(1, faculty.length); f++) {
        const candidate = pickFaculty((assignmentIdx + f) % Math.max(1, faculty.length));
        if (!occupied[slotKey].faculty.has(candidate?.id || '')) {
          fac = candidate;
          break;
        }
      }

      occupied[slotKey].rooms.add(room?.id || '');
      occupied[slotKey].faculty.add(fac?.id || '');

      slots.push({
        id: `slot-${course.id}-${s}`,
        courseId: course.id,
        title: course.title,
        day,
        start,
        end,
        location: (room && room.name) || 'TBD',
        color: '#6C5CE7',
      });

      assignmentIdx += 1;
    }
  });

  return slots;
};

export const generatePersonalSchedule = (tasks: any[], profile: any): ScheduledSlot[] => {
  // TODO: implement priority/deadline-based scheduling using AI
  return tasks.map((t, idx) => ({
    id: `task-${idx}`,
    courseId: '',
    title: t.title || t.name || 'Task',
    day: 'Mon',
    start: '10:00',
    end: '11:00',
    location: profile?.location || 'Personal',
    color: '#00B894',
  }));
};

export default { generateInstitutionTimetable, generatePersonalSchedule };
