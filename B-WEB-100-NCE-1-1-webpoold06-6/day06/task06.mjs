export function arrayFiltering(array, test){
    let result = [];
    for (let element of array){
        if (test(element)){
            result.push(element);
        }
    }
    return result;
}