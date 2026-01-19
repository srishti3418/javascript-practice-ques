//Promise.all : Runs multiple promises in parallel and waits until all of them are fulfilled (or one fails).
if (!Promise.allPolyfill) {
  Promise.allPolyfill = function (promises) {
    return new Promise((resolve, reject) => {
      if (!Array.isArray(promises)) {
        return reject(new TypeError("Argument must be an array"));
      }

      let results = [];
      let completed = 0;

      if (promises.length === 0) {
        return resolve([]);
      }

      promises.forEach((p, index) => {
        Promise.resolve(p) // handle non-promise values too
          .then(value => {
            results[index] = value;
            completed++;

            if (completed === promises.length) {
              resolve(results);
            }
          })
          .catch(reject); // reject immediately if any fails
      });
    });
  };
}


//Promise.allSettled : Waits for all promises to finish, no matter if they succeed or fail. It gives the status and value/reason of each.
if (!Promise.allSettledPolyfill) {
  Promise.allSettledPolyfill = function (promises) {
    return new Promise((resolve) => {
      if (!Array.isArray(promises)) {
        throw new TypeError("Argument must be an array");
      }

      let results = [];
      let completed = 0;

      if (promises.length === 0) {
        return resolve([]);
      }

      promises.forEach((p, index) => {
        Promise.resolve(p)
          .then(value => {
            results[index] = { status: "fulfilled", value };
          })
          .catch(reason => {
            results[index] = { status: "rejected", reason };
          })
          .finally(() => {
            completed++;
            if (completed === promises.length) {
              resolve(results);
            }
          });
      });
    });
  };
}


//Promise.race : Returns the result of the first promise that settles (fulfills or rejects).
if (!Promise.racePolyfill) {
  Promise.racePolyfill = function (promises) {
    return new Promise((resolve, reject) => {
      if (!Array.isArray(promises)) {
        throw new TypeError("Argument must be an array");
      }

      promises.forEach(p => {
        Promise.resolve(p).then(resolve, reject);
      });
    });
  };
}


//Promise.any : Returns the first fulfilled promise, ignoring rejections. If all promises reject → returns an AggregateError.
if (!Promise.anyPolyfill) {
  Promise.anyPolyfill = function (promises) {
    return new Promise((resolve, reject) => {
      if (!Array.isArray(promises)) {
        throw new TypeError("Argument must be an array");
      }

      let errors = [];
      let rejectedCount = 0;

      if (promises.length === 0) {
        return reject(new AggregateError([], "All promises were rejected"));
      }

      promises.forEach((p, idx) => {
        Promise.resolve(p)
          .then(val => {
            resolve(val); // first success wins
          })
          .catch(err => {
            errors[idx] = err;
            rejectedCount++;
            if (rejectedCount === promises.length) {
              reject(new AggregateError(errors, "All promises were rejected"));
            }
          });
      });
    });
  };
}
