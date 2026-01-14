import { RuleParam, RuleResponse } from "../../types";
import { BaseRule } from "./product";

export class PhoneRule implements BaseRule {
  test({ val }: RuleParam): boolean {
    return !!val && val.length > 0;
  }
  res({ name, arg }: RuleParam): RuleResponse {
    return {
      name,
      code: "phone",
      msg: "This value should not empty",
    };
  }
}