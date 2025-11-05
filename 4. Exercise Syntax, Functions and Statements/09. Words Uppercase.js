function wordsUppercase(str) {
    let res = str.split(/[^A-Za-z0-9]+/gm);
    let buffer = "";
    for (let i = 0; i < res.length; i++) {
        let word = res[i];
        if (res[i + 1]) {
            buffer += word + ", "
        } else {
            buffer += word
        }
    }
    console.log(buffer.toLocaleUpperCase());
}

wordsUppercase ("Hi, how are you?");
wordsUppercase ("hello");