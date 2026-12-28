import { useEffect, useState } from "react";

/* Loads a list from the server, as a website with a real back end would. `null` while it is on its way. */
export default function useData(name) {
  const [data, setData] = useState(null);
  useEffect(() => {
    let live = true;
    fetch(`${import.meta.env.BASE_URL}data/${name}.json`)
      .then((r) => r.json())
      .then((d) => live && setData(d))
      .catch(() => live && setData([]));
    return () => {
      live = false;
    };
  }, [name]);
  return data;
}
