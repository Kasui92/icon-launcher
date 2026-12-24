# Icon Launcher

Add customizable icons to the top bar that execute a command when clicked.

![Screen Example](/.github/screen.png)

It can be useful for opening alternative launchers (such as `rofi`, `wofi`, `walker`, etc.) or triggering utility commands. It’s highly customizable.

## Installation

Install it from [GNOME Extensions](https://extensions.gnome.org/extension/9134/icon-launcher/), or build it yourself:

```bash
git clone https://github.com/Kasui92/icon-launcher.git
cd icon-launcher
make install
```

Building requires `gnome-extensions` (part of GNOME Shell) and `gettext`.

## Configuration

Open extension preferences to add or remove icons. Each one has its own:

- Command to execute
- Icon (PNG or SVG file)
- Icon size
- Icon position (left/center/right)
- Icon location (0-100)
- Icon margin (left/right)

By default, clicking an icon opens the GNOME app grid.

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
