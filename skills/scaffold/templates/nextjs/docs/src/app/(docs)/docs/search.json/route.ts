import { searchSections } from "@/docs/CmdK/searchIndex/searchSections";

/** Every docs section, for the docs' search: fetched the first time a reader opens it, so no page carries it up front. */
export function GET() {
  return Response.json(searchSections());
}
