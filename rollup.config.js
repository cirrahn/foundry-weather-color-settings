import fs from "node:fs";
import path from "node:path";
import copy from "rollup-plugin-copy";
import watch from "rollup-plugin-watch";
import {getBuildPath} from "./foundry-path.js";
import {RollupManifestBuilder} from "./build/rollup-plugin-manifest-builder.js";

const packageJson = JSON.parse(fs.readFileSync("package.json", "utf-8"));
const systemPath = getBuildPath(packageJson.name);
const assetDirs = ["css", "lang", "templates"]
	.filter(dir => fs.statSync(path.join("module", dir), {throwIfNoEntry: false})?.isDirectory());

console.log(`Bundling to ${systemPath}`);

export default {
	input: "module/js/Main.js",
	output: {
		file: path.join(systemPath, "module.js"),
		format: "es",
	},
	plugins: [
		RollupManifestBuilder.getPlugin(),
		copy({
			targets: assetDirs.map(dir => ({
				src: `module/${dir}/*`,
				dest: path.join(systemPath, dir),
			})),
		}),
		...(process.env.NODE_ENV === "production"
			? []
			: assetDirs.map(dir => watch({dir: `module/${dir}`}))),
	],
};
