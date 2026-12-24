# Icon Launcher

Add a customizable icon to the topbar that executes a command when clicked.

<div style="text-align: center">

![Screen Example](/.github/screen.png)

</div>

It can be useful for opening alternative launchers (such as `rofi`, `wofi`, `walker`, etc.) or triggering utility commands. It’s highly customizable.

## Installation

- Download from the [Gnome Extension Website](https://extensions.gnome.org/extension/9134/icon-launcher/)
- Built by yourself:

```bash
git clone https://github.com/Kasui92/icon-launcher.git
cd icon-launcher
make install
```

Building requires `gnome-extensions` (part of GNOME Shell) and `gettext`.

## Configuration

Open extension preferences to customize:

- Command to execute
- Icon (PNG or SVG file)
- Icon size
- Icon position (left/center/right)
- Icon location (0-100)
- Icon margin (left/right)

By default, clicking the icon opens the GNOME app grid.

## Development

```bash
make build      # Create the .zip package
make install    # Build and install; log out and back in to load it
make enable     # Enable the extension
make disable    # Disable the extension
make uninstall  # Remove the extension
make clean      # Delete the .zip package
```

## License

MIT License - see [LICENSE](LICENSE) file for details.
