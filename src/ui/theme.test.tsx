import { afterEach, describe, expect, it } from "bun:test";
import { render } from "@solidjs/web";
import { flush } from "solid-js";
import { ThemeButton } from "./ThemeButton";
import { createTheme, THEME_KEY } from "./theme";

afterEach(() => {
  localStorage.clear();
  document.body.innerHTML = "";
  delete document.documentElement.dataset.theme;
});

describe("the theme (ADR 0009)", () => {
  it("is dark on a first visit", () => {
    expect(createTheme().theme()).toBe("dark");
    expect(document.documentElement.dataset.theme).toBe("dark");
  });

  it("is what the device kept", () => {
    localStorage.setItem(THEME_KEY, "light");
    expect(createTheme().theme()).toBe("light");
    expect(document.documentElement.dataset.theme).toBe("light");
  });

  it("is dark when the device kept something that is not a theme", () => {
    localStorage.setItem(THEME_KEY, "sepia");
    expect(createTheme().theme()).toBe("dark");
  });

  it("switches on a click, and keeps the choice on the device", () => {
    const appearance = createTheme();
    const root = document.createElement("div");
    document.body.append(root);
    const dispose = render(
      () => <ThemeButton appearance={appearance} toLight="Light theme" toDark="Dark theme" />,
      root,
    );
    const button = root.querySelector("button");
    expect(button?.getAttribute("aria-label")).toBe("Light theme");

    button?.click();
    flush();

    expect(document.documentElement.dataset.theme).toBe("light");
    expect(localStorage.getItem(THEME_KEY)).toBe("light");
    expect(button?.getAttribute("aria-label")).toBe("Dark theme");
    dispose();
  });
});
