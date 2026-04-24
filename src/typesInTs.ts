// Type Inference

let drink = "chai";
// let drink: string

let cups = Math.random() > 0.5 ? 10 : "5";
// let cups: string | number

let channelName = "Chaiaurcode";
// channelName = 12221
// Type 'number' is not assignable to type 'string'.

// Type Annotations

let chaiFlavour: string = "masala chai";
chaiFlavour = "Ginger tea";
