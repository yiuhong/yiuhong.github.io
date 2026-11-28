/* Legacy library URLs on the personal site.
   Sends /demo-library and /demo-library/... to the same path under /project-viz,
   /task-library and /task-library/... to the same path under /project-trial,
   and /construct-library and /construct-library/... to the same path under
   /project-construct, on this origin, keeping the query string and hash.
   Any other path is left alone, including prefixes that only share a name
   (/demo-library-extra, /notes/demo-library/x, /task-library-extra,
   /notes/task-library/x, /construct-library-extra, /notes/construct-library/x).
*/
(function (root, factory) {
	var api = factory();

	if (typeof module === "object" && module.exports) {
		module.exports = api;
	}

	if (typeof window === "undefined" || !window.document) {
		return;
	}

	try {
		var target = api.legacyLibraryTarget(window.location.href);
		if (target !== null && target !== window.location.href) {
			window.location.replace(target);
		}
	} catch (err) {
		/* Keep the current page if the address cannot be rewritten. */
	}
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
	var ROUTES = [
		{ prefix: "/demo-library", replacement: "/project-viz" },
		{ prefix: "/task-library", replacement: "/project-trial" },
		{ prefix: "/construct-library", replacement: "/project-construct" }
	];

	function rewrite(href, prefix, replacement) {
		var url = new URL(href);
		var path = url.pathname;

		if (path !== prefix && path.indexOf(prefix + "/") !== 0) {
			return null;
		}

		url.pathname = replacement + path.slice(prefix.length);
		return url.href;
	}

	function legacyProjectVizTarget(href) {
		return rewrite(href, "/demo-library", "/project-viz");
	}

	function legacyProjectTrialTarget(href) {
		return rewrite(href, "/task-library", "/project-trial");
	}

	function legacyProjectConstructTarget(href) {
		return rewrite(href, "/construct-library", "/project-construct");
	}

	function legacyLibraryTarget(href) {
		var i;
		for (i = 0; i < ROUTES.length; i++) {
			var target = rewrite(href, ROUTES[i].prefix, ROUTES[i].replacement);
			if (target !== null) {
				return target;
			}
		}
		return null;
	}

	return {
		legacyProjectVizTarget: legacyProjectVizTarget,
		legacyProjectTrialTarget: legacyProjectTrialTarget,
		legacyProjectConstructTarget: legacyProjectConstructTarget,
		legacyLibraryTarget: legacyLibraryTarget
	};
});
