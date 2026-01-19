function shallowCopy(obj){
    if(typeof obj === null || typeof obj !== "object")
        return obj;
    if(Array.isArray(obj)){
        const copy = [];
        for(let i=0; i<obj.length; i++){
            copy[i]=obj[i]
        }
        return copy;
    }
    else {
        const copy = {};
        for(let key in obj){
            if(obj.hasOwnProperty(key)){
                copy[key] = obj[key];
            }
        }
        return copy;
    }
}