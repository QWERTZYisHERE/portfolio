//#region src/core/utils/thenable.ts
function isThenable(value) {
	return !!value && (typeof value === "object" || typeof value === "function") && "then" in value && typeof value.then === "function";
}
function isNativePromise(value) {
	return value instanceof Promise && Object.getPrototypeOf(value) === Promise.prototype && !Object.hasOwn(value, "then");
}
function isForeignThenable(value) {
	return isThenable(value) && !isNativePromise(value);
}
function isThenMethod(key, value) {
	return key === "then" && typeof value === "function";
}
//#endregion
//#region src/core/id-range.ts
/**
* Ids that a reader accepts beyond the ids declared so far. A serializer hands
* out ids in order, but a node can arrive after nodes with later ids, such as
* a value that a promise or a stream sends later.
*/
const ID_RANGE_FLOOR = 2 ** 20;
/**
* Tells whether an id from the input is close enough to the count of ids
* already declared. The readers key their tables by id, and the engine hashes
* small integers without a seed, so input that picks ids freely can put them
* all in one bucket. Keeping ids below a bound that grows with the table keeps
* the number of ids that can share a bucket small.
*/
function isIdInRange(id, declared) {
	return id < ID_RANGE_FLOOR + 4 * declared;
}
//#endregion
Object.defineProperty(exports, "isForeignThenable", {
	enumerable: true,
	get: function() {
		return isForeignThenable;
	}
});
Object.defineProperty(exports, "isIdInRange", {
	enumerable: true,
	get: function() {
		return isIdInRange;
	}
});
Object.defineProperty(exports, "isThenMethod", {
	enumerable: true,
	get: function() {
		return isThenMethod;
	}
});
Object.defineProperty(exports, "isThenable", {
	enumerable: true,
	get: function() {
		return isThenable;
	}
});
