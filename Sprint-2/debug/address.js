//prediction: the code will fail, address is not an array, it's an object.

const address = {
  houseNumber: 42,
  street: "Imaginary Road",
  city: "Manchester",
  country: "England",
  postcode: "XYZ 123",
};
console.log(`My house number is ${address.houseNumber}`);
