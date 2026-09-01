function replaceAttribute(attributeString, boost, item) {
	// Attributes in KubeJS 7 are managed via data components
}

function safeModify(event, id, fn) {
	if (Item.exists(id)) {
		event.modify(id, fn);
	}
}

ItemEvents.modification(event => {
	safeModify(event, 'minecraft:leather_helmet', item => { 
		replaceAttribute("generic.armor", 1.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(55.0)
	})
	safeModify(event, 'minecraft:leather_chestplate', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(80.0)
	})
	safeModify(event, 'minecraft:leather_leggings', item => { 
		replaceAttribute("generic.armor", 2.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(75.0)
	})
	safeModify(event, 'minecraft:leather_boots', item => { 
		replaceAttribute("generic.armor", 1.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(65.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:red_fighting_helmet', item => { 
		replaceAttribute("generic.armor", 2.0, item)
		replaceAttribute("generic.armor_toughness", 1.0, item)
		item.setMaxDamage(70.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:red_fighting_chestplate', item => { 
		replaceAttribute("generic.armor", 4.0, item)
		replaceAttribute("generic.armor_toughness", 1.0, item)
		item.setMaxDamage(120.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:red_fighting_leggings', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 1.0, item)
		item.setMaxDamage(105.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:blue_fighting_helmet', item => { 
		replaceAttribute("generic.armor", 2.0, item)
		replaceAttribute("generic.armor_toughness", 1.0, item)
		item.setMaxDamage(70.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:blue_fighting_chestplate', item => { 
		replaceAttribute("generic.armor", 4.0, item)
		replaceAttribute("generic.armor_toughness", 1.0, item)
		item.setMaxDamage(120.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:blue_fighting_leggings', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 1.0, item)
		item.setMaxDamage(105.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:nurse_helmet', item => { 
		replaceAttribute("generic.armor", 2.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(70.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:nurse_chestplate', item => { 
		replaceAttribute("generic.armor", 4.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(120.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:nurse_leggings', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(105.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:nurse_boots', item => { 
		replaceAttribute("generic.armor", 2.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(80.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:desertghillie_helmet', item => { 
		replaceAttribute("generic.armor", 2.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(70.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:desertghillie_chestplate', item => { 
		replaceAttribute("generic.armor", 4.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(120.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:desertghillie_leggings', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(105.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:desertghillie_boots', item => { 
		replaceAttribute("generic.armor", 2.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(80.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:snowghillie_helmet', item => { 
		replaceAttribute("generic.armor", 2.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(70.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:snowghillie_chestplate', item => { 
		replaceAttribute("generic.armor", 4.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(120.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:snowghillie_leggings', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(105.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:snowghillie_boots', item => { 
		replaceAttribute("generic.armor", 2.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(80.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:ghilliesuit_helmet', item => { 
		replaceAttribute("generic.armor", 2.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(70.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:ghilliesuit_chestplate', item => { 
		replaceAttribute("generic.armor", 4.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(120.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:ghilliesuit_leggings', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(105.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:ghilliesuit_boots', item => { 
		replaceAttribute("generic.armor", 2.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(80.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:anarchy_helmet', item => { 
		replaceAttribute("generic.armor", 2.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(55.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:anarchy_chestplate', item => { 
		replaceAttribute("generic.armor", 4.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(80.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:anarchy_leggings', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(75.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:anarchy_boots', item => { 
		replaceAttribute("generic.armor", 2.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(65.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:forestguard_helmet', item => { 
		replaceAttribute("generic.armor", 2.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(70.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:forestguard_chestplate', item => { 
		replaceAttribute("generic.armor", 4.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(120.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:forestguard_leggings', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(105.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:forestguard_boots', item => { 
		replaceAttribute("generic.armor", 2.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(80.0)
	})
	safeModify(event, 'minecraft:iron_helmet', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(70.0)
	})
	safeModify(event, 'minecraft:iron_chestplate', item => { 
		replaceAttribute("generic.armor", 5.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(120.0)
	})
	safeModify(event, 'minecraft:iron_leggings', item => { 
		replaceAttribute("generic.armor", 4.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(105.0)
	})
	safeModify(event, 'minecraft:iron_boots', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(80.0)
	})
	safeModify(event, 'create_sa:copper_helmet', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(70.0)
	})
	safeModify(event, 'create_sa:copper_chestplate', item => { 
		replaceAttribute("generic.armor", 5.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(120.0)
	})
	safeModify(event, 'create_sa:copper_leggings', item => { 
		replaceAttribute("generic.armor", 4.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(105.0)
	})
	safeModify(event, 'create_sa:copper_boots', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(80.0)
	})
	safeModify(event, 'create_sa:zinc_helmet', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(70.0)
	})
	safeModify(event, 'create_sa:zinc_chestplate', item => { 
		replaceAttribute("generic.armor", 5.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(120.0)
	})
	safeModify(event, 'create_sa:zinc_leggings', item => { 
		replaceAttribute("generic.armor", 4.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(105.0)
	})
	safeModify(event, 'create_sa:zinc_boots', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(80.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:hunting_chestplate', item => { 
		replaceAttribute("generic.armor", 5.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(120.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:hunting_helmet', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(70.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:life_jacket_bullet_helmet_chestplate', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(120.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:sheriff_helmet', item => { 
		replaceAttribute("generic.armor", 2.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(70.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:cowboy_hat_helmet', item => { 
		replaceAttribute("generic.armor", 2.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(70.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:old_west_hat_helmet', item => { 
		replaceAttribute("generic.armor", 2.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(70.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:jasonmask_helmet', item => { 
		replaceAttribute("generic.armor", 2.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(120.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:welding_mask_helmet', item => { 
		replaceAttribute("generic.armor", 2.0, item)
		replaceAttribute("generic.armor_toughness", 0.5, item)
		item.setMaxDamage(430.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:balaclava_helmet', item => { 
		replaceAttribute("generic.armor", 1.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(70.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:white_balaclava_helmet', item => { 
		replaceAttribute("generic.armor", 1.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(70.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:red_balaclava_helmet', item => { 
		replaceAttribute("generic.armor", 1.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(70.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:blue_balaclava_helmet', item => { 
		replaceAttribute("generic.armor", 1.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(70.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:green_balaclava_helmet', item => { 
		replaceAttribute("generic.armor", 1.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(70.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:forest_camo_balaclava_helmet', item => { 
		replaceAttribute("generic.armor", 1.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(70.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:snow_camo_balaclava_helmet', item => { 
		replaceAttribute("generic.armor", 1.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(70.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:urbancamobalaclava_helmet', item => { 
		replaceAttribute("generic.armor", 1.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(70.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:desert_camo_balaclava_helmet', item => { 
		replaceAttribute("generic.armor", 1.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(70.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:pink_balaclava_helmet', item => { 
		replaceAttribute("generic.armor", 1.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(70.0)
	})

})