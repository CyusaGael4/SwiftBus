// Lean Mongoose queries return `_id` without the `id` virtual, but the frontend
// keys rows and sends update/delete requests by `id`. This converts lean
// documents (including populated children) into the shape the client expects.
function isPlainObject(value) {
  if (!value || typeof value !== 'object') return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function serializeDoc(value) {
  if (Array.isArray(value)) return value.map(serializeDoc);
  if (!isPlainObject(value)) return value;

  const { _id, ...rest } = value;
  const result = _id === undefined ? { ...rest } : { ...rest, id: String(_id) };

  for (const [key, child] of Object.entries(result)) {
    if (Array.isArray(child)) {
      result[key] = child.map(serializeDoc);
    } else if (isPlainObject(child)) {
      result[key] = serializeDoc(child);
    }
  }

  return result;
}

module.exports = { serializeDoc };
