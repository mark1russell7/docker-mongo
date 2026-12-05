// The compose generator and docker-compose.yml name the same mongo image. Renovate updates the image of
// docker-compose.yml, so the generator line needs a custom manager of renovate.json. Without it, a Renovate PR
// changes only the YAML, and the test "is the shipped docker-compose.yml for the defaults" fails.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

interface CustomManager {
  readonly managerFilePatterns: readonly string[];
  readonly matchStrings: readonly string[];
  readonly depNameTemplate?: string;
  readonly datasourceTemplate?: string;
}

const read = (path: string): string => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const managers = (JSON.parse(read("renovate.json")) as { customManagers?: readonly CustomManager[] }).customManagers ?? [];
/** This function changes a Renovate pattern "/source/" into a regular expression. */
const pattern = (text: string): RegExp => new RegExp(text.slice(1, -1));

describe("renovate.json", () => {
  it("has a manager that reads the image tag of the generator, with the tag of docker-compose.yml", () => {
    const shipped = /^\s*image: mongo:(\S+)$/m.exec(read("docker-compose.yml"))?.[1];
    expect(shipped).toBeDefined();
    const found = managers
      .filter((m) => m.managerFilePatterns.some((p) => pattern(p).test("src/settings.ts")))
      .flatMap((m) => m.matchStrings.map((s) => ({ m, value: new RegExp(s).exec(read("src/settings.ts"))?.groups?.["currentValue"] })))
      .filter((x) => x.value !== undefined);
    expect(found).toHaveLength(1);
    expect(found[0]?.value).toBe(shipped);
    expect(found[0]?.m.depNameTemplate).toBe("mongo");
    expect(found[0]?.m.datasourceTemplate).toBe("docker");
  });
});
