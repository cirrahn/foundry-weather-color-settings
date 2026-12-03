class Consts {
	static MODULE_ID = "weather-color-settings";
}

class WeatherColorManager {
	static _FLAGS = [
		{name: "Fog Color", flag: "color-fog", shader: "FogShader"},
		{name: "Rain Color", flag: "color-rain", shader: "RainShader"},
		{name: "Snow Color", flag: "color-snow", shader: "SnowShader"},
	];

	static _FLAG_PREFIX = `flags.${Consts.MODULE_ID}`;

	/* -------------------------------------------- */

	static _SCENE_CONFIG_PREVIEW_VALUES = {};

	static bindHooks () {
		Hooks.once("init", () => this._onHook_init());

		Hooks.on("renderSceneConfig", (app, html) => this._onHook_renderSceneConfig(app, html));

		Hooks.on("closeSceneConfig", app => {
			if (!this._SCENE_CONFIG_PREVIEW_VALUES[app.document.id]) return;

			delete this._SCENE_CONFIG_PREVIEW_VALUES[app.document.id];
			if (app.document.isView) this._doWeatherRefresh();
		});

		Hooks.on("updateScene", (scene, data) => {
			if (!foundry.utils.hasProperty(data, this._FLAG_PREFIX)) return;

			delete this._SCENE_CONFIG_PREVIEW_VALUES[scene.id];

			if (scene.isView) this._doWeatherRefresh();
		});
	}

	static _onHook_init () {
		libWrapper.register(
			Consts.MODULE_ID,
			`foundry.canvas.layers.WeatherEffects.prototype.initializeEffects`,
			(fn, config) => fn(this._getWeatherConfig(config)),
			"WRAPPER",
		);
	}

	static _getColor (scene, flag) {
		return this._SCENE_CONFIG_PREVIEW_VALUES[scene.id]?.[flag] ?? scene.getFlag(Consts.MODULE_ID, flag);
	}

	static _getWeatherConfig (config) {
		if (!config || !canvas.scene) return config;

		return {
			...config,
			effects: config.effects
				.map(effect => {
					const flag = this._FLAGS.find(({shader}) => effect.shaderClass === foundry.canvas.rendering.shaders[shader]);
					if (!flag) return effect;

					const value = this._getColor(canvas.scene, flag.flag);
					if (!value) return effect;

					const {r, g, b} = foundry.utils.Color.from(value);
					const tint = effect.config?.tint ?? [1, 1, 1];
					return {
						...effect,
						config: {
							...effect.config,
							tint: [tint[0] * r, tint[1] * g, tint[2] * b],
						},
					};
				}),
		};
	}

	static _doWeatherRefresh () {
		if (!canvas.ready) return;
		canvas.weather.initializeEffects(CONFIG.weatherEffects[canvas.scene.weather]);
	}

	static _onHook_renderSceneConfig (app, html) {
		const weatherGroup = html.querySelector(`select[name="weather"]`)?.closest(".form-group");
		if (!weatherGroup || html.querySelector(".weathercl__settings")) return;

		const group = foundry.utils.parseHTML(`<div class="form-group weathercl__settings"><label>Weather Color</label><div class="flexcol"></div><p class="hint">Adjust the coloration of the active Weather Effect(s).</p></div>`);
		const rows = group.querySelector(".flexcol");

		this._FLAGS
			.forEach(({name, flag}) => {
				const row = foundry.utils.parseHTML(`<div class="form-fields weathercl__row-flag"><div class="weathercl__lbl-flag"></div></div>`);
				row.firstElementChild.textContent = name;

				const picker = foundry.applications.elements.HTMLColorPickerElement.create({
					name: `${this._FLAG_PREFIX}.${flag}`,
					value: this._getColor(app.document, flag) ?? "",
				});
				picker.addEventListener("change", () => {
					(this._SCENE_CONFIG_PREVIEW_VALUES[app.document.id] ??= {})[flag] = picker.value;
					if (app.document.isView) this._doWeatherRefresh();
				});

				row.append(picker);

				rows.append(row);
			});

		weatherGroup.after(group);

		app.setPosition({height: "auto"});
	}
}

WeatherColorManager.bindHooks();
