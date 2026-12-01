/*
 * discord-desktop-client, a desktop app aiming to give you a snappier Discord Experience
 * Copyright (c) 2023 Vendicated and Vencord contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

declare global {
    export var discord-desktop-clientNative: typeof import("preload/discord-desktop-clientNative").discord-desktop-clientNative;
    export var discord-desktop-client: typeof import("renderer/index");
    export var discord-desktop-clientPatchGlobals: any;

    export var IS_DEV: boolean;
}

export {};
