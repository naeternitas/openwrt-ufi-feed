# SPDX-License-Identifier: MIT
#
# ufi-lcd: dashboards, call screen and SMS pop-ups for the 128x128 panel of the HM-MIFIB-V18 and similar UFI sticks.

include $(TOPDIR)/rules.mk

PKG_NAME:=ufi-lcd
PKG_VERSION:=1.1.0
PKG_RELEASE:=1

PKG_LICENSE:=MIT
PKG_LICENSE_FILES:=src/LICENSE.kstick-router
PKG_MAINTAINER:=naeternitas <naeternitas@gmail.com>

PKG_BUILD_DEPENDS:=golang/host
PKG_BUILD_PARALLEL:=1
PKG_BUILD_FLAGS:=no-mips16

GO_PKG:=ufi-lcd
GO_PKG_BUILD_PKG:=ufi-lcd
GO_PKG_INSTALL_BIN_PATH:=/usr/sbin
GO_PKG_LDFLAGS:=-s -w

include $(INCLUDE_DIR)/package.mk
include $(TOPDIR)/feeds/packages/lang/golang/golang-package.mk

define Package/ufi-lcd
  SECTION:=utils
  CATEGORY:=Utilities
  TITLE:=LCD dashboards, call screen and SMS pop-ups for UFI sticks
  URL:=https://github.com/naeternitas/openwrt-ufi-feed
  DEPENDS:=+uci +iw +modemmanager
endef

define Package/ufi-lcd/description
  A Go daemon for the 128x128 ST7735 panel: ten dashboards (clock, mobile network, phone, addresses and power, system,
  Wi-Fi QR code, air quality, cell tower, LTE signal, GPS), the boot animation, the incoming and active call screen
  and a pop-up for a new SMS (received from imsd). Light, dark and automatic themes. It replaces the stock
  lcd-dashboard, lcd-control and pwrkey-monitor, which should not be in the image next to it.
endef

define Package/ufi-lcd/conffiles
/etc/config/ufi-lcd
endef

define Build/Prepare
	mkdir -p $(PKG_BUILD_DIR)
	$(CP) ./src/* $(PKG_BUILD_DIR)/
endef

define Package/ufi-lcd/install
	$(call GoPackage/Package/Install/Bin,$(1))
	$(CP) ./files/* $(1)/
endef

$(eval $(call GoBinPackage,ufi-lcd))
$(eval $(call BuildPackage,ufi-lcd))
