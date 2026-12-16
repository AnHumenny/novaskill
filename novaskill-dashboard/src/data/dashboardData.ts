export const dashboardData = {
  meta: {
    company: 'NovaSkill',
    period: 'Июнь — август 2026',
    reportType: 'Аналитический отчёт',
  },

  monthlyLeads: [
    { month: 'Июнь', contacts: 92, hotLeads: 9 },
    { month: 'Июль', contacts: 127, hotLeads: 14 },
    { month: 'Август', contacts: 176, hotLeads: 18 },
  ],

  launch: {
    averageContacts: 420,
    peakContacts: 690,
    peakHotLeads: 86,
    peakDurationDays: 2,
  },

  traffic: {
    eveningShare: 64,
    eveningStart: '18:30',
    eveningEnd: '22:30',
    workingDaysPerWeek: 7,
  },

  outsourcing: {
    managersInStaff: 12,
    averageManagersOnShift: 9.2,
    callsPerManagerPerDay: 96,
    messagesPerManagerPerDay: 118,
    phoneMinutesPerManagerPerDay: 128,
    recordedActivityHoursPerManager: 6.2,
  },

  response: {
    medianFirstContactMinutes: 520,
    answeredWithin15Minutes: 6,
    answeredWithin3Hours: 34,
    automationFirstResponse: 65,
  },

  funnel: {
    warmContacts: {
      startedDialogue: 64,
      orderedOrDeposited: 18,
      fullyPaidWithin14Days: 7,
    },
    hotLeads: {
      startedDialogue: 82,
      orderedOrDeposited: 61,
      fullyPaidWithin14Days: 43,
    },
  },

  staffing: {
    usefulWorkHoursPerDay: 48,
    usefulHoursPerManagerPerShift: 7,
    shiftsPerEmployeePerWeek: 6,
    workingDaysPerWeek: 7,
    standardWorkDaysPerWeek: 5,
    reserveShare: 20,
  },
} as const;