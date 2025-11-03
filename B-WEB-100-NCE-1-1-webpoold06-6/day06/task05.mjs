export function range(start, end, step) {
    let array = [];
    if (!step){
        step = 1
    } if (start < end){
        for (let i = start; i <= end; i+=step){
            array.push(i);
        }
    }else{
        for (let i = start; i >= end; i+=step){
            array.push(i);
        }
    }
    return array;
}