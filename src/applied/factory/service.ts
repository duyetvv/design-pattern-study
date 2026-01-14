import { FieldResult, RuleParam, RuleResponse } from "../../types";
import { ValidatorFactory } from "./factory";

export class ValidateService {
  constructor(private factorys: ValidatorFactory[]) { }

  validate(params: RuleParam): FieldResult {
    let isValid: boolean = true;
    let res: RuleResponse[] | null = null;

    this.factorys.forEach(factory => {
      const validator = factory.instantiate();

      isValid = isValid && validator.test(params);
      res.push(validator.res(params));
    })

    return {
      isValid,
      res
    }
  }
}

/**
 * That one can enhance to use the register method to changes the instance of Concrete Factory
 * 
 */