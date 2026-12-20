import { useState, useEffect } from "react";

export type AsyncState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };

export function useAsync<T>(load: () => Promise<T>) {
  const [state, setState] = useState<AsyncState<T>>({ status: "loading" });
  const [reloadCount, setReloadCount] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  const reload = () => {
    setReloadCount(reloadCount + 1);
  };

  useEffect(() => {
    let cancelled = false;
    async function run() {
      setState((prev) =>
        prev.status === "success" ? prev : { status: "loading" },
      );
      setRefreshing(true);
      try {
        const data = await load();
        if (!cancelled) {
          setState({ status: "success", data: data });
        }
      } catch (error) {
        if (!cancelled) {
          setState({
            status: "error",
            error: "Couldn't load, please try again.",
          });
        }
      } finally {
        if (!cancelled) {
          setRefreshing(false);
        }
      }
    }
    run();
    return () => {
      cancelled = true;
    };
  }, [reloadCount]);

  return { state, reload, refreshing };
}
