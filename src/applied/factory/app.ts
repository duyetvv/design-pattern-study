import { RequiredFactory } from "./factory.required";
import { PhoneFactory } from "./factory.phone";
import { ValidateService } from "./service";


const required = new RequiredFactory();
const phone = new PhoneFactory();

const validator = new ValidateService([required, phone]);
validator.validate({ val: "duyetvv", name: "username", })
