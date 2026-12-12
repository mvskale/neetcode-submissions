class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const freq={}; // {10:1,20:2,30:3}
        for(let i=0;i<nums.length;i++){
            freq[nums[i]]= (freq[nums[i]] || 0) +1;
        }
        const minHeap = new MinPriorityQueue(x=>x[1]);
        for(const [ele, cnt] of Object.entries(freq)){
            minHeap.enqueue([ele, cnt]);
            if(minHeap.size()>k){
                minHeap.dequeue();
            }
        }
        const res=[];
        for(let i=0;i<k;i++){
            const [ele, cnt]= minHeap.dequeue();
            res.push(ele);
        }
        return res;
    }
}
