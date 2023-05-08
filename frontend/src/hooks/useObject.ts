import { useMemo } from "react";

export const useObject = <T extends object>(initial: T) => {
  return useMemo(() => initial, []);
};