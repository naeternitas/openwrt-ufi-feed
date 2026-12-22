# openwrt-ufi-feed

An OpenWrt package feed for UFI / MiFi sticks on the Qualcomm MSM8916, written for the **HM-MIFIB-V18 (`mifid`)** of
[msm8916-openwrt](https://github.com/naeternitas/msm8916-openwrt). Every directory is one project with its own
`Makefile`, README and licence.

| package | what it is | licence |
| --- | --- | --- |
| [`imsd`](imsd/) | AP-side IMS stack: VoLTE calls and SMS over IMS for modems that never open the IMS data session themselves. A vendored copy of [koreapyj/imsd](https://github.com/koreapyj/imsd) plus a patch for bam-dmux modems (`mifid-bam-dmux.patch`), the helper that keeps the `ims` bearer up, and the firewall and init files. | GPL-3.0-or-later |
| [`ufi-lcd`](ufi-lcd/) | The 128x128 panel: ten dashboards, themes, call screen, SMS pop-ups, GPS. Go. | MIT |
| [`luci-app-ufi-lcd`](luci-app-ufi-lcd/) | LuCI settings page for `ufi-lcd`. | MIT |

The Asterisk side (calls and SMS between a SIP phone and `imsd`) lives in the `ufi-voice` package of msm8916-openwrt,
branch `feat/mifid-volte-imsd`.

## Use

Add the feed to `feeds.conf.default` (or `feeds.conf`) and install what you need:

    src-git ufi https://github.com/naeternitas/openwrt-ufi-feed.git

    ./scripts/feeds update ufi
    ./scripts/feeds install -p ufi imsd ufi-lcd luci-app-ufi-lcd

or, for a local checkout, `src-link ufi /path/to/openwrt-ufi-feed`. Then `make menuconfig` (Utilities, Network) and
`make package/ufi-lcd/compile`.

`ufi-lcd` is a static Go binary. The package installs the one in `ufi-lcd/prebuilt` (checked against its checksum), so
the image build needs no Go. After a change in `ufi-lcd/src` run `sh ufi-lcd/build-prebuilt.sh` (Go 1.24 or newer on your
machine) and commit the new binary with its `SHA256SUMS`.

Do not put `lcd-dashboard`, `lcd-control` or `pwrkey-monitor` in the same image as `ufi-lcd`: they draw on the same
panel. (`ufi-lcd`'s init script switches them off if they are there.)

## Sensitive data

Nothing in this repository is specific to a SIM: no IMSI, phone number, P-CSCF address or password. `imsd` takes its
identity from the SIM and from `/etc/config/imsd`, which stays on the device.
