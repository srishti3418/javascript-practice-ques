const ObjectModify = (obj, key) => {
    const newObj = {...obj};
    delete newObj[key];
    console.log("newObj", newObj);
    const deletedKeyValue = {[key]:obj[key]};
    console.log("deletedKeyValue", deletedKeyValue);
    console.log("OriginalObject", obj);
}

const firstArg = {a:1, b: 2, c: 3, d:4};
const secondArg = "b";

ObjectModify(firstArg, secondArg);