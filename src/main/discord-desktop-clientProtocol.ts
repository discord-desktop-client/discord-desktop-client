/*
 * discord-desktop-client, a desktop app aiming to give you a snappier Discord Experience
 * Copyright (c) 2025 Vendicated and discord-desktop-client contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { app, protocol } from "electron";

import { handlediscord-desktop-clientAssetsProtocol } from "./userAssets";
import { handlediscord-desktop-clientStaticProtocol } from "./discord-desktop-clientStatic";

app.whenReady().then(() => {
    protocol.handle("discord-desktop-client", async req => {
        const url = new URL(req.url);

        switch (url.hostname) {
            case "assets":
                return handlediscord-desktop-clientAssetsProtocol(url.pathname);
            case "static":
                return handlediscord-desktop-clientStaticProtocol(url.pathname);
            default:
                return new Response(null, { status: 404 });
        }
    });
});

protocol.registerSchemesAsPrivileged([
    {
        scheme: "discord-desktop-client",
        privileges: {
            standard: true,
            secure: true,
            supportFetchAPI: true,
            corsEnabled: true,
            stream: true
        }
    }
]);
