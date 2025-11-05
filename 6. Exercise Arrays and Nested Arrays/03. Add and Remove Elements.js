function addRemoveElements(command){
    let n = 1;
    let result = [];

    for (let i = 0; i < command.length; i++) {
        if (command[i] === "add") {
            result.push(n);
        } else {
            result.pop();
        }
        n++;
    }
    if (result.length === 0) {
        console.log("Empty");
        return
    }
    console.log(result.join("\n"));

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