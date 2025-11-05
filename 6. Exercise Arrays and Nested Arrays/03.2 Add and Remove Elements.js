function addRemoveElements(command) {
    let n = 1;
    let result = [];

    command.forEach(command => {
        command === "add" ? result.push(n) : result.pop();
        n++;
    });
    result.length ? console.log(result.join("\n")) : console.log("Empty");

}
addRemoveElements (['add', 
    'add', 
    'add', 
    'add']
    );
addRemoveElements (['add', 
    'add', 
    'remove', 
    'add', 
    'add']
    );
addRemoveElements (['remove', 
    'remove', 
    'remove']
    );