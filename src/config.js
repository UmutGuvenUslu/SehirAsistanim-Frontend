// Backend address. Set VITE_API_BASE_URL in .env.local to use a different one.
const DEFAULT_API_BASE_URL = "https://sehirasistanim-backend-production.up.railway.app";

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE_URL
).replace(/\/+$/, "");
