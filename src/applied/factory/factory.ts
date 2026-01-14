import { BaseRule } from "./product";

export interface ValidatorFactory {
  instantiate(): BaseRule
}
