export type Membership = {
  name: string;
  threshold: number;
  bonus: number;
  color: string;
};

export type Outlet = {
  id: string;
  name: string;
  district: string;
  bonus: number;
  vibe: string;
};

export type Product = {
  id: string;
  name: string;
  price: number;
  points: number;
  note: string;
};

export type Reward = {
  id: string;
  name: string;
  cost: number;
  description: string;
};

export type Challenge = {
  id: string;
  name: string;
  goal: number;
  progress: number;
  reward: number;
  description: string;
};

export type Activity = {
  type: string;
  detail: string;
  time: string;
};

export type Promo = {
  title: string;
  text: string;
};

export type Dashboard = {
  balance: number;
  lifetime: number;
  streak: number;
  redemptions: number;
  selectedOutletId: string;
  selectedProductId: string;
  completedChallenges: string[];
  activity: Activity[];
  membershipLevels: Membership[];
  outlets: Outlet[];
  products: Product[];
  rewards: Reward[];
  challenges: Challenge[];
  promo: Promo;
  backendStatus: string;
};

export const membershipLevels: Membership[] = [
  { name: "Bronze", threshold: 0, bonus: 1, color: "#c9a27b" },
  { name: "Silver", threshold: 250, bonus: 1.1, color: "#bfd0dd" },
  { name: "Gold", threshold: 700, bonus: 1.25, color: "#f0c56b" },
  { name: "Platinum", threshold: 1500, bonus: 1.4, color: "#a6efe1" },
];

export const outlets: Outlet[] = [
  { id: "senopati", name: "Senopati Brew Bar", district: "Jakarta Selatan", bonus: 12, vibe: "Quiet premium meetings" },
  { id: "blokm", name: "Blok M House Roast", district: "Jakarta Selatan", bonus: 10, vibe: "After-work crowd" },
  { id: "bdg", name: "Dago Morning Lab", district: "Bandung", bonus: 14, vibe: "Weekend explorer stop" },
  { id: "sby", name: "Tunjungan Roast Club", district: "Surabaya", bonus: 11, vibe: "Office lunch crowd" },
];

export const products: Product[] = [
  { id: "americano", name: "Americano", price: 28000, points: 30, note: "Fast daily driver" },
  { id: "latte", name: "Oat Latte", price: 42000, points: 45, note: "Best for long work sessions" },
  { id: "manual", name: "Single Origin Pour Over", price: 52000, points: 58, note: "Discovery and prestige" },
];

export const rewards: Reward[] = [
  { id: "espresso", name: "Free Espresso", cost: 120, description: "A quick reward for frequent visits." },
  { id: "upgrade", name: "Drink Upgrade", cost: 180, description: "Upgrade your regular drink to a larger size." },
  { id: "passport", name: "Coffee Passport Badge", cost: 250, description: "Unlock a visible badge on your profile." },
];

export const challenges: Challenge[] = [
  { id: "morning", name: "Morning Ritual", goal: 3, progress: 1, reward: 60, description: "Buy coffee before 10 AM three times this week." },
  { id: "explorer", name: "Outlet Explorer", goal: 4, progress: 2, reward: 80, description: "Visit four different outlets in one season." },
  { id: "squad", name: "Squad Goals", goal: 5, progress: 3, reward: 100, description: "Invite friends and complete five shared purchases." },
];

const promoByLevel: Record<string, Promo> = {
  Bronze: { title: "Starter perk", text: "Bonus 2x points on your next Americano if you buy before 10 AM." },
  Silver: { title: "Office hour perk", text: "Get a free size upgrade on oat drinks at selected outlets this week." },
  Gold: { title: "Explorer reward", text: "Unlock a limited pour-over tasting invite at a partner outlet." },
  Platinum: { title: "VIP drop", text: "Early access to a seasonal blend and 20% off merchandise." },
};

export const defaultDashboard: Dashboard = {
  balance: 160,
  lifetime: 160,
  streak: 4,
  redemptions: 0,
  selectedOutletId: outlets[0].id,
  selectedProductId: products[0].id,
  completedChallenges: ["morning"],
  activity: [
    { type: "Welcome bonus", detail: "+100 points for onboarding", time: "Just now" },
    { type: "First scan", detail: "Started collecting outlet stamps", time: "Today" },
  ],
  membershipLevels,
  outlets,
  products,
  rewards,
  challenges,
  promo: promoByLevel.Bronze,
  backendStatus: "Checking backend...",
};

export function formatNumber(value: number) {
  return new Intl.NumberFormat("id-ID").format(value);
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("id-ID").format(value);
}

export function getLevel(lifetime: number) {
  return [...membershipLevels].reverse().find((level) => lifetime >= level.threshold) ?? membershipLevels[0];
}

export function getProgress(lifetime: number) {
  const current = getLevel(lifetime);
  const index = membershipLevels.findIndex((level) => level.name === current.name);
  const next = membershipLevels[index + 1];
  if (!next) {
    return { progress: 100, nextName: "max tier" };
  }
  const span = next.threshold - current.threshold;
  const progress = ((lifetime - current.threshold) / span) * 100;
  return { progress: Math.max(0, Math.min(100, progress)), nextName: next.name };
}

export function getPromo(levelName: string) {
  return promoByLevel[levelName] ?? promoByLevel.Bronze;
}

export function createFallbackDashboard(): Dashboard {
  return {
    ...defaultDashboard,
    promo: promoByLevel.Bronze,
  };
}

export function applyLocalAction(current: Dashboard, action: { type: string; id?: string }): Dashboard {
  const next: Dashboard = {
    ...current,
    activity: [...current.activity],
    completedChallenges: [...current.completedChallenges],
  };
  const activeOutlet = current.outlets.find((outlet) => outlet.id === next.selectedOutletId) ?? current.outlets[0];
  const activeProduct = current.products.find((product) => product.id === next.selectedProductId) ?? current.products[0];
  const level = getLevel(next.lifetime);
  const levelBonus = level.bonus;

  const addActivity = (type: string, detail: string) => {
    next.activity = [{ type, detail, time: "Just now" }, ...next.activity].slice(0, 6);
  };

  if (action.type === "select-outlet" && action.id) {
    next.selectedOutletId = action.id;
    addActivity("Outlet selected", `Switched active outlet to ${current.outlets.find((outlet) => outlet.id === action.id)?.name ?? "selected outlet"}.`);
  }

  if (action.type === "select-product" && action.id) {
    next.selectedProductId = action.id;
  }

  if (action.type === "buy" || action.type === "buy-product") {
    const product = current.products.find((item) => item.id === (action.id ?? current.selectedProductId)) ?? activeProduct;
    const earned = Math.round((product.points + activeOutlet.bonus) * levelBonus);
    next.balance += earned;
    next.lifetime += earned;
    next.streak += 1;
    addActivity("Product purchased", `${product.name} at ${activeOutlet.name} earned ${earned} points.`);
  }

  if (action.type === "redeem" && action.id) {
    const reward = current.rewards.find((item) => item.id === action.id);
    if (reward && next.balance >= reward.cost) {
      next.balance -= reward.cost;
      next.redemptions += 1;
      addActivity("Reward redeemed", `Claimed ${reward.name} for ${reward.cost} points.`);
    }
  }

  if (action.type === "complete-challenge" && action.id) {
    const challenge = current.challenges.find((item) => item.id === action.id);
    if (challenge && !next.completedChallenges.includes(challenge.id)) {
      next.completedChallenges.push(challenge.id);
      next.balance += challenge.reward;
      next.lifetime += challenge.reward;
      addActivity("Challenge completed", `${challenge.name} unlocked ${challenge.reward} bonus points.`);
    }
  }

  if (action.type === "promo") {
    addActivity("Personal promo", `Refreshed ${getPromo(level.name).title} based on your current tier.`);
  }

  next.promo = getPromo(getLevel(next.lifetime).name);
  return next;
}
