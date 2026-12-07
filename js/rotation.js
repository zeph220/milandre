(function () {
	var CLE = "milandreRotationBanniere";

	function estSmartphone() {
		return window.matchMedia("(pointer: coarse)").matches && window.matchMedia("(max-width: 720px)").matches;
	}

	function enPortrait() {
		return window.matchMedia("(orientation: portrait)").matches;
	}

	function refuse() {
		try {
			return sessionStorage.getItem(CLE) === "1";
		} catch (e) {
			return false;
		}
	}

	function maj() {
		var afficher = estSmartphone() && enPortrait() && !refuse();
		document.documentElement.classList.toggle("montre-rotation", afficher);
	}

	function creeBanniere() {
		if (document.querySelector(".banniere-rotation")) return;
		var banniere = document.createElement("div");
		banniere.className = "banniere-rotation";
		banniere.innerHTML =
			'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M2 8a10 10 0 0 1 3-4"/><path d="M22 16a10 10 0 0 1-3 4"/></svg>' +
			"<p>Tourne ton écran en mode paysage pour mieux profiter du site</p>" +
			'<button type="button" aria-label="Fermer">&times;</button>';
		banniere.querySelector("button").addEventListener("click", function () {
			try {
				sessionStorage.setItem(CLE, "1");
			} catch (e) {}
			document.documentElement.classList.remove("montre-rotation");
		});
		document.body.appendChild(banniere);
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", function () {
			creeBanniere();
			maj();
		});
	} else {
		creeBanniere();
		maj();
	}

	window.addEventListener("orientationchange", maj);
	window.addEventListener("resize", maj);
})();
