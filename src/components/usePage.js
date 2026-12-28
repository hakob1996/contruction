import { useEffect } from "react";
import { COMPANY } from "../data/company.js";

/* The browser tab's title for the page being shown. */
export default function usePage(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${COMPANY.name}` : COMPANY.name;
  }, [title]);
}
