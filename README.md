# Legacy Application Icons

Restore the classic Tunnelde application icon for users who prefer the branding used before
the silver icon update. The artwork is copied from Tunnelde commit `7668f001^`, the revision
immediately before the silver branding change.

Install this declarative theme package from the Tunnelde marketplace, a ZIP archive or a local
folder. Open **Settings → Appearance → Application icon** and choose **Classic Tunnelde**, or
open the plugin details and select the icon there. The selected icon applies to the app window,
system tray, macOS Dock, renderer favicon and in-app branding. The optional **Classic Silver**
palette is provided for users who want the matching older appearance.

This package contains no executable code, commands, views or permissions. It does not use Node,
read user files, make network requests or upload data. The four PNG resources are bounded package
assets and are validated by the host before use. Removing or disabling the package restores the
built-in icon while retaining the previous selection for a later reinstall.

## Development

Run `npm ci --ignore-scripts`, `npm run verify` and `npm run package`. The package archive is
published as an immutable `vX.Y.Z` release and registered in the Tunnelde Hub with its SHA-256.
