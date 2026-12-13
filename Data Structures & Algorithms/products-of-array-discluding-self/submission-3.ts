class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const len= nums.length;
        const product: number[]=new Array(len);
        let prev= new Array(len);
        let next= new Array(len);
        prev[0]=1
        next[len-1]=1;
        for(let i=1;i<len;i++){
            prev[i]=prev[i-1]* nums[i-1];
        }
        for(let i=len-2; i>=0;i--){
            next[i]= next[i+1]*nums[i+1];
        }
        for(let i=0;i<len;i++){
            product[i]= prev[i]*next[i];
        }
        return product
    }
}
