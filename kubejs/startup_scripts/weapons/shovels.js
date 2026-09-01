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
	safeModify(event, 'minecraft:wooden_shovel', item => { 
		replaceAttribute("generic.attack_damage", 3.0, item)
		replaceAttribute("generic.attack_speed", -3.4, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(59.0)
	})
	safeModify(event, 'minecraft:stone_shovel', item => { 
		replaceAttribute("generic.attack_damage", 4.0, item)
		replaceAttribute("generic.attack_speed", -3.1, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(131.0)
	})
	safeModify(event, 'create_sa:copper_shovel', item => { 
		replaceAttribute("generic.attack_damage", 5.0, item)
		replaceAttribute("generic.attack_speed", -3.1, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(164.0)
	})
	safeModify(event, 'create_sa:zinc_shovel', item => { 
		replaceAttribute("generic.attack_damage", 4.0, item)
		replaceAttribute("generic.attack_speed", -3.0, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(243.0)
	})
	safeModify(event, 'create_sa:brass_shovel', item => { 
		replaceAttribute("generic.attack_damage", 5.0, item)
		replaceAttribute("generic.attack_speed", -2.7, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(450.0)
	})
	safeModify(event, 'minecraft:iron_shovel', item => { 
		replaceAttribute("generic.attack_damage", 6.0, item)
		replaceAttribute("generic.attack_speed", -3.1, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(512.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:construction_shovel', item => { 
		replaceAttribute("generic.attack_damage", 5.0, item)
		replaceAttribute("generic.attack_speed", -2.9, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(512.0)
	})
	safeModify(event, 'immersiveengineering:shovel_steel', item => { 
		replaceAttribute("generic.attack_damage", 6.0, item)
		replaceAttribute("generic.attack_speed", -2.9, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(641.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:snow_shovel', item => { 
		replaceAttribute("generic.attack_damage", 7.0, item)
		replaceAttribute("generic.attack_speed", -3.1, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(641.0)
	})
	safeModify(event, 'minecraft:diamond_shovel', item => { 
		replaceAttribute("generic.attack_damage", 6.0, item)
		replaceAttribute("generic.attack_speed", -2.9, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(1561.0)
	})
	safeModify(event, 'create_sa:blazing_shovel', item => { 
		replaceAttribute("generic.attack_damage", 5.5, item)
		replaceAttribute("generic.attack_speed", -2.9, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(450.0)
	})
	safeModify(event, 'create_sa:rose_quartz_shovel', item => { 
		replaceAttribute("generic.attack_damage", 6.0, item)
		replaceAttribute("generic.attack_speed", -2.8, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(1644.0)
	})
	safeModify(event, 'minecraft:netherite_shovel', item => { 
		replaceAttribute("generic.attack_damage", 7.0, item)
		replaceAttribute("generic.attack_speed", -2.9, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(2031.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:military_shovel', item => { 
		replaceAttribute("generic.attack_damage", 8.0, item)
		replaceAttribute("generic.attack_speed", -2.7, item)
		replaceAttribute("apoc_patches:headshot", 1.5, item)
		item.setMaxDamage(2451.0)
	})

})