const func = (...args: any[]) => { };

export type TFC<T, A extends Parameters<typeof func> = []> = T | ((...args: A) => T);

export const fc = <T, A extends Parameters<typeof func>>(fc: TFC<T, A>, ...args: A): T => {
  return fc instanceof Function ? fc(...args) : fc;
};