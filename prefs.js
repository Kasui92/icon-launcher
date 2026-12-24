import Adw from 'gi://Adw';
import Gio from 'gi://Gio';
import Gtk from 'gi://Gtk';

import {
    ExtensionPreferences,
    gettext as _,
} from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

Gio._promisify(Gtk.FileDialog.prototype, 'open');

const PANEL_POSITIONS = ['left', 'center', 'right'];

export default class IconLauncherPreferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const settings = this.getSettings();

        const page = new Adw.PreferencesPage();
        page.add(createIconGroup(settings));
        page.add(createCommandGroup(settings));
        page.add(createPositionGroup(settings));
        page.add(createResetGroup(settings));
        window.add(page);
    }
}

function createIconGroup(settings) {
    const chooseButton = new Gtk.Button({
        label: _('Choose Icon…'),
        valign: Gtk.Align.CENTER,
    });
    chooseButton.connect('clicked', () => {
        chooseIcon(chooseButton.root, settings);
    });

    const clearButton = createClearButton(
        settings,
        'custom-icon-path',
        _('Clear Custom Icon')
    );

    const iconRow = new Adw.ActionRow({
        title: _('Custom Icon'),
        subtitle: _('PNG or SVG file to use instead of the default icon'),
    });
    iconRow.add_suffix(chooseButton);
    iconRow.add_suffix(clearButton);

    const sizeRow = createSpinRow(settings, 'icon-size', {
        title: _('Icon Size'),
        subtitle: _('Size in pixels'),
    });

    const group = new Adw.PreferencesGroup({
        title: _('Icon'),
        description: _('Customize the icon appearance'),
    });
    group.add(iconRow);
    group.add(sizeRow);

    return group;
}

function createCommandGroup(settings) {
    const clearButton = createClearButton(
        settings,
        'custom-command',
        _('Clear Custom Command')
    );

    const commandRow = new Adw.EntryRow({title: _('Custom Command')});
    commandRow.add_suffix(clearButton);
    settings.bind(
        'custom-command',
        commandRow,
        'text',
        Gio.SettingsBindFlags.DEFAULT
    );

    const group = new Adw.PreferencesGroup({
        title: _('Command'),
        description: _(
            'Command to execute when clicking the icon. Leave empty to open the application grid.'
        ),
    });
    group.add(commandRow);

    return group;
}

function createPositionGroup(settings) {
    const locationRow = createSpinRow(settings, 'location', {
        title: _('Location'),
        subtitle: _(
            'Adjust the icon location within the selected panel position'
        ),
    });

    const leftMarginRow = createSpinRow(settings, 'margin-left', {
        title: _('Left Margin'),
        subtitle: _('Size in pixels'),
    });

    const rightMarginRow = createSpinRow(settings, 'margin-right', {
        title: _('Right Margin'),
        subtitle: _('Size in pixels'),
    });

    const group = new Adw.PreferencesGroup({
        title: _('Position'),
        description: _('Customize the icon position in the top bar'),
    });
    group.add(createPanelPositionRow(settings));
    group.add(locationRow);
    group.add(leftMarginRow);
    group.add(rightMarginRow);

    return group;
}

function createResetGroup(settings) {
    const resetButton = new Gtk.Button({
        label: _('Reset'),
        valign: Gtk.Align.CENTER,
        cssClasses: ['destructive-action'],
    });
    resetButton.connect('clicked', () => {
        for (const key of settings.settingsSchema.list_keys()) {
            settings.reset(key);
        }
    });

    return new Adw.PreferencesGroup({
        title: _('Reset Preferences'),
        description: _('Clear all custom settings and restore default values'),
        headerSuffix: resetButton,
    });
}

function createPanelPositionRow(settings) {
    const row = new Adw.ComboRow({
        title: _('Panel Position'),
        subtitle: _('Choose where the icon appears in the top bar'),
        model: Gtk.StringList.new([_('Left'), _('Center'), _('Right')]),
    });

    const syncSelected = () => {
        const position = settings.get_string('panel-position');
        row.selected = PANEL_POSITIONS.indexOf(position);
    };

    syncSelected();
    settings.connect('changed::panel-position', syncSelected);

    row.connect('notify::selected', () => {
        const position = PANEL_POSITIONS[row.selected];

        if (position !== settings.get_string('panel-position')) {
            settings.set_string('panel-position', position);
        }
    });

    return row;
}

function createSpinRow(settings, key, labels) {
    // The schema describes the limits as ['range', [lower, upper]]
    const range = settings.settingsSchema.get_key(key).get_range();
    const [, [lower, upper]] = range.recursiveUnpack();

    const row = Adw.SpinRow.new_with_range(lower, upper, 1);
    row.set(labels);
    settings.bind(key, row, 'value', Gio.SettingsBindFlags.DEFAULT);

    return row;
}

function createClearButton(settings, key, tooltip) {
    const button = new Gtk.Button({
        iconName: 'edit-clear-symbolic',
        tooltipText: tooltip,
        valign: Gtk.Align.CENTER,
    });
    button.connect('clicked', () => settings.reset(key));

    return button;
}

async function chooseIcon(window, settings) {
    const dialog = new Gtk.FileDialog({
        title: _('Select Icon'),
        defaultFilter: new Gtk.FileFilter({
            name: _('Image Files'),
            mimeTypes: ['image/png', 'image/svg+xml'],
        }),
    });
    let file;

    try {
        file = await dialog.open(window, null);
    } catch (error) {
        if (!error.matches(Gtk.DialogError, Gtk.DialogError.DISMISSED)) {
            console.error(error);
        }

        return;
    }

    settings.set_string('custom-icon-path', file.get_path());
}
