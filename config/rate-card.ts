// All hackathon system parameters and fictional ABES Cloud rates live here.
export const SYSTEM = {
  targetUtilisation: 0.70,
  minimumInstances: 1,
  scaleUpDelayHours: 1,
  monthHours: 720,
  daysPerMonth: 30,
};
export const RATES = {
  iaas: { small: { price: 4, capacity: 100 }, medium: { price: 8, capacity: 200 }, large: { price: 16, capacity: 400 } },
  reservedDiscount: 0.40,
  paas: { pricePerHour: 6, capacity: 150 },
  saas: { pricePerUserMonth: 150 },
  onPremise: { purchasePrice: 240000, amortisationMonths: 36, monthlyPower: 3000, capacity: 400 },
  storagePerGbMonth: 2,
  dataOutPerGb: 5,
};
export const TEMPLATES: Record<string, number[]> = {
  "college ERP": [35,30,28,25,22,25,45,90,140,180,210,230,240,220,200,190,180,170,150,130,110,85,60,45],
  "food delivery": [20,15,10,8,10,25,70,120,160,190,170,140,120,130,180,230,280,320,300,260,180,100,60,35],
  "steady": Array(24).fill(80),
};
