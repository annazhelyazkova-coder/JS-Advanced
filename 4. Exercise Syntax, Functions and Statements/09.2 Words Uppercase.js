function wordsUppercase(str) {
    return str.split(/[^A-Za-z0-9]+/gm)
        .filter(x=> !!x)
        .join(", ")
        .toUpperCase();
}

console.log(wordsUppercase ("Hi, how are you?"));
console.log(wordsUppercase ("hello"));