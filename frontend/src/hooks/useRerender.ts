import { useMemo, useState } from "react";

export const useRerender = () => {
  const [_, update] = useState(0);
  return useMemo(() => update.bind(null, v => v + 1), []);
};