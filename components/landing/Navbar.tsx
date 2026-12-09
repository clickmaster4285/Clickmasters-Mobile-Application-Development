import { buildNav } from "@/components/landing/nav-data";
import { NavbarClient } from "./NavbarClient";

/**
 * Builds the mega menu on the server (labels, paths and one-line blurbs
 * only) so the page content modules are not bundled into browser JS.
 */
export function Navbar() {
  return <NavbarClient groups={buildNav()} />;
}
