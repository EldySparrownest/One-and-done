browser.runtime.onInstalled.addListener(() => {
	browser.permissions.request({
		origins: ["*://www.youtube.com/*"]
	});
});

