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

	if (!isAdmin()) {
		document.documentElement.classList.add("protege");

		document.addEventListener("contextmenu", function (e) {
			e.preventDefault();
		});

		document.addEventListener("copy", function (e) {
			e.preventDefault();
		});

		document.addEventListener("cut", function (e) {
			e.preventDefault();
		});

		document.addEventListener("dragstart", function (e) {
			if (e.target.tagName === "IMG") {
				e.preventDefault();
			}
		});

		document.addEventListener("keydown", function (e) {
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
		logo.addEventListener("dblclick", function (e) {
			e.preventDefault();
			e.stopPropagation();
			location.href = "admin.html";
		});
	}
})();
