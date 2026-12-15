/*
 * From Uiverse.io by RiccardoRapelli - https://uiverse.io/RiccardoRapelli/jolly-chicken-91
 * MIT License, Copyright (c) RiccardoRapelli (Riccardo Rapelli)
 */
import type { Appearance } from "./theme";

/** One of the switch's dots, moon craters, rays and clouds alike: a disc in a 100-unit box. */
function Disc(props: { class: string }) {
  return (
    <svg class={props.class} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="50" />
    </svg>
  );
}

const STAR =
  "M 0 10 C 10 10,10 10 ,0 10 C 10 10 , 10 10 , 10 20 C 10 10 , 10 10 , 20 10 C 10 10 , 10 10 , 10 0 C 10 10,10 10 ,0 10 Z";

function Star(props: { class: string }) {
  return (
    <svg class={props.class} viewBox="0 0 20 20" aria-hidden="true">
      <path d={STAR} />
    </svg>
  );
}

/**
 * The theme switch in the bar (ADR 0009, ADR 0025): a night sky with the moon while the site is
 * dark, a day sky with the sun while it is light, the theme in force (ADR 0021). It is a checkbox,
 * checked while dark, so a keyboard reaches it and Space flips it. No tooltip (ADR 0016): the
 * label, for a screen reader, says the theme and what a click does. Its styles, scoped under
 * `theme-switch`, are in `theme-switch.css`.
 */
export function ThemeSwitch(props: { appearance: Appearance; darkNow: string; lightNow: string }) {
  const dark = () => props.appearance.theme() === "dark";
  return (
    <label class="theme-switch">
      <input
        type="checkbox"
        class="theme-switch__input"
        checked={dark()}
        onChange={() => props.appearance.toggle()}
        aria-label={dark() ? props.darkNow : props.lightNow}
        data-theme-switch={dark() ? "dark" : "light"}
      />
      <div class="theme-switch__slider">
        <div class="theme-switch__sun-moon">
          <Disc class="theme-switch__moon-dot theme-switch__moon-dot--1" />
          <Disc class="theme-switch__moon-dot theme-switch__moon-dot--2" />
          <Disc class="theme-switch__moon-dot theme-switch__moon-dot--3" />
          <Disc class="theme-switch__light-ray theme-switch__light-ray--1" />
          <Disc class="theme-switch__light-ray theme-switch__light-ray--2" />
          <Disc class="theme-switch__light-ray theme-switch__light-ray--3" />
          <Disc class="theme-switch__cloud-dark theme-switch__cloud--1" />
          <Disc class="theme-switch__cloud-dark theme-switch__cloud--2" />
          <Disc class="theme-switch__cloud-dark theme-switch__cloud--3" />
          <Disc class="theme-switch__cloud-light theme-switch__cloud--4" />
          <Disc class="theme-switch__cloud-light theme-switch__cloud--5" />
          <Disc class="theme-switch__cloud-light theme-switch__cloud--6" />
        </div>
        <div class="theme-switch__stars">
          <Star class="theme-switch__star theme-switch__star--1" />
          <Star class="theme-switch__star theme-switch__star--2" />
          <Star class="theme-switch__star theme-switch__star--3" />
          <Star class="theme-switch__star theme-switch__star--4" />
        </div>
      </div>
    </label>
  );
}
