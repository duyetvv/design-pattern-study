import type { FieldResult, Rules, RuleKey } from "../../types";
import { type ValidatorStore } from "../../store";

/**
 * Example Validator class that apply the builder pattern.
 * By add the bindStore method to init it own store
 * It a litle distince from the pure builder patter template
 * But the example here cover the core idea of the builder patter.
 * We cut down the contructor to small actions.
 */

class Validator {
  private static store: ValidatorStore | null = null;
 
  static bindStore(storeInstance?: ValidatorStore) {
    this.store = storeInstance || null;
    return this;
  }

  static run(rules: Rules, fieldName: string, val: string): FieldResult {
    const rulekeys = Object.keys(rules);

    if (!rulekeys.length) {
      return { isValid: true, res: null };
    }

    const fieldResult = {
      isValid: false,
      res: [{
        name: "string",
        arg: "ArgType",
        code: "string",
        msg: "string",
      }],
    };

    if (this.store) {
      this.store.updateField(fieldName, fieldResult);
    }

    return fieldResult;
  }
}

export default Validator;
