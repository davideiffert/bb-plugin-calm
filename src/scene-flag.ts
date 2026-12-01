/**
 * Counts the open Calm strips on the page. The page flag that hides bb's
 * "Working..." row stays on while any strip is open, so one strip closing
 * (or unmounting) never clears it for another.
 */
export class SceneFlag {
  private readonly open = new Set<object>();

  /** Record one strip (identified by its token) as open or closed. Returns whether the flag should be on. */
  set(token: object, on: boolean): boolean {
    if (on) this.open.add(token);
    else this.open.delete(token);
    return this.open.size > 0;
  }
}
