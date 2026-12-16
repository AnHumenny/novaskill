import { dashboardData } from '../data/dashboardData';

const ceil = (value: number): number => Math.ceil(value);

export function calculateStaffing() {
  const {
    usefulWorkHoursPerDay,
    usefulHoursPerManagerPerShift,
    shiftsPerEmployeePerWeek,
    workingDaysPerWeek,
    standardWorkDaysPerWeek,
    reserveShare,
  } = dashboardData.staffing;

  const managersPerShift = ceil(
    usefulWorkHoursPerDay / usefulHoursPerManagerPerShift,
  );

  const weeklyDemand = usefulWorkHoursPerDay * workingDaysPerWeek;

  const fiveDayCapacity =
    usefulHoursPerManagerPerShift * standardWorkDaysPerWeek;

  const sixDayStaff = ceil(
  (managersPerShift * workingDaysPerWeek) / shiftsPerEmployeePerWeek,
  );
  const fiveDayStaff = ceil(weeklyDemand / fiveDayCapacity);

  const staffWithReserve = ceil(
    fiveDayStaff * (1 + reserveShare / 100),
  );

  return {
    managersPerShift,
    sixDayStaff,
    fiveDayStaff,
    staffWithReserve,
    usefulWorkHoursPerDay,
    usefulHoursPerManagerPerShift,
    reserveShare,
  };
}

export function calculateShiftLoad(managers: number) {
  const demand = dashboardData.staffing.usefulWorkHoursPerDay;

  const capacity =
    managers * dashboardData.staffing.usefulHoursPerManagerPerShift;

  const deficit = Math.max(demand - capacity, 0);
  const surplus = Math.max(capacity - demand, 0);

  let status: 'deficit' | 'balance' | 'reserve';

  if (capacity < demand) {
    status = 'deficit';
  } else if (capacity <= demand * 1.1) {
    status = 'balance';
  } else {
    status = 'reserve';
  }

  return {
    managers,
    demand,
    capacity,
    deficit,
    surplus,
    status,
    utilization: capacity > 0 ? (demand / capacity) * 100 : 0,
    hoursPerManager: managers > 0 ? demand / managers : 0,
  };
}

export function calculateLeadGrowth() {
  const months = dashboardData.monthlyLeads;

  const firstMonth = months[0];
  const lastMonth = months[months.length - 1];

  const contactsGrowth =
    ((lastMonth.contacts - firstMonth.contacts) / firstMonth.contacts) * 100;

  const hotLeadsGrowth =
    ((lastMonth.hotLeads - firstMonth.hotLeads) / firstMonth.hotLeads) * 100;

  return {
    contactsGrowth,
    hotLeadsGrowth,
    contactsPerHotLead: lastMonth.contacts / lastMonth.hotLeads,
  };
}

export function calculateFunnel() {
  const { warmContacts, hotLeads } = dashboardData.funnel;

  return {
    warmContacts: [
      { name: 'Начали диалог', value: warmContacts.startedDialogue },
      { name: 'Заказ / предоплата', value: warmContacts.orderedOrDeposited },
      { name: 'Полная оплата', value: warmContacts.fullyPaidWithin14Days },
    ],
    hotLeads: [
      { name: 'Начали диалог', value: hotLeads.startedDialogue },
      { name: 'Заказ / предоплата', value: hotLeads.orderedOrDeposited },
      { name: 'Полная оплата', value: hotLeads.fullyPaidWithin14Days },
    ],
  };
}

export function calculateKpis() {
  const months = dashboardData.monthlyLeads;
  const latest = months[months.length - 1];
  const growth = calculateLeadGrowth();

  return {
    dailyContacts: latest.contacts,
    dailyHotLeads: latest.hotLeads,
    contactsGrowth: growth.contactsGrowth,
    firstContactMinutes: dashboardData.response.medianFirstContactMinutes,
    eveningShare: dashboardData.traffic.eveningShare,
    automationShare: dashboardData.response.automationFirstResponse,
  };
}
