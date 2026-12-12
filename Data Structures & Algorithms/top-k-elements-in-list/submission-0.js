class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const freq={}; // {10:1,20:2,30:3}
        for(let i=0;i<nums.length;i++){
            freq[nums[i]]=(freq[nums[i]]|| 0)+1;
        }
        const arr = Object.entries(freq).map(([num, count])=>[count, parseInt(num)]);
        arr.sort((a,b)=>b[0]-a[0]);
        console.log(arr);
        return arr.slice(0,k).map((pair)=>pair[1]);
    }
}
