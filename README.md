# Tunnelde Application Icons

Tunnelde Application Icons is the collection of optional application icon styles for Tunnelde.
It currently includes **Classic Tunnelde**, which restores the classic application icon for users
who prefer the branding used before the silver icon update. The artwork comes from Tunnelde commit
`00d5abc21709b8eef58bc39b192f5444e873ccf8`, immediately before the silver branding change.

Requires Tunnelde 2.15.0 or later. Install the package from the marketplace, a ZIP archive or a local
folder. Open **Settings → Appearance → Application icon** and choose **Classic Tunnelde**, or
open the plugin details and select the icon there. The selected icon applies to the app window,
system tray, macOS Dock, renderer favicon and in-app branding. Desktop shortcuts and installers
use the icon shipped with Tunnelde. The package also includes the optional **Classic Silver**
palette for compatibility with the Hub's theme package validator.

This package contains no executable code, commands, views or permissions. It does not use Node,
read user files, make network requests or upload data. The four PNG resources are bounded package
assets and are validated by the host before use. Removing or disabling the package restores the
built-in icon while retaining the previous selection for a later reinstall.

## Development

Run `npm ci --ignore-scripts`, `npm run verify` and `npm run package`. The package archive is
published as an immutable `vX.Y.Z` release and registered in the Tunnelde Hub with its SHA-256.
