function isAnagram (a:string, b:string): boolean{
    if(a.length !== b.length){
        return false;
    }
    
    const counter: Record<string, number>={}

    for (let i = 0; i < a.length ; i++){
        let eachLetter: any = a[i]
        // console.log(eachLetter)

        // if a letter exists, increment otherwise, set to 1
        counter[eachLetter] ? counter[eachLetter] += 1: counter[eachLetter] = 1;
        // console.log(db[eachLetter])
        }

    for (let i =0; i <b.length; i++){
        let eachLetter: any = b[i]

        // canot find letter or letter is zero, not an anagram
        if(!counter[eachLetter]){
            return false
        }else{
            counter[eachLetter] -= 1
        }
    }

    return true;
}
console.log(isAnagram(" "," ")) //true
console.log(isAnagram("rat","cat")) //false
console.log(isAnagram("anagram","gramana")) //true
console.log(isAnagram("raw","war")) //true
console.log(isAnagram("speaker","speake")) //false
console.log(isAnagram("master","marste")) //true
console.log(isAnagram("madagascar","scragamada")) //true