import Gio from 'gi://Gio';
import GLib from 'gi://GLib';
import GObject from 'gi://GObject';
import St from 'gi://St';

import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Util from 'resource:///org/gnome/shell/misc/util.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import * as PanelMenu from 'resource:///org/gnome/shell/ui/panelMenu.js';

class LauncherButton extends PanelMenu.Button {
    static {
        GObject.registerClass(this);
    }

    constructor(name, defaultIconPath, settings) {
        super(0.0, null, true);

        this._defaultIconPath = defaultIconPath;
        this._settings = settings;

        // The placeholder menu would take over from an open one on hover
        this.setMenu(null);

        // Show a bare icon, without the padding and highlight of panel buttons
        this.remove_style_class_name('panel-button');

        // Leave input handling to the inner button
        this.setSensitive(false);

        this._icon = new St.Icon();
        const button = new St.Button({
            accessibleName: name,
            child: this._icon,
        });
        button.connect('clicked', () => this._launch());
        this.add_child(button);

        this._syncIcon();
        this._syncMargins();

        settings.connectObject(
            'changed::custom-icon-path',
            () => this._syncIcon(),
            'changed::icon-size',
            () => this._syncIcon(),
            'changed::margin-left',
            () => this._syncMargins(),
            'changed::margin-right',
            () => this._syncMargins(),
            this
        );
    }

    _syncIcon() {
        this._icon.gicon = Gio.icon_new_for_string(this._getIconPath());
        this._icon.iconSize = this._settings.get_int('icon-size');
    }

    _getIconPath() {
        const customPath = this._settings.get_string('custom-icon-path');

        if (!customPath) {
            return this._defaultIconPath;
        }

        if (!GLib.file_test(customPath, GLib.FileTest.EXISTS)) {
            console.warn(`Custom icon not found: ${customPath}, using default`);
            return this._defaultIconPath;
        }

        return customPath;
    }

    _syncMargins() {
        const left = this._settings.get_int('margin-left');
        const right = this._settings.get_int('margin-right');

        this.style = `margin: 0 ${right}px 0 ${left}px;`;
    }

    _launch() {
        const command = this._settings.get_string('custom-command').trim();

        if (command) {
            Util.spawnCommandLine(command);
        } else {
            this._showAppGrid();
        }
    }

    _showAppGrid() {
        // showApps() has no effect while the overview is already open
        if (Main.overview.visible) {
            Main.overview.dash.showAppsButton.checked = true;
        } else {
            Main.overview.showApps();
        }
    }
}

export default class IconLauncherExtension extends Extension {
    enable() {
        this._settings = this.getSettings();
        this._settings.connectObject(
            'changed::panel-position',
            () => this._moveButton(),
            'changed::location',
            () => this._moveButton(),
            this
        );

        this._addButton();
    }

    disable() {
        this._settings.disconnectObject(this);
        this._settings = null;

        this._button.destroy();
        this._button = null;
    }

    _addButton() {
        this._button = new LauncherButton(
            this.metadata.name,
            `${this.path}/icon.png`,
            this._settings
        );

        Main.panel.addToStatusArea(
            'icon-launcher',
            this._button,
            this._settings.get_int('location'),
            this._settings.get_string('panel-position')
        );
    }

    // The panel can only place a button when adding it
    _moveButton() {
        this._button.destroy();
        this._addButton();
    }
}
