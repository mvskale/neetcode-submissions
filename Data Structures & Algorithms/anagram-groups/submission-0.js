class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const result={};
        for(const st of strs){
            const key=st.split('').sort().join('');
            if(!result[key]){
                result[key] = [];
            }
            result[key].push(st)
        }
        return Object.values(result);
    }
}
