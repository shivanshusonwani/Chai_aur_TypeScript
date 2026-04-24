let subs: number | string = "1M";

let apiRequestStatus: "pending" | "success" | "error" = "pending";

// apiRequestStatus = 'done'
// Type '"done"' is not assignable to type '"pending" | "success" | "error"'

let airlineSeat: "aisle" | "window" | "middle" = "aisle";
airlineSeat = "aisle";

// -----------------------------------------------

const orders = ["12", "20", "28", "42"];

// let currentOrder; // let currentOrder: any
let currentOrder: string | undefined;

for (let order of orders) {
	if (order === "28") {
		currentOrder = order;
		break;
	}
	currentOrder = "11";
}

console.log(currentOrder); // let currentOrder: string | undefined
