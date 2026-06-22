// بيانات الصفقات
const deals = [
  { client: "A", value: 1500, daysToClose: 12 },
  { client: "B", value: 2200, daysToClose: 18 },
  { client: "C", value: 1000, daysToClose: 8 },
  { client: "D", value: 1800, daysToClose: 15 },
  { client: "E", value: 2500, daysToClose: 20 }
];

// بيانات قمع المبيعات
const leads = 120;
const qualifiedLeads = 50;
const proposals = 20;
const closedDeals = 5;

// Total Bookings
const totalBookings = deals.reduce((sum, deal) => sum + deal.value, 0);

// Deal Size
const dealSize = totalBookings / closedDeals;

// Time to Close
const totalDays = deals.reduce((sum, deal) => sum + deal.daysToClose, 0);
const timeToClose = totalDays / closedDeals;

// تحليل الفاقد في كل مرحلة
const lostFromLeads = leads - qualifiedLeads;
const lostFromQualified = qualifiedLeads - proposals;
const lostFromProposals = proposals - closedDeals;

console.log("Closed Deals:", closedDeals);
console.log("Leads:", leads);
console.log("Proposals:", proposals);

console.log("Total Bookings:", totalBookings, "JOD");
console.log("Deal Size:", dealSize, "JOD");
console.log("Time to Close:", timeToClose, "days");

console.log("Lost Leads → Qualified Leads:", lostFromLeads);
console.log("Lost Qualified Leads → Proposals:", lostFromQualified);
console.log("Lost Proposals → Closed Deals:", lostFromProposals);