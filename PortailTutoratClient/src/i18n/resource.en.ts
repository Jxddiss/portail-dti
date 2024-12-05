export default {
  sidebar: {
    menu: 'Menu',
    my_space: 'My space',
    my_appointments: 'My appointments',
    appointment_details: 'Appointment details',
    appointment_create: 'Create an appointment',
    my_hours: 'My hours',
    tutor_center: 'Tutor Center',
    explore_requests: 'Explore requests',
    help: 'Help',
    language: 'English',
    dark_theme: 'Dark theme',
    light_theme: 'Light theme',
  },
  user: {
    logoutButton: 'Log Out',
    profile: 'Edit profile',
  },
  home: {
    welcome: 'Welcome, {{name}}!',
  },
  hours: {
    title: 'Weekly tutor hours details',
  },
  appointmentsWidget: {
    title: 'My appointments ({{count}})',
    date: '{{date, long}}',
    button: 'Appointments',
  },
  tutorsWidget: {
    title: 'Our tutors',
    searchButton: 'Search',
    tutorInfo: 'Tutor in {{course}}',
  },
  tutorialWidget: {
    title: 'How to use the platform ?',
    step1: 'Fill the form',
    step2: 'Find a tutor',
    step3: 'Confirm a meeting date',
    step4: 'Meet your tutor',
  },
  resourcesWidget: {
    title: 'Useful resources',
  },
  requestsWidget: {
    title: 'Requests ({{count}})',
  },
  statsWidget: {
    title: 'Stats',
    studentsHelped: 'Students helped',
    hours: 'Hours',
    currentWeek: 'Week of {{date, long}}',
    day: '{{date, abbreviate}}',
    generateButton: 'Generate my timesheet',
    generatedFilename: 'Tutor_Timesheet_{{date,short}}',
    generateErrorTitle: 'A problem has occured',
    generateErrorDescription:
      'An error occurred while generating the timesheet, please try again',
    generateSuccessTitle: 'Your timesheet has been generated',
    generateSuccessDescription:
      'The timesheet has been successfully generated, you can retrieve it from your download folder',
  },
  tags: {
    french: 'French',
    programming: 'Programming',
    math: 'Math',
  },
  timesheet: {
    title: 'CAIR - Time declaration for tutorers',
    warningMessage:
      'To be filled each weekend, if there is help, and to be transmitted to your tutoring leader each weekend please',
    tutor: {
      lastname: 'Last name',
      firstname: 'First name',
      employeeNumber: 'Employee number',
    },
    table: {
      weekNumber: 'Week number/day',
      date: 'Date',
      from: 'From',
      to: 'To',
      duration: 'Duration',
      tutoredStudent: 'Tutored student',
      course: 'Course',
      group: 'Group',
      subject: 'Intervention subject',
    },
    totalHours: 'Total hours',
    appointmentsCount: 'Number of appointments',
    studentsCount: 'Number of students',
    tutorSignature: 'Signature of the employee-student',
    teacherSignature: 'Signature of the teacher-supervisor',
    managerSignature: 'Manager signature',
    formattedDay: '{{date, day}}',
    formattedDate: '{{date, short}}',
  },
  appointment: {
    tutor: 'Tutor',
    tutored: 'Tutored student',
    details: 'More infos',
    cancel: 'Cancel appointment',
    statusAccepted: 'Accepted',
    statusRefused: 'Cancelled',
    statusPending: 'Pending',
    delete: {
      confirmDescription:
        'This action cannot be undone. The appointment will be cancelled indefinitely, do you still want to continue?',
    },
  },
  appointments: {
    dateSelectLabel: 'Starting from',
    statusLabel: 'Appointments status',
    noContent: 'No appointments currently available',
  },
  confirmDialog: {
    title: 'Are you sure?',
    description: 'This action cannot be undone. Do you still want to continue?',
    confirmBtn: 'Continue',
    cancelBtn: 'Cancel',
  },
};
