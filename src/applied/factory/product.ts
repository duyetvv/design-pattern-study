import { RuleParam, RuleResponse } from "../../types";

export interface BaseRule {
  test(params: RuleParam): boolean;
  res(params: RuleParam): RuleResponse;
}

export const getErrMsg = (orgMsg: string, fieldName: string, arg: string): string => {
  return orgMsg.replace("{#fieldName}", fieldName).replace("{#arg}", arg);
}