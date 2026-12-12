class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const map=[];
        for(const num of nums){
            if(map.includes(num)){
               return true;
            } else {
                map.push(num);
            }
        }
        return false;
    }
}
