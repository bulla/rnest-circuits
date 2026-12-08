# rnest-circuits

Circuits built with **[ratsnest](https://github.com/bulla/ratsnest)**, a builder of wiring guides
for breadboards, and **Rnest**, the site that shows them at
[rnest.bulla.io](https://rnest.bulla.io): a card for each circuit, and each one's wiring page, in
English or French, dark or light.

Each circuit is one declarative file in [`circuits/`](circuits/), and ratsnest turns it into one
self-contained page showing how to build it on a breadboard, step by step: the drawing, the steps,
the parts list and, for a circuit on a Raspberry Pi Pico 2 W or Zero 2 W, a Python script to test it
with. The builder, its documentation and the circuit format live in
[bulla/ratsnest](https://github.com/bulla/ratsnest).

## The circuits

| File                                                                  | Circuit                                                                                                                                 |
| --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| [`red-green-leds.ts`](circuits/red-green-leds.ts)                     | Two LEDs, a red one and a green one, each from its own pin through a resistor.                                                          |
| [`push-button.ts`](circuits/push-button.ts)                           | A red LED and a push button with its pull-down resistor.                                                                                |
| [`buzzer.ts`](circuits/buzzer.ts)                                     | A passive buzzer and a push button.                                                                                                     |
| [`two-buttons.ts`](circuits/two-buttons.ts)                           | Two push buttons, one on each side of the Pico: a gamepad.                                                                              |
| [`rgb-buttons-second-board.ts`](circuits/rgb-buttons-second-board.ts) | Three buttons in a row on the second board, with red, green and blue caps, and an RGB LED that lights in the colour of the button held. |
| [`four-buttons.ts`](circuits/four-buttons.ts)                         | Four push buttons in a cross: a gamepad with a button for every way.                                                                    |
| [`rgb-led.ts`](circuits/rgb-led.ts)                                   | Four buttons in a cross, and an addressable RGB LED on a second board.                                                                  |
| [`light-ring.ts`](circuits/light-ring.ts)                             | A ring of twelve addressable RGB LEDs, and a push button.                                                                               |
| [`battery-button.ts`](circuits/battery-button.ts)                     | A red LED and a push button on three AA batteries, with no Pico.                                                                        |
| [`fading-light.ts`](circuits/fading-light.ts)                         | A red LED, a push button and a capacitor on batteries: the light fades out when the button is let go.                                   |
| [`transistor-switch.ts`](circuits/transistor-switch.ts)               | A red LED that a pin switches through an NPN transistor.                                                                                |
| [`high-side-switch.ts`](circuits/high-side-switch.ts)                 | A red LED that a pin switches on the high side, through a PNP transistor.                                                               |
| [`capacitor-tester.ts`](circuits/capacitor-tester.ts)                 | Two transistors crosswise on two AA batteries, flashing two LEDs in turn, and testing a capacitor.                                      |
| [`sr-latch.ts`](circuits/sr-latch.ts)                                 | Two NPN transistors on three AA batteries keeping one of two LEDs lit, SET and RESET switching which.                                   |
| [`flasher-with-a-buzzer.ts`](circuits/flasher-with-a-buzzer.ts)       | Two NPN transistors flashing two blue LEDs in turn, and an active buzzer beeping with the left one.                                     |
| [`latch-and-flasher.ts`](circuits/latch-and-flasher.ts)               | The two side by side on a full-size breadboard, joined by a Schottky diode, the latch stopping the flasher.                             |
| [`two-buttons-three-lights.ts`](circuits/two-buttons-three-lights.ts) | Two buttons and three LEDs on batteries, two diodes keeping each button from lighting the other's LED.                                  |
| [`capacitor-timer.ts`](circuits/capacitor-timer.ts)                   | A ceramic capacitor that one pin charges and another times.                                                                             |
| [`one-light-or-the-other.ts`](circuits/one-light-or-the-other.ts)     | A slide switch that lights one LED or the other, on batteries.                                                                          |
| [`colours-on-a-slider.ts`](circuits/colours-on-a-slider.ts)           | A slide potentiometer read on an analogue pin, and two RGB LEDs that follow it, across two boards.                                      |
| [`five-switches.ts`](circuits/five-switches.ts)                       | A DIP switch of five switches, read through the Pico's own pull-ups.                                                                    |
| [`motion-light.ts`](circuits/motion-light.ts)                         | A PIR motion sensor beside the board, and an LED lit when it sees someone move.                                                         |
| [`level-meter.ts`](circuits/level-meter.ts)                           | A five-segment LED bar graph, each segment through one resistor of a resistor array.                                                    |
| [`counting-screen.ts`](circuits/counting-screen.ts)                   | A 16 by 2 character LCD on I2C that greets and counts the seconds.                                                                      |
| [`thermometer.ts`](circuits/thermometer.ts)                           | A DHT20 temperature and humidity sensor on I2C.                                                                                         |
| [`light-sensor.ts`](circuits/light-sensor.ts)                         | A light-dependent resistor read on an analogue pin.                                                                                     |
| [`phototransistor-sensor.ts`](circuits/phototransistor-sensor.ts)     | A phototransistor read on an analogue pin.                                                                                              |
| [`zero-push-button.ts`](circuits/zero-push-button.ts)                 | A red LED and a push button with its pull-down resistor, on a Raspberry Pi Zero 2 W below the board.                                    |
| [`zero-motion-light.ts`](circuits/zero-motion-light.ts)               | A PIR motion sensor above the board and an LED lit when it sees someone move, on a Raspberry Pi Zero 2 W below it.                      |

The first two are the owner's own, written in English, French and Russian. The other twenty-seven
are copies of [ratsnest's examples](https://github.com/bulla/ratsnest/tree/develop/examples), each
first line saying which, scratchpi's seven circuits among them, in English and French. The site
shows English and French.
[`ARTIFACTS.md`](ARTIFACTS.md) lists the pages published as Artifacts.

## Add a circuit to the site

With [ratsnest installed](https://github.com/bulla/ratsnest#get-started) at the version
`ratsnest.json` names, and [Bun](https://bun.sh) 1.4.5, from this folder:

1. Write or change the circuit in `circuits/`, and check it. In Claude Code, the `circuit` skill in
   [`.claude/skills/`](.claude/skills/) does this with you. `rnest` is a shorter name for
   `ratsnest`.

   ```sh
   rnest check
   ```

2. List it in [`circuits.json`](circuits.json), where the order is the order of the cards, with its
   card's picture: an SVG in [`thumbnails/`](thumbnails/), drawn with the site's colour tokens only.

3. Make its pages. This makes the pages that are missing or out of date, at the orientation
   `circuits.json` names, in both themes and both languages, and records what made them:

   ```sh
   bun run pages
   ```

4. Check that everything holds together. The tests fail on a page that is missing, stale or
   unasked for:

   ```sh
   bun run test
   ```

Run `bun run pages` again after changing a circuit or running `rnest update`, which moves the project
and its circuits to a newer ratsnest.

## Work on the site

The site is Solid 2, built and served by Bun alone, with no Node.

```sh
bun install
```

```sh
bun run dev
```

| Task                | Command                                 |
| ------------------- | --------------------------------------- |
| Serve while working | `bun run dev`                           |
| Build into `dist/`  | `bun run build`, which typechecks first |
| Test                | `bun run test`                          |
| Lint and format     | `bun run lint`, `bun run format`        |

Netlify builds it from `develop` ([`doc/DEPLOY.md`](doc/DEPLOY.md)). Why it is the way it is: the
records in [`doc/adr/`](doc/adr/). What is next: [`doc/ROADMAP.md`](doc/ROADMAP.md).

## Licence

MIT, in [`LICENSE`](LICENSE), with the exceptions in [`ATTRIBUTION.md`](ATTRIBUTION.md): the pages in
`pages/` are CC BY-SA 4.0, since their drawing adapts Raspberry Pi's Pico 2 W pinout; the icons are
Phosphor's, under MIT; and Nunito is under the SIL Open Font License.
