/* Legacy Project Viz URLs on the personal site.
   Sends /demo-library and /demo-library/... to the same path under /project-viz
   on this origin, keeping the query string and hash.
   Any other path is left alone.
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
		var target = api.legacyProjectVizTarget(window.location.href);
		if (target !== null && target !== window.location.href) {
			window.location.replace(target);
		}
	} catch (err) {
		/* Keep the current page if the address cannot be rewritten. */
	}
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
	var PREFIX = "/demo-library";
	var REPLACEMENT = "/project-viz";

	function legacyProjectVizTarget(href) {
		var url = new URL(href);
		var path = url.pathname;

		if (path !== PREFIX && path.indexOf(PREFIX + "/") !== 0) {
			return null;
		}

		url.pathname = REPLACEMENT + path.slice(PREFIX.length);
		return url.href;
	}

	return {
		legacyProjectVizTarget: legacyProjectVizTarget
	};
});
