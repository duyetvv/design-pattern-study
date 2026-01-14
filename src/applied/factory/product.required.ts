import { RuleParam, RuleResponse } from "../../types";
import { BaseRule } from "./product";

export class RequiredRule implements BaseRule {
  test({ val }: RuleParam): boolean {
    return !!val && val.length > 0;
  }
  res({ name, arg }: RuleParam): RuleResponse {
    return {
      name,
      code: "required",
      msg: "This value should not empty",
    };
  }
}