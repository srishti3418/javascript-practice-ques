async function requestQueue(requests){
    const Q = [...requests];
    const results = [];
    
    while(Q.length > 0){
        const current = Q.shift();
        
        try{
            const result = await current;
            results.push(result)
        }catch(err){
            throw new Error(err);
        }
    }
    return results;
}