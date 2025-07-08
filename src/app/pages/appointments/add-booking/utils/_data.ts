import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';

export const calendarOptionsData = {
  initialView: 'dayGridMonth',
  dayMaxEvents: true, // when too many events in a day, show the popover
  weekends: true,
  events: [],
  plugins: [dayGridPlugin, interactionPlugin],
  selectConstraint: {
    start: new Date().toISOString().split('T')[0], // Today's date in YYYY-MM-DD format
  },
  validRange: {
    start: new Date().toISOString().split('T')[0], // Disable past dates
  },
};
