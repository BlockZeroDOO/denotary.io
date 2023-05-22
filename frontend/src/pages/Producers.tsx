import { makeApp } from "App";
import { Block } from "components/Block";
import { Producers } from "widgets/Producers";

export const ProducersPage = makeApp(() => (
  <Producers />
));