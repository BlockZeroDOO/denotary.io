import { useRerender } from "hooks/useRerender";
import { useLayoutEffect } from "react";

import { fc } from "./fc";

type TUseReturn<T> = [
  state: Shared<T>['state'],
  setState: Shared<T>['setState']
];

export class Shared<T> {
  #state: T;
  #subs = new Set<() => void>();

  constructor(initial: T | (() => T)) {
    this.#state = fc(initial);
  }

  get state() {
    return this.#state;
  }

  set state(v: T) {
    this.#state = v;

    for (const sub of this.#subs)
      sub();
  }

  getState() {
    return this.state;
  }

  setState(v: T | ((o: T) => T)) {
    this.state = fc(v, this.state);
  }

  useState() {
    const rerender = useRerender();

    useLayoutEffect(() => {
      this.#subs.add(rerender);

      return () => {
        this.#subs.delete(rerender);
      };
    }, []);

    return [
      this.state,
      this.setState.bind(this)
    ] as TUseReturn<T>;
  }
}