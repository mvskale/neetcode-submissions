class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const product: number[]=[];
        let totalProduct=1;
        let countZero=0;
        for(let i=0;i<nums.length;i++){
            if(nums[i]!==0){
                totalProduct=totalProduct*nums[i];
            } else{
                countZero++;
            }
        }
        if(countZero>1){
            return Array(nums.length).fill(0);
        }
        for(let i=0;i<nums.length;i++){
           if(countZero>=1){
             if(nums[i]==0){
                product.push(totalProduct);
            }else{
                product.push(0);
            }
           }else{
             product.push(Math.floor(totalProduct/nums[i]));
           }
        }
        return product
    }
}
