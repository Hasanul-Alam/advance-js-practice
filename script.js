// Learning proxy
const mainObj = {
  name: "Hasanul",
  age: 27,
  address: "Dhaka",
  isMarried: true,
};

const proxyOfMainObj = new Proxy(mainObj, {
  get(target, prop) {
    if (prop in target) {
      // return target[prop]; // This is good. But usign reflect is better
      return Reflect.get(target, prop);
    } else {
      return "property doesn't exist.";
    }
  },

  set(target, property, newValue) {
    switch (property) {
      case "name":
      case "address":
        if (typeof newValue !== "string") {
          throw new Error(`${property} must be a string.`);
        }
        break;
      case "isMarried":
        if (typeof newValue !== "boolean") {
          throw new Error(`${property} must be boolean.`);
        }
        break;
      case "age":
        if (typeof newValue !== "number") {
          throw new Error(`${property} must be a number`);
        } else if (newValue <= 0) {
          throw new Error("age must be greater than 0");
        }
    }
    target[property] = newValue; // Instead of this, we can use Reflect. It provides default js behaviour.
    Reflect.set(target, property, newValue); // This reflect gives us the default behaviour to set value in an object.
  },
});

proxyOfMainObj.age = 50;

console.log(proxyOfMainObj.age);
