import { ValidatorFactory } from "./factory";
import { RequiredRule } from "./product.required";

export class RequiredFactory implements ValidatorFactory {
  instantiate() {
    return new RequiredRule();
  }
}