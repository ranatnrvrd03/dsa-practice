const groupAnagrams = function(strs) {
    const stringCount = {};
    for (const str of strs) {
        const sortedStr = str.split('').sort().join('');
        if (!stringCount[sortedStr]) {
            stringCount[sortedStr] = [];
        }
        stringCount[sortedStr].push(str);
    }
    return Object.values(stringCount);  
};

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
console.log(groupAnagrams([""]));
console.log(groupAnagrams(["a"]));