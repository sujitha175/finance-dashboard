export const CATEGORIES = [
  "Food & Dining",
  "Transport",
  "Shopping",
  "Entertainment",
  "Healthcare",
  "Utilities",
  "Salary",
  "Freelance",
  "Investment",
  "Other",
];

export const mockTransactions = [
  { id: 1, date: "2026-04-01", description: "Monthly Salary", amount: 75000, category: "Salary", type: "income" },
  { id: 2, date: "2026-04-02", description: "Swiggy Order", amount: 340, category: "Food & Dining", type: "expense" },
  { id: 3, date: "2026-04-03", description: "Ola Cab", amount: 180, category: "Transport", type: "expense" },
  { id: 4, date: "2026-04-04", description: "Netflix Subscription", amount: 649, category: "Entertainment", type: "expense" },
  { id: 5, date: "2026-03-28", description: "Freelance Project", amount: 18000, category: "Freelance", type: "income" },
  { id: 6, date: "2026-03-27", description: "Grocery Store", amount: 2100, category: "Food & Dining", type: "expense" },
  { id: 7, date: "2026-03-26", description: "Electricity Bill", amount: 1200, category: "Utilities", type: "expense" },
  { id: 8, date: "2026-03-25", description: "Metro Card Recharge", amount: 500, category: "Transport", type: "expense" },
  { id: 9, date: "2026-03-24", description: "Amazon Purchase", amount: 3499, category: "Shopping", type: "expense" },
  { id: 10, date: "2026-03-23", description: "Doctor Visit", amount: 800, category: "Healthcare", type: "expense" },
  { id: 11, date: "2026-03-20", description: "Monthly Salary", amount: 75000, category: "Salary", type: "income" },
  { id: 12, date: "2026-03-18", description: "Zomato Order", amount: 520, category: "Food & Dining", type: "expense" },
  { id: 13, date: "2026-03-15", description: "Internet Bill", amount: 999, category: "Utilities", type: "expense" },
  { id: 14, date: "2026-03-12", description: "Movie Tickets", amount: 600, category: "Entertainment", type: "expense" },
  { id: 15, date: "2026-03-10", description: "SIP Investment", amount: 5000, category: "Investment", type: "expense" },
  { id: 16, date: "2026-03-08", description: "Freelance Design", amount: 12000, category: "Freelance", type: "income" },
  { id: 17, date: "2026-03-05", description: "Petrol", amount: 1500, category: "Transport", type: "expense" },
  { id: 18, date: "2026-02-28", description: "Monthly Salary", amount: 75000, category: "Salary", type: "income" },
  { id: 19, date: "2026-02-25", description: "Clothing Purchase", amount: 2800, category: "Shopping", type: "expense" },
  { id: 20, date: "2026-02-20", description: "Freelance Project", amount: 9000, category: "Freelance", type: "income" },
  { id: 21, date: "2026-02-18", description: "Restaurant Dinner", amount: 1800, category: "Food & Dining", type: "expense" },
  { id: 22, date: "2026-02-15", description: "Electricity Bill", amount: 1100, category: "Utilities", type: "expense" },
  { id: 23, date: "2026-02-10", description: "Spotify Premium", amount: 119, category: "Entertainment", type: "expense" },
  { id: 24, date: "2026-02-08", description: "Pharmacy", amount: 450, category: "Healthcare", type: "expense" },
  { id: 25, date: "2026-02-05", description: "Cab Rides", amount: 720, category: "Transport", type: "expense" },
];

// Compute a 6-month balance trend
export function getBalanceTrend(transactions) {
  const months = ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"];
  const map = {};
  transactions.forEach((t) => {
    const d = new Date(t.date);
    const label = d.toLocaleString("default", { month: "short" });
    if (!map[label]) map[label] = 0;
    map[label] += t.type === "income" ? t.amount : -t.amount;
  });
  let running = 20000;
  return months.map((m) => {
    running += map[m] || 0;
    return { month: m, balance: Math.max(running, 0) };
  });
}

export function getCategoryBreakdown(transactions) {
  const map = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });
  return Object.entries(map)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}
