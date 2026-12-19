import { RATES, SYSTEM } from "@/config/rate-card";
export type Workload = { users:number; traffic:number[]; storageGb:number; dataOutGb:number; needsOsControl:boolean; campusData:boolean };
const ceil = Math.ceil;
const money = (n:number) => Math.round(n*100)/100;
export function validateWorkload(w:Workload) {
  if (!Number.isFinite(w.users) || w.users < 1 || w.users > 1000000) throw new Error("Users must be between 1 and 1,000,000.");
  if (!Array.isArray(w.traffic) || w.traffic.length !== 24 || w.traffic.some(x => !Number.isFinite(x) || x < 0 || x > 100000)) throw new Error("Traffic must contain exactly 24 non-negative hourly request-per-second values.");
  if (![w.storageGb,w.dataOutGb].every(x => Number.isFinite(x) && x >= 0 && x <= 1000000)) throw new Error("Storage and data-out must be non-negative values.");
}
export function recommend(w:Workload) {
  const max = Math.max(...w.traffic);
  const serviceModel = w.needsOsControl ? "IaaS" : (w.users >= 500 || max > 150 ? "PaaS" : "SaaS");
  const deploymentModel = w.campusData ? (max > 150 ? "Hybrid" : "Private") : "Public";
  const reasons = [
    w.needsOsControl ? "OS-level control is required, so virtual machines (IaaS) provide the needed control." : serviceModel === "PaaS" ? "The workload has substantial traffic or user demand, so a managed application platform (PaaS) reduces infrastructure management." : "The workload is user-oriented and does not require OS-level control, so a subscription-style SaaS model is suitable.",
    w.campusData ? (deploymentModel === "Hybrid" ? "Campus data must remain on campus while peak-facing services can use public cloud, so Hybrid is recommended." : "Data must remain on campus, so Private deployment is recommended.") : "No campus-only data restriction was selected, so Public cloud is the simplest deployment model."
  ];
  return { serviceModel, deploymentModel, reasons };
}
export function estimate(w:Workload) {
  validateWorkload(w);
  const storage = w.storageGb * RATES.storagePerGbMonth;
  const transfer = w.dataOutGb * RATES.dataOutPerGb;
  const peak = Math.max(...w.traffic);
  const tiers = Object.entries(RATES.iaas) as [keyof typeof RATES.iaas,{price:number;capacity:number}][];
  const chosen = tiers.find(([,v]) => v.capacity * SYSTEM.targetUtilisation >= peak) || tiers[2];
  const vm = chosen[1];
  const iaasCompute = vm.price * SYSTEM.monthHours;
  const reservedCompute = iaasCompute * (1-RATES.reservedDiscount);
  const paasInstances = Math.max(1,ceil(peak/(RATES.paas.capacity*SYSTEM.targetUtilisation)));
  const paasCompute = paasInstances * RATES.paas.pricePerHour * SYSTEM.monthHours;
  const saasCompute = w.users * RATES.saas.pricePerUserMonth;
  const onPremCompute = RATES.onPremise.purchasePrice/RATES.onPremise.amortisationMonths + RATES.onPremise.monthlyPower;
  const options = [
    {name:"On-demand IaaS",compute:money(iaasCompute),storage:money(storage),transfer:money(transfer),total:money(iaasCompute+storage+transfer),detail:`${String(chosen[0]).toUpperCase()} VM × 720 hours`},
    {name:"Reserved IaaS",compute:money(reservedCompute),storage:money(storage),transfer:money(transfer),total:money(reservedCompute+storage+transfer),detail:"Same VM, 40% discount, billed for all 720 hours"},
    {name:"PaaS",compute:money(paasCompute),storage:money(storage),transfer:money(transfer),total:money(paasCompute+storage+transfer),detail:`${paasInstances} instances × ₹6 × 720 hours`},
    {name:"SaaS",compute:money(saasCompute),storage:0,transfer:0,total:money(saasCompute),detail:`${w.users} users × ₹150 per user/month`},
    {name:"On-premise",compute:money(onPremCompute),storage:money(storage),transfer:money(transfer),total:money(onPremCompute+storage+transfer),detail:"₹2,40,000 amortised over 36 months + ₹3,000 upkeep"}
  ];
  const hourly = w.traffic.map((requests,h) => ({hour:`${String(h).padStart(2,"0")}:00`,requests,instances:Math.max(SYSTEM.minimumInstances,ceil(requests/(vm.capacity*SYSTEM.targetUtilisation)))}));
  const fixed = Math.max(1,...hourly.map(x=>x.instances));
  let active = SYSTEM.minimumInstances, breaches:number[]=[];
  const elastic = hourly.map((x,i) => {
    const needed = x.instances;
    const served = active;
    if (needed > served) breaches.push(i);
    const result = {...x, instances:served, required:needed, fixedInstances:fixed, breach:needed>served};
    active = Math.max(SYSTEM.minimumInstances,needed); // a newly requested instance is available next hour
    return result;
  });
  const fixedMonthly = fixed * vm.price * SYSTEM.monthHours;
  const elasticMonthly = elastic.reduce((s,x)=>s+x.instances*vm.price,0);
  const waste = fixed ? money((fixedMonthly-elasticMonthly)/fixedMonthly*100) : 0;
  const breakEvenMonth = Math.ceil((RATES.onPremise.purchasePrice + RATES.onPremise.monthlyPower*RATES.onPremise.amortisationMonths) / Math.max(1,(options[0].total - RATES.onPremise.monthlyPower)));
  return {recommendation:recommend(w),options,elasticity:{hourly:elastic,fixedInstances:fixed,overProvisioningWastePercent:waste,monthlySavings:money(fixedMonthly-elasticMonthly),slaBreachHours:breaches.map(h=>h),peakRequests:peak,breakEvenMonth}};
}
