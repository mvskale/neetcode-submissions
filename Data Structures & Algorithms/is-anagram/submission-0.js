class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        let charCntS={};
        if(s.length!=t.length){
            return false;
        }
        for(const ch of s){
           charCntS[ch]=(charCntS[ch]||0)+1;
        }
        for(const ch of t){
            if(charCntS[ch]){
                charCntS[ch]= charCntS[ch]-1;
            }
        }
        for(const val of Object.values(charCntS)){
            if(val!==0){
                return false;
            }
        }
        return true;
    }
}
