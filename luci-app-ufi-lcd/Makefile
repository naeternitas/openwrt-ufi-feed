# SPDX-License-Identifier: MIT

include $(TOPDIR)/rules.mk

LUCI_TITLE:=LuCI support for the UFI LCD panel
LUCI_DESCRIPTION:=Settings page for ufi-lcd: theme (light, dark, automatic), brightness, sleep, dashboards, start page, panel wiring and GPS.
LUCI_PKGARCH:=all
LUCI_DEPENDS:=+ufi-lcd

PKG_VERSION:=1.1.0
PKG_RELEASE:=1
PKG_LICENSE:=MIT

include $(TOPDIR)/feeds/luci/luci.mk

# call BuildPackage - OpenWrt buildroot signature
