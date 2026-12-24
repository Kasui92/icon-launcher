UUID = icon-launcher@omakasui.org
PACKAGE = $(UUID).shell-extension.zip
POT_FILE = po/$(UUID).pot
PO_FILES = $(wildcard po/*.po)

.PHONY: build
build:
	@gnome-extensions pack --force --extra-source=icon.png --extra-source=launcherSettings.js
	@echo "✓ Created $(PACKAGE)"

.PHONY: install
install: build
	@gnome-extensions install --force $(PACKAGE)
	@echo "✓ Installed. Log out and back in, then: make enable"

.PHONY: uninstall
uninstall:
	@gnome-extensions uninstall $(UUID)
	@echo "✓ Uninstalled"

.PHONY: enable
enable:
	@gnome-extensions enable $(UUID)

.PHONY: disable
disable:
	@gnome-extensions disable $(UUID)

.PHONY: pot
pot:
	@xgettext --from-code=UTF-8 --package-name="Icon Launcher" --output=$(POT_FILE) *.js
	@echo "✓ Updated $(POT_FILE)"

.PHONY: update-po
update-po: pot
	@for po in $(PO_FILES); do \
		msgmerge --quiet --update --backup=none $$po $(POT_FILE); \
	done
	@echo "✓ Updated translations"

.PHONY: clean
clean:
	@rm -f $(PACKAGE)
	@echo "✓ Cleaned"
