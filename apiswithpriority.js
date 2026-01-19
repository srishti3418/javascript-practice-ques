//find the success result with highest priority
//index of each api decides the priority, like the first element will have the higher priority than the 2nd one

const apiUrls = [
    "https://api.example.com/api1",
    "https://api.example.com/api2",
    "https://api.example.com/api3"
    ];
    
function fetchAllApis(apis){
    const promises = apis.map(api => fetch(api));
    
    return Promise.allSettled(promises)
                  .then(response => {
                      for(const result of response){
                          if(result.status === "fulfilled")
                            return result.value;
                      }
                      throw new Error("All promises failed")
                  })
}

fetchAllApis(apiUrls)
    .then(response => console.log("Success", response))
    .catch(error => console.log("Error", error))