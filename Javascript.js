console.log("hello js");
var sums = 10 + 11;
console.log("sum " + sums);

var myname = "Vijay";
console.log(myname);
console.log(typeof (myname));

var num = 11;
console.log(num);
console.log(typeof (num));

var valid = true;
console.log(valid);
console.log(typeof (valid));

valid = null;
console.log(valid);
console.log(typeof (valid));

var vehicle = {
    id: "1234",
    type: "bike"
}

console.log(vehicle);
console.log(typeof (vehicle));

// copy by value is applicable on primitive types e.g. string, boolean etc

var x = "x";
var y = x;

x = "newX";
console.log(x + " " + y);

// pass by reference in objects

var vehicleCopy = vehicle;
vehicle.type = "Rocket";

console.log(vehicle);
console.log(vehicleCopy);

// array
var names = ["n1", "n2", null, true];
console.log(names);

console.log(greet('Vijay')); // Hoisting in js

function greet(names) {
    return "Hello " + names;
}

console.log(greet);

// first class citizens, fx treated as variables
let f1 = function (a, b) {
    return a + b;
}

console.log("sum " + f1(1, 5));

function hybrid(functionArg, a, b) {
    return functionArg(a, b);
}

console.log("Hybrid " + hybrid(f1, 5, 5));

const diff = (a, b) => {
    const result = a - b;
    return result;
};

console.log("Diff " + diff(1, 1));

// callback

function callback(data, error) {
    if (error != null) {
        console.error("error calling api");
    } else {
        console.log("Data " + data);
    }
}

function fetchData(callback) {
    setTimeout(() => {
        let data = "data from api";
        callback(data, null);
    }, 2000);
}

fetchData(callback);

// promises

function getData(url) {
    return new Promise((resolve, reject) => {
        fetch(url)
            .then(data => {
                console.log("fetched data");
                return resolve(data.json());
            }).catch(exception => {
                console.log("error fetched data");
                return reject(exception);
            })
    });

}

/*getData("https://timeapi.io/api/time/current/zone?timeZone=Europe%2FAmsterdam")
    .then(result => {
        console.log(result);
    }).catch(error => {
        console.log(error);
    });
    */

// alternative : using async

console.log("using async");


async function fetchData(url) {
    try {
        let data =  await getData(url);
        console.log(data);
    } catch (error) {
        console.log(error);
    }
}

fetchData("https://timeapi.io/api/time/current/zone?timeZone=Europe%2FAmsterdam");


// post example

fetch('https://jsonplaceholder.typicode.com/todos/1', {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer YOUR_TOKEN_HERE'
    }
})
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error('Error:', error));

const list = [1,2,3,4,5];
const doubled = list.filter((key)=>key%2==0).map((key)=> {
    return 2*key;
});

console.log("doubled " + doubled);

console.log("For loop");
const fruits = ["apple", "banana", "cherry"];
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// oops
console.log("User class");
class user {
    constructor(name, address ) {
        this.name = name;
        this.address = address;
    }    

    display () {
        console.log(this);
    }
}

let user1 = new user("Krishna", "address");
let user2 = new user("Radha", "address2");

user1.display();
user2.display();

console.log("Shape class");

class Shape {
    constructor(color) {
        this.color = color;
    }

    display() {
        console.log(this);
    }
}

class Circle extends Shape {
    constructor(color, radius) {
        super(color);
        this.radius=radius;
    }

    area (radius) {
        return Math.PI * radius * radius;
    }

    display() {
        return this.area (this.radius);
    }
}

let cr = new Circle("Color", 5);
console.log("Circle area " + cr.display());









