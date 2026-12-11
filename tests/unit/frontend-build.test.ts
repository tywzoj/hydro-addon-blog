import { readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { runInNewContext } from "node:vm";

import type * as Esbuild from "esbuild";
import { describe, expect, it, vi } from "vitest";

const load = createRequire(resolve("package.json"));
const { build } = createRequire(load.resolve("@hydrooj/ui-default/package.json"))("esbuild") as typeof Esbuild;

describe("Hydro browser bundle", () => {
    it.each([false, true])("builds and registers pages without BigInt (minify: %s)", async (minify) => {
        const pages = readdirSync(resolve("frontend")).filter((name) => /\.page\.[jt]sx?$/.test(name));
        expect(pages.length).toBeGreaterThan(0);
        const result = await build({
            stdin: {
                contents: pages.map((name) => `import "./frontend/${name}";`).join("\n"),
                resolveDir: resolve("."),
                loader: "ts",
            },
            bundle: true,
            format: "iife",
            target: ["chrome65"],
            minify,
            write: false,
            logLevel: "silent",
            plugins: [
                {
                    name: "hydro-ui-exports",
                    setup(builder) {
                        builder.onResolve({ filter: /^@hydrooj\/ui-default/ }, () => ({
                            path: "api",
                            namespace: "ui-default",
                        }));
                        builder.onLoad({ filter: /.*/, namespace: "ui-default" }, () => ({
                            contents: "module.exports = window.HydroExports;",
                        }));
                    },
                },
            ],
        });
        expect(result.warnings).toEqual([]);
        class NamedPage {
            constructor(public name: string | string[]) {}
        }
        const addPage = vi.fn<(page: NamedPage) => void>();
        runInNewContext(result.outputFiles[0].text, {
            BigInt: undefined,
            window: { HydroExports: { addPage, NamedPage } },
        });
        const registered = addPage.mock.calls.flatMap(([page]) => page.name);
        expect(registered).toEqual(
            expect.arrayContaining(["user_detail", "blog_detail", "blog_edit", "blog_settings"]),
        );
    });
});
