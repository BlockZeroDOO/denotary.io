import React from "react";

export const processDecimalInput = (
  inputValue: string,
  poolPrecision: number | undefined,
  defaultPrecision: number = 4
): string => {
  let value = inputValue.replace(/,/g, '.').replace(/[^\d.]/g, '');
  const parts = value.split('.');

  if (parts.length > 2) {
    value = parts[0] + '.' + parts.slice(1).join('');
  }

  if (value.startsWith('.')) {
    value = '0' + value;
  }

  const precision = poolPrecision ?? defaultPrecision;
  const decimalParts = value.split('.');

  if (decimalParts.length > 1 && decimalParts[1].length > precision) {
    value = decimalParts[0] + '.' + decimalParts[1].substring(0, precision);
  }

  return value;
};

export const createDecimalInputHandler = (
  setInputValue: (value: string) => void,
  poolPrecision: number | undefined,
  defaultPrecision: number = 4
) => {
  return (e: React.ChangeEvent<HTMLInputElement>) => {
    const processedValue = processDecimalInput(e.target.value, poolPrecision, defaultPrecision);
    setInputValue(processedValue);
  };
};