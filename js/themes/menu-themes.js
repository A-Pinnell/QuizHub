(function () {
	"use strict";

	const stressMenuDates = new Set([
		"2026-10-20",
		"2026-10-21",
		"2026-10-22",
		"2026-12-02",
		"2026-12-14",
		"2026-12-16",
	]);
	const specialMenuDates = new Set([
		"2026-10-12",
		"2026-10-13",
		"2026-10-14",
		"2026-10-15",
		"2026-10-16",
		"2026-10-17",
		"2026-10-18",
		"2026-10-19",
		"2026-12-06",
		"2026-12-07",
		"2026-12-08",
		"2026-12-09",
		"2026-12-10",
		"2026-12-11",
		"2026-12-12",
	]);
	const tranquillStart = "2026-12-16";
	const tranquillEnd = "2027-01-05";
	const winterV2Start = "2027-01-06";
	const validOverrides = new Set([
		"",
		"default",
		"special",
		"stress",
		"tranquill",
		"winter-v2",
	]);

	function localDate(date) {
		return [
			date.getFullYear(),
			String(date.getMonth() + 1).padStart(2, "0"),
			String(date.getDate()).padStart(2, "0"),
		].join("-");
	}

	function getOverride() {
		const saved = localStorage.getItem("quizHubMenuTheme");
		return validOverrides.has(saved) ? saved : "";
	}

	function setOverride(theme) {
		if (!validOverrides.has(theme)) return;
		if (!theme || theme === "default") {
			localStorage.removeItem("quizHubMenuTheme");
		} else {
			localStorage.setItem("quizHubMenuTheme", theme);
		}
		update(new Date());
	}

	function getTheme(date = new Date()) {
		const override = getOverride();
		if (override && override !== "default") return override;

		const specialOverride = localStorage.getItem("quizHubSpecialEventMode");
		const currentDate = localDate(date);
		if (currentDate >= tranquillStart && currentDate <= tranquillEnd) {
			return "tranquill";
		}
		if (stressMenuDates.has(currentDate)) return "stress";
		if (
			specialOverride === "true" ||
			(specialOverride !== "false" && specialMenuDates.has(localDate(date)))
		) {
			return "special";
		}
		return currentDate >= winterV2Start ? "winter-v2" : "default";
	}

	function update(date = new Date()) {
		const theme = getTheme(date);
		document.body.classList.toggle("stress-menu-fire", theme === "stress");
		document.body.classList.toggle("special-menu-night", theme === "special");
		document.body.classList.toggle("tranquill-menu-theme", theme === "tranquill");
		document.body.classList.toggle("winter-v2-menu-theme", theme === "winter-v2");
		document.body.dataset.menuTheme = theme;
	}

	window.quizHubMenuThemes = Object.freeze({
		getTheme,
		update,
		setOverride,
		getOverride,
	});
	update();
})();
