export const type = (type: any) => {
  if (Array.isArray(type))
    return 'array';

  if (typeof type === 'number') {
    if (isNaN(type))
      return 'number';

    if (type === (type | 0))
      return 'int';

    return 'float';
  }

  return typeof type;
};