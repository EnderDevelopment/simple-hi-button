import { system } from "@minecraft/server";

system.afterEvents.scriptEventReceive.subscribe((ev) => {
  if (ev.id !== "say_hi:press") return;
  const player = ev.sourceEntity;
  if (!player || player.typeId !== "minecraft:player") return;
  player.onScreenDisplay.setActionBar("Hi there! 👋");
});
