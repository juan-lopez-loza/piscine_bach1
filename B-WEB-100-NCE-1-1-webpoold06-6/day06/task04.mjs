export function fizzBuzz(num){
    let result = "";

    for (let i = 1; i <= num; i++) {
        if (i % 3 == 0){
            result += "Fizz";
        } if(i % 5 == 0){
            result += "Buzz";
        } if (i % 3 !== 0 && i % 5 !== 0){
            result += i;
        } if (i < num){
            result += ", ";
        }
    }
    console.log(result);
}