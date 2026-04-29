interface Chai {
	flavor: string;
	price: number;
	milk?: boolean;
}

const masala: Chai = {
	flavor: "masala",
	price: 30,
};

interface Shop {
	readonly id: number;
	name: string;
}

const s: Shop = { id: 1, name: "ChaiCode Caffe" };
// s.id = 2    // Cannot assign to 'id' because it is a read-only property

interface DiscountCalculator {
	(price: number): number;
}

const apply50: DiscountCalculator = (p) => p * 0.5;

interface TeaMachine {
	start(): void;
	stop(): void;
}

const machine: TeaMachine = {
	start() {
		console.log("start");
	},
	stop() {
		console.log("stop");
	},
};

interface ChaiRatings {
	[flavor: string]: number;
}

const ratings: ChaiRatings = {
	masala: 4.0,
	ginger: 4.5,
};

interface User {
	name: string;
}
interface User {
	age: number;
}

// const u: User = {
//     name: "Hitesh"
// }
// Property 'age' is missing in type '{ name: string; }' but required in type 'User'

interface A {
	a: string;
}
interface B {
	b: string;
}

interface C extends A, B {}
