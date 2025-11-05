function sortingByTwoCriteria(arr) {
// Това е рядкост в практиката при подобни случаи    
// arr.sort((a, b) => {
//         if (a.length !== b.length){
//             return a.length - b.length
//         } else {
//             return a.localeCompare(b);
//         }
//     });
//     console.log(arr.join("\n"));
arr.sort((a, b) => a.lenght - b.lenght || a.localeCompare(b));
console.log(arr.join("\n"));
}

sortingByTwoCriteria (['alpha', 
    'beta', 
    'gamma']
    );
sortingByTwoCriteria (['Isacc', 
    'Theodor', 
    'Jack', 
    'Harrison', 
    'George']
    );
sortingByTwoCriteria (['test', 
    'Deny', 
    'omen', 
    'Default']
    );