// utils/fk.ts
export const toNullIfEmpty = (v: any) => {
  if (v === undefined || v === null) return null;
  if (v === '' || v === 0 || v === '0') return null;
  return v;
};
