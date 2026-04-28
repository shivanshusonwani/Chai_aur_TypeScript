const chaiFlavours: string[] = ["Masala", "Adrak"];
const chaiPrice: number[] = [10, 20];

const rating: Array<number> = [4.5, 5.0];

type Chai = {
	name: string;
	price: number;
};

const menu: Chai[] = [
	{ name: "Masala", price: 15 },
	{ name: "Adark", price: 25 },
];

const citites: readonly string[] = ["Delhi", "Jaipur"];

// citites.push("Pune");
// Property 'push' does not exist on type 'readonly string[]'

const table: number[][] = [
	[1, 2, 3],
	[4, 5, 6],
];

let chaiTuple: [string, number];
chaiTuple = ["Masala", 20];
// chaiTuple = [20, "Masala"]  // warning

let userInfo: [string, number, boolean?];
userInfo = ["hitesh", 100];
userInfo = ["hitesh", 100, true];

const location: readonly [number, number] = [28.66, 32.22];

const chaiItems: [name: string, price: number] = ["Masala", 25];

enum CupSize {
	SMALL,
	MEDIUM,
	LARGE,
}

const size = CupSize.LARGE;

enum Status {
	PENDING = 100,
	SERVED, // 101
	CANCELLED, // 102
}

enum ChaiType {
	MASALA = "masala",
	GINGER = "ginger",
}

function makeChai(type: ChaiType) {
	console.log(`Making: ${type}`);
}

makeChai(ChaiType.GINGER);
// makeChai("masala")
// Argument of type '"masala"' is not assignable to parameter of type 'ChaiType'

enum RandomEnum {
	ID = 1,
	NAME = "chai",
}

const enum Sugars {
	LOW = 1,
	MEDIUM = 2,
	HIGH = 3,
}

const s = Sugars.HIGH;

let t: [string, number] = ["chai", 10];
t.push("extra");
