import { ValidatorFactory } from "./factory";
import { BaseRule } from "./product";
import { PhoneRule } from "./product.phone";

export class PhoneFactory implements ValidatorFactory {
  instantiate(): BaseRule {
    return new PhoneRule();
  }
}