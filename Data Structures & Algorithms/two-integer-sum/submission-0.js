class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        for(let i=0;i<nums.length;i++){
            const element= target-nums[i];
            for(let j=i+1;j<nums.length;j++){
                if(nums[j]===element){
                    return [i,j];
                }
            }
        }
    }
}
