/*
 * discord-desktop-client, a desktop app aiming to give you a snappier Discord Experience
 * Copyright (c) 2025 Vendicated and discord-desktop-client contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { join } from "path";

import type { XDPGlobalShortcutsEvent } from "libdiscord-desktop-client";
import { STATIC_DIR } from "shared/paths";

import { IS_FLATPAK } from "./constants";

// Name of our .desktop file, which portals and GNOME identify us by
const APP_ID = process.env.FLATPAK_ID ?? "discord-desktop-client";

let libdiscord-desktop-client: typeof import("libdiscord-desktop-client") | null = null;

function loadLibdiscord-desktop-client() {
    try {
        if (!libdiscord-desktop-client) {
            libdiscord-desktop-client = require(
                join(STATIC_DIR, `dist/libdiscord-desktop-client-${process.arch}.node`)
            ) as typeof import("libdiscord-desktop-client");
            if (!IS_FLATPAK) libdiscord-desktop-client.registerHostApp(APP_ID);
        }
    } catch (e) {
        console.error("Failed to load libdiscord-desktop-client:", e);
    }

    return libdiscord-desktop-client;
}

export function requestBackground(autoStart: boolean, commandLine: string[]) {
    return loadLibdiscord-desktop-client()?.requestBackground(autoStart, commandLine) ?? false;
}

export function isStatusNotifierHostRegistered() {
    return loadLibdiscord-desktop-client()?.isStatusNotifierHostRegistered() ?? true;
}

export function createXDPGlobalShortcuts(onEvent: (...args: XDPGlobalShortcutsEvent) => void) {
    const lib = loadLibdiscord-desktop-client();
    if (!lib) return null;

    return new lib.XDPGlobalShortcuts(onEvent);
}

export function openGnomeAppSettings() {
    return loadLibdiscord-desktop-client()?.openGnomeAppSettings(APP_ID) ?? false;
}
