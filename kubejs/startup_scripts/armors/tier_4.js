function replaceAttribute(attributeString, boost, item) {
	// Attributes in KubeJS 7 are managed via data components
}

function safeModify(event, id, fn) {
	if (Item.exists(id)) {
		event.modify(id, fn);
	}
}

ItemEvents.modification(event => {
	safeModify(event, 'minecraft:netherite_helmet', item => { 
		replaceAttribute("generic.armor", 6.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(407.0)
	})
	safeModify(event, 'minecraft:netherite_chestplate', item => { 
		replaceAttribute("generic.armor", 8.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(592.0)
	})
	safeModify(event, 'minecraft:netherite_leggings', item => { 
		replaceAttribute("generic.armor", 7.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(555.0)
	})
	safeModify(event, 'minecraft:netherite_boots', item => { 
		replaceAttribute("generic.armor", 6.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(481.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:swat_helmet', item => { 
		replaceAttribute("generic.armor", 7.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(607.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:swat_chestplate', item => { 
		replaceAttribute("generic.armor", 9.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(792.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:swat_leggings', item => { 
		replaceAttribute("generic.armor", 8.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(755.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:swat_boots', item => { 
		replaceAttribute("generic.armor", 7.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(681.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:juggernaut_helmet', item => { 
		replaceAttribute("generic.armor", 7.0, item)
		replaceAttribute("generic.armor_toughness", 3.0, item)
		item.setMaxDamage(607.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:juggernaut_chestplate', item => { 
		replaceAttribute("generic.armor", 9.0, item)
		replaceAttribute("generic.armor_toughness", 3.0, item)
		item.setMaxDamage(792.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:juggernaut_leggings', item => { 
		replaceAttribute("generic.armor", 8.0, item)
		replaceAttribute("generic.armor_toughness", 3.0, item)
		item.setMaxDamage(755.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:juggernaut_boots', item => { 
		replaceAttribute("generic.armor", 7.0, item)
		replaceAttribute("generic.armor_toughness", 3.0, item)
		item.setMaxDamage(681.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:swatriotcontrol_helmet', item => { 
		replaceAttribute("generic.armor", 7.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(607.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:swatriotcontrol_chestplate', item => { 
		replaceAttribute("generic.armor", 9.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(792.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:swatriotcontrol_leggings', item => { 
		replaceAttribute("generic.armor", 8.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(755.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:swatriotcontrol_boots', item => { 
		replaceAttribute("generic.armor", 7.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(681.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:spec_ops_helmet', item => { 
		replaceAttribute("generic.armor", 7.0, item)
		replaceAttribute("generic.armor_toughness", 3.0, item)
		item.setMaxDamage(607.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:spec_ops_chestplate', item => { 
		replaceAttribute("generic.armor", 9.0, item)
		replaceAttribute("generic.armor_toughness", 3.0, item)
		item.setMaxDamage(792.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:spec_ops_leggings', item => { 
		replaceAttribute("generic.armor", 8.0, item)
		replaceAttribute("generic.armor_toughness", 3.0, item)
		item.setMaxDamage(755.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:spec_ops_boots', item => { 
		replaceAttribute("generic.armor", 7.0, item)
		replaceAttribute("generic.armor_toughness", 3.0, item)
		item.setMaxDamage(681.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:jet_pilot_helmet', item => { 
		replaceAttribute("generic.armor", 7.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(607.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:jet_pilot_chestplate', item => { 
		replaceAttribute("generic.armor", 9.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(792.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:jet_pilot_leggings', item => { 
		replaceAttribute("generic.armor", 8.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(755.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:jet_pilot_boots', item => { 
		replaceAttribute("generic.armor", 7.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(681.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:bombsquad_helmet', item => { 
		replaceAttribute("generic.armor", 7.0, item)
		replaceAttribute("generic.armor_toughness", 3.0, item)
		item.setMaxDamage(607.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:bombsquad_chestplate', item => { 
		replaceAttribute("generic.armor", 9.0, item)
		replaceAttribute("generic.armor_toughness", 3.0, item)
		item.setMaxDamage(792.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:bombsquad_leggings', item => { 
		replaceAttribute("generic.armor", 8.0, item)
		replaceAttribute("generic.armor_toughness", 3.0, item)
		item.setMaxDamage(755.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:bombsquad_boots', item => { 
		replaceAttribute("generic.armor", 7.0, item)
		replaceAttribute("generic.armor_toughness", 3.0, item)
		item.setMaxDamage(681.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:soldier_helmet', item => { 
		replaceAttribute("generic.armor", 7.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(607.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:soldier_chestplate', item => { 
		replaceAttribute("generic.armor", 9.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(792.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:soldier_leggings', item => { 
		replaceAttribute("generic.armor", 8.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(755.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:soldier_boots', item => { 
		replaceAttribute("generic.armor", 7.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(681.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:pbf_hamstergasmask_helmet', item => { 
		replaceAttribute("generic.armor", 7.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(600.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:pkm_4gasmask_helmet', item => { 
		replaceAttribute("generic.armor", 5.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(500.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:biohazard_helmet', item => { 
		replaceAttribute("generic.armor", 7.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(607.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:biohazard_chestplate', item => { 
		replaceAttribute("generic.armor", 9.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(792.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:biohazard_leggings', item => { 
		replaceAttribute("generic.armor", 8.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(755.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:biohazard_boots', item => { 
		replaceAttribute("generic.armor", 7.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(681.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:contamination_suit_white_helmet', item => { 
		replaceAttribute("generic.armor", 7.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(607.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:contamination_suit_white_chestplate', item => { 
		replaceAttribute("generic.armor", 9.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(792.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:contamination_suit_white_leggings', item => { 
		replaceAttribute("generic.armor", 8.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(755.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:contamination_suit_white_boots', item => { 
		replaceAttribute("generic.armor", 7.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(681.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:contamination_suit_blue_helmet', item => { 
		replaceAttribute("generic.armor", 7.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(607.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:contamination_suit_blue_chestplate', item => { 
		replaceAttribute("generic.armor", 9.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(792.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:contamination_suit_blue_leggings', item => { 
		replaceAttribute("generic.armor", 8.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(755.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:contamination_suit_green_helmet', item => { 
		replaceAttribute("generic.armor", 7.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(607.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:contamination_suit_green_chestplate', item => { 
		replaceAttribute("generic.armor", 9.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(792.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:contamination_suit_green_leggings', item => { 
		replaceAttribute("generic.armor", 8.0, item)
		replaceAttribute("generic.armor_toughness", 2.0, item)
		item.setMaxDamage(755.0)
	})

})