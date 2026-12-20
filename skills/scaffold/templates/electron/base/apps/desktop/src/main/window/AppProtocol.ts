import { isAbsolute, join, relative } from "node:path";
import { pathToFileURL } from "node:url";
import { net, protocol } from "electron";

/** The policy every page of the built renderer is served under: its own scripts, styles and images only. */
const contentSecurityPolicy = "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'";

/**
 * Serves the built renderer at `app://renderer/`, a secure origin of the
 * app's own, rather than from `file://`, which would give the page reach over
 * every file on disk. Every response carries the content security policy.
 */
export class AppProtocol {
  /** The page a window opens on. */
  static readonly url = "app://renderer/index.html";

  /** Registers `app:` as a standard, secure scheme. Electron allows this only before the app is ready. */
  static register(): void {
    protocol.registerSchemesAsPrivileged([{ scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true } }]);
  }

  /**
   * Answers `app://` requests from the files under `root`.
   * @param root The built renderer's folder.
   */
  static serve(root: string): void {
    protocol.handle("app", async (request) => {
      const file = AppProtocol.fileFor(root, new URL(request.url).pathname);
      if (file === undefined) return new Response(null, { status: 404 });
      const response = await net.fetch(pathToFileURL(file).toString());
      const headers = new Headers(response.headers);
      headers.set("content-security-policy", contentSecurityPolicy);
      return new Response(response.body, { status: response.status, headers });
    });
  }

  /** The file under `root` a request's path names, or undefined when the path climbs out of it. */
  private static fileFor(root: string, pathname: string): string | undefined {
    const file = join(root, decodeURIComponent(pathname));
    const inside = relative(root, file);
    return inside.startsWith("..") || isAbsolute(inside) ? undefined : file;
  }
}
