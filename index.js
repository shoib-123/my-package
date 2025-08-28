function addOne(num) {
  if (typeof num !== "number") {
    throw new Error("Input must be a number");
  }
  return num + 1;
}

module.exports = { addOne };
