const removeFromArray = function(array, ...itemsToRemove) {
        
    let remaining = array.filter(function(item) {
        return (!itemsToRemove.includes(item));
    })
    return remaining;
}


// Do not edit below this line
module.exports = removeFromArray;
