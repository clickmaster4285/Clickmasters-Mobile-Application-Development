import { getChildren, getHubs } from "@/content/guides";
import { NavbarClient, type NavHub } from "./NavbarClient";

/**
 * Builds the services menu on the server and hands the interactive navbar
 * just titles, paths and counts, instead of shipping every guide's text.
 */
export function Navbar() {
  const hubs: NavHub[] = getHubs().map((hub) => ({
    path: hub.path,
    h1: hub.h1,
    guideCount: getChildren(hub.path).length,
  }));
  return <NavbarClient hubs={hubs} />;
}
