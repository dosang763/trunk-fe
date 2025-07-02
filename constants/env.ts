const NEXT_PUBLIC_API_URL = process.env.NEXT_PUBLIC_API_URL;

export const baseURL = NEXT_PUBLIC_API_URL!;

export const isDevMode = process.env.NODE_ENV === "development";
export const isProdMode = process.env.NODE_ENV === "production";
