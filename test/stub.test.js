import fs from "node:fs";
const packageJson = JSON.parse(fs.readFileSync("package.json", "utf-8"));

test(
	"That the framework is functioning",
	() => {
		expect(packageJson.private).toBe(true);
	},
);
