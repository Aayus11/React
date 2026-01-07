//1.create object with name and object using this
const user = {
    name: "Aayush bhandari",
greet(){
    console.log("Hello, " + this.name);
}
};
user.greet(); // Output: Hello,Aayush bhandari

//2.call method from another variable and see undefined
const obj = {
  name: "Alish",
  sayName() {
    console.log(this.name);
  }
};
//const fn = obj.sayName;
//fn(); //  undefined

//3.fix with bind
const fn= obj.sayName.bind(obj);
fn(); //  Alish

//4.create two object and use same method with bind()
const person = {
  sayName() {
    console.log(this.name);
  }
};

const p1 = { name: "Alish" };
const p2 = { name: "Balbir" };

const p1Say = person.sayName.bind(p1);
const p2Say = person.sayName.bind(p2);

p1Say(); // Alish
p2Say(); // Balbir

//5.use this inside a click handler
const person1 = {
  name: "Alice",
  handleClick() {
    alert(this.name);
  }
};
button.addEventListener("click", person1.handleClick.bind(person1));

