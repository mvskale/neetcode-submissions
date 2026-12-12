class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const result={};
        for(const st of strs){
            const count= new Array(26).fill(0);
            for(let c of st){
                count[c.charCodeAt(0)-'a'.charCodeAt(0)]+=1;
            }
            const key = count.join(',');
            if(!result[key]){
                result[key]=[];
            }
            result[key].push(st);
        }
        return Object.values(result);
    }
}
