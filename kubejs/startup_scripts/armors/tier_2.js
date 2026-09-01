function replaceAttribute(attributeString, boost, item) {
	// Attributes in KubeJS 7 are managed via data components
}

function safeModify(event, id, fn) {
	if (Item.exists(id)) {
		event.modify(id, fn);
	}
}

ItemEvents.modification(event => {
	safeModify(event, 'minecraft:chainmail_helmet', item => { 
		replaceAttribute("generic.armor", 2.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(140.0)
	})
	safeModify(event, 'minecraft:chainmail_chestplate', item => { 
		replaceAttribute("generic.armor", 4.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(210.0)
	})
	safeModify(event, 'minecraft:chainmail_leggings', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(185.0)
	})
	safeModify(event, 'minecraft:chainmail_boots', item => { 
		replaceAttribute("generic.armor", 2.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(150.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:construction_helmet', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(190.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:construction_chestplate', item => { 
		replaceAttribute("generic.armor", 5.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(260.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:construction_leggings', item => { 
		replaceAttribute("generic.armor", 4.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(235.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:construction_boots', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(200.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:police_helmet', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(190.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:police_chestplate', item => { 
		replaceAttribute("generic.armor", 5.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(260.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:police_leggings', item => { 
		replaceAttribute("generic.armor", 4.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(235.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:police_boots', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(200.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:fire_figther_helmet', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(190.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:fire_figther_chestplate', item => { 
		replaceAttribute("generic.armor", 5.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(260.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:fire_figther_leggings', item => { 
		replaceAttribute("generic.armor", 4.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(235.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:fire_figther_boots', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(200.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:yellow_football_armor_helmet', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(190.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:yellow_football_armor_chestplate', item => { 
		replaceAttribute("generic.armor", 5.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(260.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:yellow_football_armor_leggings', item => { 
		replaceAttribute("generic.armor", 4.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(235.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:yellow_football_armor_boots', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(200.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:red_football_armor_helmet', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(190.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:red_football_armor_chestplate', item => { 
		replaceAttribute("generic.armor", 5.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(260.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:red_football_armor_leggings', item => { 
		replaceAttribute("generic.armor", 4.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(235.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:red_football_armor_boots', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(200.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:black_football_armor_helmet', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(190.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:black_football_armor_chestplate', item => { 
		replaceAttribute("generic.armor", 5.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(260.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:black_football_armor_leggings', item => { 
		replaceAttribute("generic.armor", 4.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(235.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:black_football_armor_boots', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(200.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:blue_football_armor_helmet', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(190.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:blue_football_armor_chestplate', item => { 
		replaceAttribute("generic.armor", 5.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(260.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:blue_football_armor_leggings', item => { 
		replaceAttribute("generic.armor", 4.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(235.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:blue_football_armor_boots', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(200.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:army_helmet', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(190.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:army_chestplate', item => { 
		replaceAttribute("generic.armor", 5.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(260.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:army_leggings', item => { 
		replaceAttribute("generic.armor", 4.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(235.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:army_boots', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(200.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:royal_canada_police_officer_helmet', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(190.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:royal_canada_police_officer_chestplate', item => { 
		replaceAttribute("generic.armor", 5.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(260.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:royal_canada_police_officer_leggings', item => { 
		replaceAttribute("generic.armor", 4.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(235.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:royal_canada_police_officer_boots', item => { 
		replaceAttribute("generic.armor", 3.0, item)
		replaceAttribute("generic.armor_toughness", 0.0, item)
		item.setMaxDamage(200.0)
	})

})