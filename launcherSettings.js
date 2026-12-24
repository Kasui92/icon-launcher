import Gio from 'gi://Gio';

export const DEFAULT_LAUNCHER = 'default';

const SCHEMA_ID = 'org.gnome.shell.extensions.icon-launcher.launcher';
const LAUNCHERS_PATH = '/org/gnome/shell/extensions/icon-launcher/launchers/';

export function getLauncherSettings(extension, id) {
    if (id === DEFAULT_LAUNCHER) {
        return extension.getSettings();
    }

    // getSettings() only supports schemas with a fixed path
    const schemaSource = Gio.SettingsSchemaSource.new_from_directory(
        extension.dir.get_child('schemas').get_path(),
        Gio.SettingsSchemaSource.get_default(),
        false
    );

    return new Gio.Settings({
        settingsSchema: schemaSource.lookup(SCHEMA_ID, false),
        path: `${LAUNCHERS_PATH}${id}/`,
    });
}
