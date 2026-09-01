// priority: 0
console.info('Loaded gasmask_logics.js')

PlayerEvents.loggedIn(event => {
	TickEquipment(event);
})

EntityEvents.death(event => {
	if (event.entity.isPlayer())
	{
		event.entity.player.data.resetFlag = true;
	}
})

PlayerEvents.tick(event => {
	if (event.player.data.resetFlag == true && event.player.isAlive())
	{
		event.player.data.resetFlag = false;
		TickEquipment(event);
	}
});

ItemEvents.rightClicked(event => {
	if (event.item.id == "chovys_apocalypse_mod:breathingfiltermodule")
	{
		if (event.player.headArmorItem.id == "chovys_apocalypse_mod:gasmask_helmet" ||
			event.player.headArmorItem.id == "chovys_apocalypse_mod:pkm_4gasmask_helmet" ||
			event.player.headArmorItem.id == "chovys_apocalypse_mod:pbf_hamstergasmask_helmet" ||
			event.player.headArmorItem.id == "chovys_apocalypse_mod:soldier_helmet")
		{
			event.player.headArmorItem.nbt.Damage = 0;
			event.item.count--;
		}
	}
})

function TickEquipment(event) {
	let srv = event.server || Utils.server;
	if (srv) {
		srv.scheduleInTicks(100, (callback) => {	
			if (event.entity && event.entity.block && event.entity.block.biomeId == "biomesoplenty:wasteland")
			{
				if (event.player.headArmorItem.id == "chovys_apocalypse_mod:gasmask_helmet" ||
					event.player.headArmorItem.id == "chovys_apocalypse_mod:pkm_4gasmask_helmet" ||
					event.player.headArmorItem.id == "chovys_apocalypse_mod:pbf_hamstergasmask_helmet" ||
					event.player.headArmorItem.id == "chovys_apocalypse_mod:soldier_helmet")
				{
					event.player.damageEquipment(EquipmentSlot.HEAD, 1);
				}
			}
			callback.reschedule();
		});
	}
}
