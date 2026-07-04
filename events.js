// The Events Module and EventEmitter Class
const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

eventEmitter.on("tutorial", () => {
  console.log("Tutorial event emitted");
});

eventEmitter.emit("tutorial");

class Person extends EventEmitter {
  constructor(name) {
    super();
    this._name = name;
  }

  get name() {
    return this._name;
  }
}

const Amitesh = new Person("Amitesh");
// Since Person extends the EventEmitter class, that means Amitesh is also an instance of EventEmitter class

 
const Harsh = new Person("Harsh");

Harsh.on("name", () => {
  console.log("Person's object got created " + Harsh.name);
});
Amitesh.on("name", () => {
  console.log("Person's object got created " + Amitesh.name);
});

Harsh.emit('name')
Amitesh.emit('name')