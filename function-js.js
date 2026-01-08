function heightCals(inchi) {
  let heightOfFeet = parseInt(inchi / 12);
  let remainingInchi = inchi % 12;
  let heightOfPerson = heightOfFeet + " feet " + remainingInchi + " inc ";
  return heightOfPerson;
}

let heightPerson = 72;
let result = heightCals(heightPerson);
console.log(result);
