class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const len= nums.length;
        const product: number[]=new Array(len);
        let prev=1;
        for(let i=0;i<len;i++){
            // store prefix values first
            product[i]= prev;
            prev*=nums[i];
        }
        let nextMul=1;
        for(let i=len-1;i>=0;i--){
            product[i]*=nextMul;
            nextMul*=nums[i];
        }
        return product
    }
}
