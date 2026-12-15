import { afterEach, describe, expect, it } from "bun:test";
import { render } from "@solidjs/web";
import { flush } from "solid-js";
import { ThemeSwitch } from "./ThemeSwitch";
import { type Appearance, createTheme, THEME_KEY } from "./theme";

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
    const root = mount(appearance);
    const input = root.querySelector("input");
    expect(input?.getAttribute("aria-label")).toBe("Dark now");

    input?.click();
    flush();

    expect(document.documentElement.dataset.theme).toBe("light");
    expect(localStorage.getItem(THEME_KEY)).toBe("light");
    expect(input?.getAttribute("aria-label")).toBe("Light now");
  });

  it("shows the theme in force, checked while dark and not while light (ADR 0021)", () => {
    const appearance = createTheme();
    const root = mount(appearance);
    const input = root.querySelector("input");
    expect(input?.type).toBe("checkbox");
    expect(input?.checked).toBe(true);

    input?.click();
    flush();
    expect(input?.checked).toBe(false);

    appearance.set("dark");
    flush();
    expect(input?.checked).toBe(true);
  });

  it("is reached through its label, so a click anywhere on the sky switches it (ADR 0025)", () => {
    const appearance = createTheme();
    const root = mount(appearance);
    root.querySelector<HTMLElement>(".theme-switch__slider")?.click();
    flush();
    expect(appearance.theme()).toBe("light");
  });
});

let disposers: (() => void)[] = [];

afterEach(() => {
  for (const dispose of disposers) dispose();
  disposers = [];
});

function mount(appearance: Appearance): HTMLElement {
  const root = document.createElement("div");
  document.body.append(root);
  disposers.push(
    render(
      () => <ThemeSwitch appearance={appearance} darkNow="Dark now" lightNow="Light now" />,
      root,
    ),
  );
  return root;
}
