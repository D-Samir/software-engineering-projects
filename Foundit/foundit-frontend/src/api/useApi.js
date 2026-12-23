import { useCallback, useEffect, useState } from "react";

// Small helper: runs an api call and gives back { data, loading, error, reload }
export function useApi(call, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  const load = useCallback(() => {
    setState((s) => ({ ...s, loading: true }));
    call()
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((error) => setState({ data: null, loading: false, error }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(load, [load]);
  return { ...state, reload: load };
}
