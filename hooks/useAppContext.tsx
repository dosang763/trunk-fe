// import { AuthState } from "@/stores/authStore";
// import { createContext, useContext } from "react";

// export const AppContext = createContext<AppContextProps | undefined>(undefined);

// export interface AppContextProps extends AuthState {
//   isDevMode: boolean;
//   isLoading: boolean;
//   isAppReady: boolean;
//   setIsAppReady: (value: boolean) => void;
//   setIsLoading: (value: boolean) => void;
// }

// export const useAppContext = (): AppContextProps => {
//   const context = useContext(AppContext);
//   if (!context) {
//     throw new Error("useAppLangContext must be used within AppLangProvider");
//   }
//   return context;
// };
