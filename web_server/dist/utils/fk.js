"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toNullIfEmpty = void 0;
// utils/fk.ts
const toNullIfEmpty = (v) => {
    if (v === undefined || v === null)
        return null;
    if (v === '' || v === 0 || v === '0')
        return null;
    return v;
};
exports.toNullIfEmpty = toNullIfEmpty;
//# sourceMappingURL=fk.js.map