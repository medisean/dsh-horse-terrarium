//#region lib/types/index.js
/**
* Host half for the horse companion. The visible surface is contributed by
* the browser client bundle; keeping the node half empty makes the feature
* safe to load in headless profiles as a no-op.
*/
const name = "dsh-horse-terrarium";
function apply() {}
//#endregion
export { apply, name };
