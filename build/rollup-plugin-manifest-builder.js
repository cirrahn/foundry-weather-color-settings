import fs from "node:fs";

export class RollupManifestBuilder {
	static getPlugin () {
		return {
			name: "buildManifest",
			buildStart () {
				this.addWatchFile("package.json");
				this.addWatchFile("build/manifest-template.json");
			},
			generateBundle () {
				const {name, version} = JSON.parse(fs.readFileSync("package.json", "utf-8"));
				const {repository, ...metadata} = JSON.parse(fs.readFileSync("build/manifest-template.json", "utf-8"));
				const manifest = {
					id: name,
					...metadata,
					version,
					manifest: `${repository}/releases/latest/download/module.json`,
					download: `${repository}/releases/download/v${version}/${name}.zip`,
					changelog: `${repository.replace("github.com", "raw.githubusercontent.com")}/main/CHANGELOG.md`,
				};
				this.emitFile({type: "asset", fileName: "module.json", source: JSON.stringify(manifest, null, "\t")});
			},
		};
	}
}
