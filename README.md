# Icon Launcher

GNOME Shell extension that adds customizable icons to the top bar. Each icon runs a command when clicked.

![Icons in the top bar](.github/screen.png)

Install it from [GNOME Extensions](https://extensions.gnome.org/extension/9134/icon-launcher/) or build it from source.

## Settings

Add as many icons as you need, each with its own image, command, size and position. Without a command, an icon opens the app grid.

![Extension preferences](.github/settings.png)

## Development

Building requires `make`, `gettext` and `gnome-extensions` (part of GNOME Shell).

```bash
make install    # Build and install; log out and back in to load it
make enable     # Enable the extension
make disable    # Disable the extension
make uninstall  # Remove the extension
make build      # Create the .zip package
make clean      # Delete the .zip package
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for code style and translations.

## License

[MIT](LICENSE)
