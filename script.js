const numbers = [1,2,3,4,5];

const result = numbers.push(6)

function samuraiPush(array, ...elements) {
    for (let i = 0; i < elements.length; i++) {
        array[array.length] = elements[i]
    }
    return array.length
}

console.log(samuraiPush(numbers, 7, 8, 9));
console.log(numbers)

// --------------

function samuraiPop(array) {
    const lstElement = array[array.length - 1];
    array.length = array.length - 1;
    return lastElement;
}

// ---------------

 function samuraiIncludes(array, element) {
    for (let i = 0; i < array.length; i++) {
        if (array[i] === element) {
            return true
        }
    }
    return false;
 }

 // ---------------
function samuraiToReversed(array) {
    const newArray = [];

    for (let i = array.length -1; i >= 0; i--) {
        newArray[array.length - 1 - i] = array[ i]
    }
    return newArray;
}
// -------------------------
function samuraiIndexOf(array, element, fromIndex = 0) {
    if (fromIndex >= array.length) {
        return -1;
    } else {
    for (let i = fromIndex; i < array.length; i++) {
        if (array[i] === element) {
            return i
        }
    }
    return -1;
}}

//-------------------------


