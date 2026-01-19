class RateLimiter {
    constructor(){
        this.requests = {};
    }
    
 isAllow(clientId){
        const timeInSeconds = Math.floor(Date.now()/1000);
        const requestime = timeInSeconds - 1;
        const allRequests = this.requests[clientId] || [];
        
        const updatedRequests = allRequests.filter(timeStamp => timeStamp > requestime);
        
        if(updatedRequests.length > 100)
            return false;
            
        updatedRequests.push(timeInSeconds);
        this.requests[clientId] = updatedRequests;
        return true;
    }
}


const r1 = new RateLimiter();
console.log(r1.isAllow("2de"));