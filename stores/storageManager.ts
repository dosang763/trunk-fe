import { LOCAL_STORAGE_KEY as KEY } from "@/constants/enum";

export type StorageType = "localStorage" | "sessionStorage";
export type StorageKey = keyof typeof KEY;

class createStorage {
  public key: StorageKey;
  public storageType: StorageType;

  constructor(type: StorageType = "localStorage", key: StorageKey) {
    this.storageType = type;
    this.key = key;
  }

  public getStore() {
    if (typeof window === "undefined") return { localStorage: undefined };
    const storage = window?.[this.storageType].getItem(this.key) ?? undefined;
    return { storage };
  }

  public get() {
    const { storage } = this.getStore();
    return storage;
  }

  public set(token?: string) {
    if (!token) return this.delete();
    window?.[this.storageType].setItem(this.key, token);
  }

  public delete() {
    window?.[this.storageType].removeItem(this.key);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any)?.cookieStore?.delete(this.key);
  }
}

export const accessTokenStorage = new createStorage("localStorage", "TOKEN");
export const refreshTokenStorage = new createStorage(
  "localStorage",
  "REFRESH_TOKEN"
);
export const themeLocalStorage = new createStorage("localStorage", "THEME");
