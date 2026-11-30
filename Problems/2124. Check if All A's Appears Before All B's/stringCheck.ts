function stringCheck(name: string): boolean {
    for (let i = 0; i < name.length - 1; i++) {
        if (name[i] > name[i+1]) {
            return false;
        }
    }
    return true;
}

console.log(stringCheck("a"));
