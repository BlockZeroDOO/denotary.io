declare type TForwardProps<P extends object, T extends keyof JSX.IntrinsicElements, K = ''> = (
  P & Omit<JSX.IntrinsicElements[T], keyof P | 'ref' | K>
);