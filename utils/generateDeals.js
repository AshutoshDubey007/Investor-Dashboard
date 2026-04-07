const fs = require("fs");

const industries = ["Fintech", "Healthcare", "Edtech", "AI"];
const risks = ["Low", "Medium", "High"];

const deals = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  company: `Startup ${i + 1}`,
  industry: industries[i % industries.length],
  roi: Math.floor(Math.random() * 20) + 10,
  risk: risks[i % risks.length],
  investmentRequired: Math.floor(Math.random() * 100000) + 20000,
  growth: [5, 10, 15, 20],
}));

fs.writeFileSync("data/deals.json", JSON.stringify(deals, null, 2));

console.log("Deals generated!");