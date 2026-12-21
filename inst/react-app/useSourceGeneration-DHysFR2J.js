import { r as u } from "./embed-DysIplkV.js";
function c(o, r) {
  const t = u.useCallback((a) => o ? o.subscribeSources(a) : () => {
  }, [o]), n = u.useCallback(() => o && r !== null ? o.sourceGeneration(r) : 0, [o, r]);
  return u.useSyncExternalStore(t, n, n);
}
export {
  c as u
};
