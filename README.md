# Simple Hi Button

A Minecraft Bedrock Edition add-on that adds a small extra **Say Hi** button to the top right corner of the HUD. Pressing the button executes a command via `scriptevent`, and a behavior pack script receives it and shows a greeting ("Hi there! 👋") on the player's action bar. The button is built with JSON UI in `hud_screen.json` (the reliable way to trigger commands from HUD elements) and works like a normal extra button: click sound, press feedback, no cheats or experiments required.

## Install

1. Open the packed `.mcaddon` file on your Minecraft Bedrock Edition device to import both packs automatically, or add the two packs (`SimpleHiButton_RP` and `SimpleHiButton_BP`) manually to `com.mojang/development_resource_packs` and `development_behavior_packs`.
2. In your world settings, activate the **Simple Hi Button BP** behavior pack and the **Simple Hi Button RP** resource pack.
3. Make sure the script API (behavior pack script) is active — no additional experiments are needed.

## Use

1. Enter the world. You will see a small "Say Hi" button in the top right corner of the HUD.
2. Press the button (click/tap) — it fires `scriptevent say_hi:press`.
3. The behavior pack script receives the event and displays "Hi there! 👋" on your action bar.
4. To customize the message, edit `SimpleHiButton_BP/scripts/main.js` and change the text passed to `player.onScreenDisplay.setActionBar(...)`.
5. To customize the button text, size or position, edit `SimpleHiButton_RP/ui/hud_screen.json`.

Works on Minecraft Bedrock v1.26.40+ (manifests require `min_engine_version [1, 26, 40]`).

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/7505f893-fb60-49fd-bf46-bb2dc55c7bc0?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=7505f893-fb60-49fd-bf46-bb2dc55c7bc0
