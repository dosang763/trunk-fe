import { Middleware } from "redux";

const _netMiddlewareClosure = (): Middleware => {
  return () => (next) => async (action) => {
    switch (action.type) {
      default:
        next(action);
        break;
    }
  };
};

export const netMiddleware = _netMiddlewareClosure();
