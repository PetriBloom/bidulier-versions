<p align="center">
  <img src="images/banniere-en.webp" alt="Bidulier: free widgets, live wallpapers and a tidy desktop." width="100%">
</p>

<p align="center">
  <a href="../../releases/latest"><img src="images/bouton-en.png" alt="Download for Windows" width="270"></a>
  <a href="#on-mac-apple-silicon-and-intel"><img src="images/bouton-mac-en.png" alt="Download for Mac" width="270"></a>
  <a href="#on-linux-first-version-not-tested-yet"><img src="images/bouton-linux-en.png" alt="Download for Linux" width="270"></a>
</p>

<p align="center">
  Windows 10 and 11 · Macs, Apple silicon and Intel · Linux, not tested yet<br>
  Free · No account, no tracking · In English and French<br>
  <a href="README.md">Lire cette page en français</a>
</p>

![A desktop with the clock, weather, tasks, music, calendar and dock](images/bureau-en.webp)

In French, a *bidule* is a thingamajig. A *bidulier* is the shelf where you keep them. This one sits on your desktop, with a place for the time, the weather, your music and your files.

## Twenty-two widgets, at any size

![Habits, notes, countdown, play time, app volume, clipboard, batteries and PC status](images/widgets-en.webp)

- **Every day:** clock, weather, snow and rain, today’s date, calendar, two-day schedule, upcoming events, tasks, habits, quick notes, countdown, photos
- **Your PC:** PC status, batteries, volume by app, clipboard, file shelf, time by app, power
- **Leisure:** music, play time, recent games

![Batteries, today’s date, snow and rain, two days hour by hour](images/journee-en.webp)

**New since 1.21.0:** batteries as columns, in the order you choose, today’s date, snow and rain by quarter hour, and two days of calendar hour by hour.

**New in 1.26.0:** Bidulier uses less processor time and memory, and a bolt shows what is charging in the Batteries widget, including AirPods and their case on Mac from 1.26.1.

**New in 1.27.0, on Windows:** the Batteries widget also shows Logitech devices connected through their USB receiver.

![Volume by app in three designs, Spotlight, Mixer and Rings, and play time open on Total](images/volume-jeux-en.webp)

**New in 1.29.0:**

- **Volume by app** comes in three designs: Spotlight, Mixer or Rings (Windows and Linux).
- **Play time** has a Total tab that includes your Steam hours. For other stores, enter your earlier hours. You also choose which periods to show and where the game list goes (Windows).

Drag an edge to resize a widget: it shows more when it has more room. The calendar reads your Google, Outlook and iCloud calendars, each in the colour you choose. For the weather, type the name of your city or use your location (from 1.23.0).

## Twenty live wallpapers

![The twenty Bidulier wallpapers: landscapes, abstract and space](images/decors-en.webp)

Their light can follow the time of day, from dawn to night.

![The Fjord wallpaper, from morning to night](images/lumiere.webp)

Change their colours, let Bidulier pick one at random, or keep your own wallpaper. The animation stops when a window covers it.

![The Wallpaper page in the settings](images/decor-en.webp)

### Your own colours

![The Forest wallpaper in pink, with the Colors page open on “In detail”](images/couleurs-en.webp)

- **Palettes:** a ready-made palette, or the colours of one of your photos. The photo stays on your computer.
- **Overall:** the main colours, lightness and contrast of the whole drawing.
- **In detail:** click part of the drawing and change its colour, all day or at one time of day only.

Photos, contrast and detail are new in 1.25.0 on all three systems.

## Zones to tidy your files

![Three file zones on the desktop: Projects, Photos and To sort](images/zones-en.webp)

Group your desktop icons in zones that you name. Your files stay on the desktop. Double-click an empty spot to hide every icon, and again to bring them back.

Pick one of two styles: **Veil**, a light background with no outline, shown above, or **Shelf**, with a shelf under each row of icons, shown below. You can also join neighboring zones into a single set.

![The same three zones in the Shelf style, with a shelf under each row of icons](images/zones-etagere-en.webp)

## A notch at the top of the screen

| Music | Controls |
|---|---|
| ![The Music tab of the notch](images/musique-en.webp) | ![The Controls tab of the notch](images/controles-en.webp) |

Hover over it to open it. It also keeps your clipboard, downloads, a timer and your reminders close at hand.

**New in 1.30.0, on Windows:**

- **Downloads:** drag a file out of the notch into a folder, an email or a web page, or drop one in to put it in that folder.
- **Shelf:** bring a file to the notch and it opens, then holds the file until you drag it somewhere else.

![The Notch page in the settings, with a midnight blue notch placed on the left](images/encoche-en.webp)

Drag it anywhere along the top of the screen, then pick its colour and the colour of its text. The background can be solid or glass. From 1.25.0, zones and widgets arrange themselves around it. On a MacBook with a notch, it can touch the real one (from 1.26.0).

![Three open notches: glass, yellow and plum](images/encoche-couleurs-en.webp)

## And more

- **A dock** for your favourite apps, at the bottom or on one side.
- **Several screens**: the same wallpaper everywhere, one large picture, or a different one on each.
- **Four widget styles**: frosted glass, solid, coloured or no background.

## Install

### On Windows

1. [Download the latest version](../../releases/latest): the `Bidulier-Setup-….exe` file.
2. Open it. It does not ask for administrator rights.
3. Follow the welcome steps to choose your wallpaper, its colours, your widgets, your notch and how your desktop looks. You can change it all later in the settings.

> [!NOTE]
> Bidulier does not have a certificate recognized by Windows yet. On the first download, Windows may show “Windows protected your PC”: choose “More info”, then “Run anyway”.

After that, Bidulier looks for its own updates, checks their signature and offers them to you.

### On Linux (first version, not tested yet)

> [!WARNING]
> This version has not been tested on a real computer yet: it has only run in a simulated Ubuntu 26.04 desktop. It is made for GNOME, Ubuntu’s desktop.

1. [Download the Flatpak](../../releases/download/v1.30.0/Bidulier-1.30.0.flatpak): the `Bidulier-1.30.0.flatpak` file, for Intel and AMD processors (x86-64).
2. Open a terminal in the folder where you saved it, then run:

```sh
sudo apt install flatpak
flatpak install --user ./Bidulier-1.30.0.flatpak
flatpak run io.github.petribloom.Bidulier
```

The first install also downloads GNOME components, up to about 1 GB.

What is missing on Linux:

- file zones, the file shelf, the clipboard, play time, recent games and time per app;
- installing updates: Bidulier tells you when a new version is out, but you install it yourself;
- desktop icons, which the wallpaper hides while it is running; the notch sits below the top bar.

### On Mac (Apple silicon and Intel)

> [!WARNING]
> Tested on an M3 MacBook with macOS 26 (version 1.26.0) and on an Intel Mac with macOS 12 (version 1.22.1). The same file works for both chips. It needs macOS 12 or later.

1. [Download the `Bidulier-1.29.1.dmg` file](../../releases/download/v1.29.1/Bidulier-1.29.1.dmg).
2. Open it, then drag Bidulier to the Applications folder.
3. Open Bidulier. macOS blocks it the first time, because the app has no Apple certificate: go to System Settings, “Privacy & Security”, then choose “Open Anyway”. On macOS 12, it is in System Preferences, “Security & Privacy”, “General” tab.

> [!NOTE]
> **macOS widgets and Bidulier widgets can’t see each other, so they may overlap on the desktop.** Move either one, or hide the macOS ones in System Settings, “Desktop & Dock”: under “Show Widgets”, uncheck “On Desktop”.

**File zones:** macOS asks for permission to control the Finder, to arrange your icons. Zones do not work with desktop stacks and cannot be folded.

**Hide the widgets:** Control + Option + Command + B, or the Bidulier menu. Do it again to bring them back.

**Updates:** Bidulier tells you when a new version is out and opens its download. Then drag it to Applications.

What is missing on Mac:

- the file shelf, the clipboard, play time, recent games, time per app and volume by app.

The Bidulier notch sits below the menu bar.

## Your data stays with you

Bidulier has no account, no ads and no tracking. Your notes, tasks, play time and settings stay on your computer. It goes online only for the weather in the place you choose, the calendars you connect and its own updates. If you use your location, it is read only when you click, then rounded to about 1 km.

<sub>Weather: <a href="https://open-meteo.com/">Open-Meteo</a>. The screenshots show sample data.</sub>
