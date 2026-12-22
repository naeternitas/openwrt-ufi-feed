# SPDX-License-Identifier: MIT
#
# ufi-lcd: dashboards, call screen and SMS pop-ups for the 128x128 panel of the HM-MIFIB-V18 and similar UFI sticks.
#
# The daemon is a static Go binary. The package installs the one in prebuilt/ (checked against SHA256SUMS), so the
# image build needs no Go. src/ is the source of that binary; sh build-prebuilt.sh rebuilds it after a change.

include $(TOPDIR)/rules.mk

PKG_NAME:=ufi-lcd
PKG_VERSION:=1.1.0
PKG_RELEASE:=2

PKG_LICENSE:=MIT
PKG_LICENSE_FILES:=src/LICENSE.kstick-router
PKG_MAINTAINER:=naeternitas <naeternitas@gmail.com>

include $(INCLUDE_DIR)/package.mk

define Package/ufi-lcd
  SECTION:=utils
  CATEGORY:=Utilities
  TITLE:=LCD dashboards, call screen and SMS pop-ups for UFI sticks
  URL:=https://github.com/naeternitas/openwrt-ufi-feed
  DEPENDS:=@aarch64 +uci +iw +modemmanager
  PKGARCH:=aarch64
endef

define Package/ufi-lcd/description
  A daemon for the 128x128 ST7735 panel: ten dashboards (clock, mobile network, phone, addresses and power, system,
  Wi-Fi QR code, air quality, cell tower, LTE signal, GPS), the boot animation, the incoming and active call screen
  and a pop-up for a new SMS (received from imsd). Light, dark and automatic themes. It replaces the stock
  lcd-dashboard, lcd-control and pwrkey-monitor, which should not be in the image next to it.
endef

define Package/ufi-lcd/conffiles
/etc/config/ufi-lcd
endef

define Build/Prepare
	mkdir -p $(PKG_BUILD_DIR)
endef

define Build/Compile
	cd $(CURDIR)/prebuilt && sha256sum -c SHA256SUMS
endef

define Package/ufi-lcd/install
	$(INSTALL_DIR) $(1)/usr/sbin
	$(INSTALL_BIN) ./prebuilt/ufi-lcd-aarch64 $(1)/usr/sbin/ufi-lcd
	$(CP) ./files/* $(1)/
endef

$(eval $(call BuildPackage,ufi-lcd))
