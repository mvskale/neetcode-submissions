class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        // encoded pattern uppend lenghth of the string followed by comma then end 
        // length with # to identify that end of size is done. Then append the
        // original string
        if(strs.length===0)return ""; 
        let encodedStr: string="";
        let lenArr:string[] = [];
        for(const st of strs){
            const len= st.length;
            lenArr.push(String(len),",");
            encodedStr+=st;
        }
        return lenArr.join("")+"#"+encodedStr;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        if(str.length===0) return [];
        let decodedArray=[];
        let strSize: number[]=[];
        let i=0;
        while(str[i]!=='#'){
            let j=i;
            while(str[j]!==','){
                j++;
            }
            strSize.push(parseInt(str.substring(i,j),10));
            i=j+1;
        }
        i++;
        for(const size of strSize){
            decodedArray.push(str.substr(i,size));
            i+=size;
        }
        return decodedArray;
    }
}
