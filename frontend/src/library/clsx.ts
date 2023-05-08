
export type TClsxItem = string | undefined | [value: string | undefined, condition?: any];

export const clsx = (...items: TClsxItem[]) => {
  const output = new Set<string | undefined>();

  for (let i = 0; i < items.length; i++) {
    const item = items[i];

    if (!Array.isArray(item)) {
      output.add(item);
      continue;
    }

    const [value, condition = true] = item;
    output.add(condition ? value : undefined);
  }

  return [...output].filter(Boolean).join(' ');
};