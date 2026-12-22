# ufi-lcd

LCD dashboards and call screen for the 128x128 panel of the HM-MIFIB-V18 (mifid) and similar UFI dongles.
A Go daemon draws ten dashboards (clock, mobile network, phone, addresses and power, system, Wi-Fi QR, air quality,
cell tower, LTE signal, GPS), the boot animation, the incoming/active call screen and a pop-up for a new SMS. While it runs it replaces the stock
`lcd-dashboard`, `lcd-control` and `pwrkey-monitor`.

Based on **kstick-router** (MIT, see `overlay/usr/share/doc/ufi-lcd/NOTICE` and `src/LICENSE.kstick-router`).
Formerly `kstick-lcd`; `overlay/etc/uci-defaults/90-ufi-lcd-migrate` moves the old settings and removes the old files.

## Screens

Light (cream) theme, the default by day; every dashboard is 128x128 on the panel (shown at 2x): the Wi-Fi page is the join QR code on the whole screen, GPS is off by default (see below).

![dashboards, light theme](docs/screens/pages-light.png)

The dark theme (set *Theme* to *Dark*, or to *Auto* for dark between 20:00 and 07:00 by default):

![dashboards, dark theme](docs/screens/pages-dark.png)

Pop-ups and call screens: a new SMS (the text is transliterated: the panel font is ASCII only), the same with Cyrillic,
an incoming call, an active call, call waiting, dialing, the power-off hold, and the network page without a modem.
The numbers are made up.

![pop-ups and call screens](docs/screens/popups.png)

Colours have roles: blue is the mobile network and cell tower, teal is addresses and power, green is VoLTE and good
status, amber and red are only warnings and errors, grey is "nothing special" (a 4G pill without VoLTE).

## Controls

One key, the power button: a short press shows the next dashboard, **two quick presses (within 320 ms) go back one**,
holding it for 3 seconds powers off (reboots when on the charger). A press closes a call or SMS pop-up instead of
paging. A single press waits 320 ms for a possible second one, so paging forward is not instant.

## Layout

* `src/` Go sources (go 1.24, `rsc.io/qr` vendored under `third_party`). Build for the device: `sh build-prebuilt.sh` (Go 1.24+).
* `overlay/` files for the root of the image or the router: init scripts (`ufi-lcd`, `ufi-lcd-logo`), the early splash
  (`lib/preinit/02_ufi_lcd_splash`), UCI defaults, the LuCI page (*System, UFI LCD*) with its ACL, the migration script.

The OpenWrt package (this directory) installs `prebuilt/ufi-lcd-aarch64`, checked against `prebuilt/SHA256SUMS`; `sh build-prebuilt.sh` rebuilds it from `src/`. The init scripts `ufi-lcd` and `ufi-lcd-logo` are enabled by the package.

## What it shows besides the dashboards

* **Calls.** The call screen reads two files, both rewritten and touched every second while a call lives (a file older
  than 15 s counts as "no call"): `/tmp/ufivoice/call.json` from `ufi-voiced` (calls on the mobile network) and
  `/tmp/ufi-call/call.json` from `ufi-call-state` (calls through `imsd`, VoLTE). `ufi-voiced` deletes `call.json`
  whenever the modem has no call, which is why VoLTE calls use their own file.
* **VoLTE.** `volte.go` reads `/var/run/imsd/status.json`. It counts only while the `imsd` process exists. The top bar
  shows `VoLTE` instead of `4G`, and the network dashboard shows a green `VoLTE` pill.

* **Phone dashboard and SMS.** `sipsms.go` registers the panel on `imsd` as one more LAN device (loopback UDP 5071,
  `Contact: <sip:ufi-lcd@127.0.0.1:5071>`) and answers the SIP `MESSAGE` that `imsd` hands to every registered device.
  The text goes straight to RAM (30 messages, 7 days): it never touches a file or a command line, and the log only
  says who wrote and how long it was. A call forked to the panel is declined with `480` so the phones ring undelayed.
  A new message pops up for 25 s (a press closes it); the Phone dashboard shows the VoLTE state and the last message.

* **GPS.** The modem has a receiver. The `gps` page is not in the default page list: add it in LuCI or with
  `uci add_list ufi-lcd.main.pages=gps`. While the page is on screen the daemon enables `gps-raw` and `gps-nmea`
  through ModemManager (`mmcli --location-enable-gps-*`), reads the position every 5 s, and switches the receiver off
  again a minute after you leave the page. A first fix can take minutes and needs open sky.
* **Wi-Fi page.** The join QR code fills the screen. The Wi-Fi settings are read again only when
  `/etc/config/wireless` changes, so the page costs no process runs.

## Settings (`/etc/config/ufi-lcd`, or *System, UFI LCD* in LuCI)

| option | meaning |
| --- | --- |
| `theme`, `dark_from`, `dark_to` | `light`, `dark`, or `auto` (dark from the hour `dark_from` to `dark_to`, local time) |
| `colour_order`, `invert` | panel wiring. The HM-MIFIB-V18 needs `rgb` and `invert 1` |
| `sleep`, `brightness`, `pages` | screen timeout, backlight 1..8, which dashboards in which order |
| `start_page` | the dashboard the screen starts on whenever it wakes (empty: where it stopped) |

To measure the wiring of another panel run `ufi-lcd --colortest` with the daemon stopped: red, green, blue, white and
black, two seconds each. Set `UFI_INVERT=1` and `UFI_ORDER=rgb` (or `bgr`) in the environment to try a combination.

## Load

On the MSM8916 the daemon takes about 2.5 % of one core while the screen is on and under 0.5 % while it sleeps. It
refreshes once a second (five times a second only while the power-off bar is animating), finds the `imsd` process once
and then checks that one `/proc` entry, and fills and converts the frame row by row. If you change something, measure:
`UFI_LCD_PROF=/tmp/lcd.prof ufi-lcd` writes a 30 s CPU profile (build without `-s -w` to read the names), and
`go test -bench . ./src` benchmarks the renderer.

## Single instance

The dashboards process takes an exclusive lock on `/var/run/ufi-lcd.lock`. A second copy (started by hand, by a stale
init script, or next to the stock `lcd-dashboard`) exits at once instead of drawing over the first one. The boot
animation (`--boot`) and the early splash (`--splash`) do not take the lock.
