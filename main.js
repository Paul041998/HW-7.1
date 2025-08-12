function sum(initialNumber){
    let number = initialNumber;
    return function(nextNumber){
        number += nextNumber;
        return number;
    }
}
let newNumber = sum(14);
console.log(newNumber(7));
console.log(newNumber(2));
console.log(newNumber(5));
console.log(newNumber(4));