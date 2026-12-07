(function () {
	var MILANDRE_DB = "https://milandre-b636d-default-rtdb.europe-west1.firebasedatabase.app";

	function nomPage() {
		var chemin = location.pathname.split("/").pop();
		return chemin === "" ? "index.html" : decodeURIComponent(chemin);
	}

	function logVisite() {
		try {
			if (!MILANDRE_DB || MILANDRE_DB.indexOf("REMPLACE-MOI") !== -1) return;
			var page = nomPage();
			var base = MILANDRE_DB + "/vues";
			fetch(base + "/pages/" + page + ".json")
				.then(function (r) {
					return r.json();
				})
				.then(function (n) {
					return fetch(base + "/pages/" + page + ".json", {
						method: "PUT",
						body: JSON.stringify((typeof n === "number" ? n : 0) + 1)
					});
				})
				.catch(function () {});
			fetch(base + "/visites.json", {
				method: "POST",
				body: JSON.stringify({ page: page, date: new Date().toISOString() })
			}).catch(function () {});
		} catch (e) {}
	}

	window.milandreLireVues = function () {
		return fetch(MILANDRE_DB + "/vues.json").then(function (r) {
			return r.json();
		});
	};

	logVisite();
})();
