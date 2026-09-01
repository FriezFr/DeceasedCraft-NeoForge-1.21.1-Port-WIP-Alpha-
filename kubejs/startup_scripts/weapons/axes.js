function replaceAttribute(attributeString, value, item) {
	if (attributeString === "generic.attack_damage" || attributeString === "minecraft:generic.attack_damage") {
		item.attackDamage = value;
	} else if (attributeString === "generic.attack_speed" || attributeString === "minecraft:generic.attack_speed") {
		item.attackSpeed = value;
	}
}

function safeModify(event, id, fn) {
	if (Item.exists(id)) {
		event.modify(id, fn);
	}
}

ItemEvents.modification(event => {
	safeModify(event, 'minecraft:wooden_axe', item => { 
		replaceAttribute("generic.attack_damage", 5.0, item)
		replaceAttribute("generic.attack_speed", -3.2, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(61.0)
	})
	safeModify(event, 'minecraft:stone_axe', item => { 
		replaceAttribute("generic.attack_damage", 7.0, item)
		replaceAttribute("generic.attack_speed", -3.2, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(131.0)
	})
	safeModify(event, 'create_sa:zinc_axe', item => { 
		replaceAttribute("generic.attack_damage", 7.0, item)
		replaceAttribute("generic.attack_speed", -3.2, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(161.0)
	})
	safeModify(event, 'create_sa:copper_axe', item => { 
		replaceAttribute("generic.attack_damage", 8.0, item)
		replaceAttribute("generic.attack_speed", -3.2, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(161.0)
	})
	safeModify(event, 'minecraft:iron_axe', item => { 
		replaceAttribute("generic.attack_damage", 9.0, item)
		replaceAttribute("generic.attack_speed", -3.2, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(250.0)
	})
	safeModify(event, 'create_sa:brass_axe', item => { 
		replaceAttribute("generic.attack_damage", 9.0, item)
		replaceAttribute("generic.attack_speed", -3.1, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(324.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:hand_axe', item => { 
		replaceAttribute("generic.attack_damage", 11.0, item)
		replaceAttribute("generic.attack_speed", -3.2, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(324.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:survival_axe', item => { 
		replaceAttribute("generic.attack_damage", 8.5, item)
		replaceAttribute("generic.attack_speed", -2.9, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(324.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:tourist_axe', item => { 
		replaceAttribute("generic.attack_damage", 7.5, item)
		replaceAttribute("generic.attack_speed", -2.9, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(392.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:ice_axe', item => { 
		replaceAttribute("generic.attack_damage", 7.0, item)
		replaceAttribute("generic.attack_speed", -2.8, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(612.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:gardening_axe', item => { 
		replaceAttribute("generic.attack_damage", 7.0, item)
		replaceAttribute("generic.attack_speed", -2.6, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(463.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:construction_axe', item => { 
		replaceAttribute("generic.attack_damage", 9.0, item)
		replaceAttribute("generic.attack_speed", -2.8, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(463.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:fire_axe', item => { 
		replaceAttribute("generic.attack_damage", 13.0, item)
		replaceAttribute("generic.attack_speed", -3.2, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(894.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:emergency_axe', item => { 
		replaceAttribute("generic.attack_damage", 10.0, item)
		replaceAttribute("generic.attack_speed", -2.8, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(894.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:wooden_fire_axe', item => { 
		replaceAttribute("generic.attack_damage", 9.0, item)
		replaceAttribute("generic.attack_speed", -2.6, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(894.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:lumber_jack_axe', item => { 
		replaceAttribute("generic.attack_damage", 11.0, item)
		replaceAttribute("generic.attack_speed", -3.0, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(624.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:red_lumberjack_axe', item => { 
		replaceAttribute("generic.attack_damage", 11.0, item)
		replaceAttribute("generic.attack_speed", -3.0, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(624.0)
	})
	safeModify(event, 'immersiveengineering:axe_steel', item => { 
		replaceAttribute("generic.attack_damage", 11.0, item)
		replaceAttribute("generic.attack_speed", -3.0, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(894.0)
	})
	safeModify(event, 'minecraft:diamond_axe', item => { 
		replaceAttribute("generic.attack_damage", 13.0, item)
		replaceAttribute("generic.attack_speed", -3.0, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(1241.0)
	})
	safeModify(event, 'create_sa:rose_quartz_axe', item => { 
		replaceAttribute("generic.attack_damage", 12.0, item)
		replaceAttribute("generic.attack_speed", -2.8, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(1241.0)
	})
	safeModify(event, 'minecraft:netherite_axe', item => { 
		replaceAttribute("generic.attack_damage", 15.0, item)
		replaceAttribute("generic.attack_speed", -3.1, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(2031.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:combat_axe', item => { 
		replaceAttribute("generic.attack_damage", 17.0, item)
		replaceAttribute("generic.attack_speed", -2.9, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(2651.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:electrical_combat_axe', item => { 
		replaceAttribute("generic.attack_damage", 18.0, item)
		replaceAttribute("generic.attack_speed", -2.8, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(2885.0)
	})

})