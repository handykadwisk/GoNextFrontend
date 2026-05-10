export const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";

export function resolveDashboardEndpoint(action: string, id?: string) {
  switch (action) {
    case "select-outlet":
      return "/api/v1/select-outlet";
    case "select-product":
      return "/api/v1/select-product";
    case "buy":
    case "buy-product":
      return "/api/v1/purchase";
    case "redeem":
      return "/api/v1/redeem";
    case "complete-challenge":
      return `/api/v1/challenges/${id ?? ""}/complete`;
    default:
      return "/api/v1/promo/refresh";
  }
}
