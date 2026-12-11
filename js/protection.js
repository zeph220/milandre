(function () {
	var ADMIN_HASH = "18f89800650ecdc0a518ea3baf3c8243f0f988ba05c29b2435986f6091eb250f";

	function isAdmin() {
		try {
			return sessionStorage.getItem("milandreAdmin") === ADMIN_HASH;
		} catch (e) {
			return false;
		}
	}

	function onIndexPage() {
		var path = location.pathname.split("/").pop();
		return path === "" || path === "index.html";
	}

	var protege = !isAdmin();

	function accordeAcces() {
		protege = false;
		try {
			sessionStorage.setItem("milandreAdmin", ADMIN_HASH);
		} catch (e) {}
		document.documentElement.classList.remove("protege");
	}

	async function sha256(texte) {
		var donnees = new TextEncoder().encode(texte);
		var empreinte = await crypto.subtle.digest("SHA-256", donnees);
		return Array.from(new Uint8Array(empreinte))
			.map(function (o) { return o.toString(16).padStart(2, "0"); })
			.join("");
	}

	if (protege) {
		document.documentElement.classList.add("protege");

		document.addEventListener("contextmenu", function (e) {
			if (protege) {
				e.preventDefault();
			}
		});

		document.addEventListener("copy", function (e) {
			if (protege) {
				e.preventDefault();
			}
		});

		document.addEventListener("cut", function (e) {
			if (protege) {
				e.preventDefault();
			}
		});

		document.addEventListener("dragstart", function (e) {
			if (protege && e.target.tagName === "IMG") {
				e.preventDefault();
			}
		});

		document.addEventListener("keydown", function (e) {
			if (!protege) {
				return;
			}
			var key = (e.key || "").toLowerCase();
			if (key === "f12") {
				e.preventDefault();
				return;
			}
			if ((e.ctrlKey || e.metaKey) && e.shiftKey && ["i", "j", "c"].indexOf(key) !== -1) {
				e.preventDefault();
				return;
			}
			if ((e.ctrlKey || e.metaKey) && ["u", "s", "p"].indexOf(key) !== -1) {
				e.preventDefault();
			}
		});
	}

	var logo = document.querySelector(".logo");
	if (logo) {
		logo.addEventListener("click", function (e) {
			if (onIndexPage()) {
				e.preventDefault();
			}
		});
		logo.addEventListener("dblclick", async function (e) {
			e.preventDefault();
			e.stopPropagation();
			var mdp = window.prompt("Mot de passe :");
			if (mdp === null) {
				return;
			}
			var empreinte = await sha256(mdp);
			if (empreinte === ADMIN_HASH) {
				accordeAcces();
				window.alert("Accès administrateur accordé.");
			} else {
				window.alert("Mot de passe incorrect.");
			}
		});
	}
})();
