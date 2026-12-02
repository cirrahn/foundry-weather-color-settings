import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import globals from "globals";
import {globalIgnores} from "eslint/config";

export default [
	globalIgnores(["dist/", "lib-external/", "scratch/", ".idea/", ".vscode/"]),
	js.configs.recommended,
	{
		plugins: {"@stylistic": stylistic},
		languageOptions: {
			globals: {...globals.browser, ...globals.jquery, ...globals.node, ...globals.jest},
		},
		rules: {
			"accessor-pairs": "off",
			"@stylistic/arrow-spacing": [
				"error",
				{
					"before": true,
					"after": true,
				},
			],
			"@stylistic/block-spacing": [
				"error",
				"always",
			],
			"@stylistic/brace-style": [
				"error",
				"1tbs",
				{
					"allowSingleLine": true,
				},
			],
			"@stylistic/comma-dangle": [
				"error",
				{
					"arrays": "always-multiline",
					"objects": "always-multiline",
					"imports": "always-multiline",
					"exports": "always-multiline",
					"functions": "always-multiline",
				},
			],
			"@stylistic/comma-spacing": [
				"error",
				{
					"before": false,
					"after": true,
				},
			],
			"@stylistic/comma-style": [
				"error",
				"last",
			],
			"constructor-super": "error",
			"curly": [
				"error",
				"multi-line",
			],
			"@stylistic/dot-location": [
				"error",
				"property",
			],
			"eqeqeq": [
				"error",
				"always",
				{
					"null": "ignore",
				},
			],
			"@stylistic/function-call-spacing": [
				"error",
				"never",
			],
			"@stylistic/generator-star-spacing": [
				"error",
				{
					"before": false,
					"after": true,
				},
			],
			"handle-callback-err": [
				"error",
				"^(err|error)$",
			],
			"@stylistic/indent": [
				"error",
				"tab",
				{
					"SwitchCase": 1,
				},
			],
			"@stylistic/key-spacing": [
				"error",
				{
					"beforeColon": false,
					"afterColon": true,
				},
			],
			"@stylistic/keyword-spacing": [
				"error",
				{
					"before": true,
					"after": true,
				},
			],
			"new-cap": [
				"error",
				{
					"newIsCap": true,
					"capIsNew": false,
				},
			],
			"@stylistic/new-parens": "error",
			"no-array-constructor": "error",
			"no-caller": "error",
			"no-class-assign": "error",
			"no-compare-neg-zero": "error",
			"no-cond-assign": "error",
			"no-const-assign": "error",
			"no-constant-condition": [
				"error",
				{
					"checkLoops": false,
				},
			],
			"no-control-regex": "error",
			"no-debugger": "error",
			"no-delete-var": "error",
			"no-dupe-args": "error",
			"no-dupe-class-members": "error",
			"no-dupe-keys": "error",
			"no-duplicate-case": "error",
			"no-empty-character-class": "error",
			"no-empty-pattern": "error",
			"no-eval": "error",
			"no-ex-assign": "error",
			"no-extra-bind": "error",
			"no-extra-boolean-cast": "error",
			"@stylistic/no-extra-parens": [
				"error",
				"functions",
			],
			"no-fallthrough": "error",
			"@stylistic/no-floating-decimal": "error",
			"no-func-assign": "error",
			"no-global-assign": "error",
			"no-implied-eval": "error",
			"no-inner-declarations": [
				"error",
				"functions",
			],
			"no-invalid-regexp": "error",
			"no-irregular-whitespace": "error",
			"no-iterator": "error",
			"no-label-var": "error",
			"no-labels": [
				"error",
				{
					"allowLoop": true,
					"allowSwitch": false,
				},
			],
			"no-lone-blocks": "error",
			"@stylistic/no-mixed-operators": [
				"error",
				{
					"groups": [
						[
							"==",
							"!=",
							"===",
							"!==",
							">",
							">=",
							"<",
							"<=",
						],
						[
							"&&",
							"||",
						],
						[
							"in",
							"instanceof",
						],
					],
					"allowSamePrecedence": true,
				},
			],
			"@stylistic/no-mixed-spaces-and-tabs": "error",
			"@stylistic/no-multi-spaces": "error",
			"no-multi-str": "error",
			"@stylistic/no-multiple-empty-lines": [
				"error",
				{
					"max": 1,
					"maxEOF": 0,
				},
			],
			"no-negated-in-lhs": "error",
			"no-new": "error",
			"no-new-func": "error",
			"no-new-object": "error",
			"no-new-require": "error",
			"no-new-symbol": "error",
			"no-new-wrappers": "error",
			"no-obj-calls": "error",
			"no-octal": "error",
			"no-octal-escape": "error",
			"no-path-concat": "error",
			"no-proto": "error",
			"no-redeclare": "error",
			"no-regex-spaces": "error",
			"no-return-await": "error",
			"no-self-assign": "error",
			"no-self-compare": "error",
			"no-sequences": "error",
			"no-shadow-restricted-names": "error",
			"no-sparse-arrays": "error",
			"no-template-curly-in-string": "error",
			"no-this-before-super": "error",
			"no-throw-literal": "error",
			"@stylistic/no-trailing-spaces": "error",
			"no-undef": "off",
			"no-undef-init": "error",
			"no-unexpected-multiline": "error",
			"no-unmodified-loop-condition": "error",
			"no-unneeded-ternary": [
				"error",
				{
					"defaultAssignment": false,
				},
			],
			"no-unreachable": "error",
			"no-unsafe-finally": "error",
			"no-unsafe-negation": "error",
			"no-unused-expressions": [
				"error",
				{
					"allowShortCircuit": true,
					"allowTernary": true,
					"allowTaggedTemplates": true,
				},
			],
			"no-unused-vars": "off",
			"no-use-before-define": [
				"error",
				{
					"functions": false,
					"classes": false,
					"variables": false,
				},
			],
			"no-useless-call": "error",
			"no-useless-computed-key": "error",
			"no-useless-constructor": "error",
			"no-useless-escape": "error",
			"no-useless-rename": "error",
			"no-useless-return": "error",
			"@stylistic/no-whitespace-before-property": "error",
			"no-with": "error",
			"@stylistic/list-style": [
				"error",
				{
					overrides: {
						"()": "off",
						"[]": "off",
						"<>": "off",
						"{}": "off",
						ObjectExpression: {singleLine: {spacing: "never"}},
					},
				},
			],
			"one-var": [
				"error",
				{
					"initialized": "never",
				},
			],
			"@stylistic/operator-linebreak": [
				"error",
				"after",
				{
					"overrides": {
						"?": "before",
						":": "before",
						"+": "before",
						"-": "before",
						"*": "before",
						"/": "before",
						"||": "before",
						"&&": "before",
					},
				},
			],
			"@stylistic/padded-blocks": [
				"error",
				{
					"blocks": "never",
					"switches": "never",
					"classes": "never",
				},
			],
			"prefer-promise-reject-errors": "error",
			"@stylistic/rest-spread-spacing": [
				"error",
				"never",
			],
			"@stylistic/semi": [
				"warn",
				"always",
			],
			"@stylistic/semi-spacing": [
				"error",
				{
					"before": false,
					"after": true,
				},
			],
			"@stylistic/space-before-blocks": [
				"error",
				"always",
			],
			"@stylistic/space-before-function-paren": [
				"error",
				"always",
			],
			"@stylistic/space-in-parens": [
				"error",
				"never",
			],
			"@stylistic/space-infix-ops": "error",
			"@stylistic/space-unary-ops": [
				"error",
				{
					"words": true,
					"nonwords": false,
				},
			],
			"@stylistic/spaced-comment": [
				"error",
				"always",
				{
					"line": {
						"markers": [
							"*package",
							"!",
							"/",
							",",
							"=",
						],
					},
					"block": {
						"balanced": true,
						"markers": [
							"*package",
							"!",
							",",
							":",
							"::",
							"flow-include",
						],
						"exceptions": [
							"*",
						],
					},
				},
			],
			"symbol-description": "error",
			"@stylistic/template-curly-spacing": [
				"error",
				"never",
			],
			"@stylistic/template-tag-spacing": [
				"error",
				"never",
			],
			"unicode-bom": [
				"error",
				"never",
			],
			"use-isnan": "error",
			"valid-typeof": [
				"error",
				{
					"requireStringLiterals": true,
				},
			],
			"@stylistic/wrap-iife": [
				"error",
				"any",
				{
					"functionPrototypeMethods": true,
				},
			],
			"@stylistic/yield-star-spacing": [
				"error",
				"both",
			],
			"yoda": [
				"error",
				"never",
			],
			"no-prototype-builtins": "off",
			"require-atomic-updates": "off",
			"no-console": "off",
			"prefer-template": "error",
			"@stylistic/quotes": [
				"error",
				"double",
				{
					"allowTemplateLiterals": "always",
				},
			],
			"no-var": "error",
		},
	},
];
