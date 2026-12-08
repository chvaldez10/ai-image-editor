import { test as base } from "@playwright/test";

export { expect } from "@playwright/test";

export const test = base.extend<{ localBrowser: void }>({
  localBrowser: [
    async ({ context, baseURL }, use) => {
      if (!baseURL) throw new Error("The smoke suite needs a local baseURL.");
      const localApp = new URL(baseURL);

      await context.route("**/*", (route) => {
        const { origin } = new URL(route.request().url());
        return origin === localApp.origin ? route.continue() : route.abort();
      });
      await context.routeWebSocket(/.*/, async (socket) => {
        if (new URL(socket.url()).host === localApp.host) {
          socket.connectToServer();
        } else {
          await socket.close();
        }
      });

      await use();
    },
    { auto: true },
  ],
});
