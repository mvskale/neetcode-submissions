class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        // length:string
        if(strs.length===0)return ""; 
        return strs.map(item=>`${item.length}:${item}`).join('');
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {

        const decodedString: string[]=[];
        let i=0;
        while(i<str.length){
            let j=i;
            while(str[j]!==':'){
                j=j+1;
            }
            const len= parseInt(str.substring(i, j));
            decodedString.push(str.substring(j+1,j+1+len));
            i=j+1+len;
        }
        return decodedString;
    }
}