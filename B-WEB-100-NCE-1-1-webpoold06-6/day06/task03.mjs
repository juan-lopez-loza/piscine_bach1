export function countGs(str){
    let count = 0;
    for (let g of str){
        if ("g" == g){
            count++;
        } else if ("G" == g){
            count++;
        }

    }
    return count;
}