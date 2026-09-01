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
	safeModify(event, 'minecraft:wooden_sword', item => { 
		replaceAttribute("generic.attack_damage", 1.0, item)
		replaceAttribute("generic.attack_speed", -2.7, item)
		replaceAttribute("apoc_patches:headshot", 1.35, item)
		item.setMaxDamage(59.0)
	})
	safeModify(event, 'minecraft:stone_sword', item => { 
		replaceAttribute("generic.attack_damage", 2.0, item)
		replaceAttribute("generic.attack_speed", -2.6, item)
		replaceAttribute("apoc_patches:headshot", 1.35, item)
		item.setMaxDamage(131.0)
	})
	safeModify(event, 'create_sa:zinc_sword', item => { 
		replaceAttribute("generic.attack_damage", 2.0, item)
		replaceAttribute("generic.attack_speed", -2.5, item)
		replaceAttribute("apoc_patches:headshot", 1.35, item)
		item.setMaxDamage(250.0)
	})
	safeModify(event, 'create_sa:copper_sword', item => { 
		replaceAttribute("generic.attack_damage", 3.0, item)
		replaceAttribute("generic.attack_speed", -2.6, item)
		replaceAttribute("apoc_patches:headshot", 1.35, item)
		item.setMaxDamage(131.0)
	})
	safeModify(event, 'create_sa:brass_sword', item => { 
		replaceAttribute("generic.attack_damage", 4.0, item)
		replaceAttribute("generic.attack_speed", -2.3, item)
		replaceAttribute("apoc_patches:headshot", 1.35, item)
		item.setMaxDamage(450.0)
	})
	safeModify(event, 'minecraft:iron_sword', item => { 
		replaceAttribute("generic.attack_damage", 4.0, item)
		replaceAttribute("generic.attack_speed", -2.5, item)
		replaceAttribute("apoc_patches:headshot", 1.35, item)
		item.setMaxDamage(641.0)
	})
	safeModify(event, 'minecraft:diamond_sword', item => { 
		replaceAttribute("generic.attack_damage", 7.0, item)
		replaceAttribute("generic.attack_speed", -2.4, item)
		replaceAttribute("apoc_patches:headshot", 1.35, item)
		item.setMaxDamage(819.0)
	})
	safeModify(event, 'immersiveengineering:sword_steel', item => { 
		replaceAttribute("generic.attack_damage", 7.0, item)
		replaceAttribute("generic.attack_speed", -2.5, item)
		replaceAttribute("apoc_patches:headshot", 1.35, item)
		item.setMaxDamage(1024.0)
	})
	safeModify(event, 'create_sa:rose_quartz_sword', item => { 
		replaceAttribute("generic.attack_damage", 6.0, item)
		replaceAttribute("generic.attack_speed", -1.7999999999999998, item)
		replaceAttribute("apoc_patches:headshot", 1.35, item)
		item.setMaxDamage(1024.0)
	})
	safeModify(event, 'minecraft:netherite_sword', item => { 
		replaceAttribute("generic.attack_damage", 8.0, item)
		replaceAttribute("generic.attack_speed", -2.4, item)
		replaceAttribute("apoc_patches:headshot", 1.35, item)
		item.setMaxDamage(1651.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:tactical_sword', item => { 
		replaceAttribute("generic.attack_damage", 11.0, item)
		replaceAttribute("generic.attack_speed", -2.2, item)
		replaceAttribute("apoc_patches:headshot", 1.35, item)
		item.setMaxDamage(2142.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:tactical_saber', item => { 
		replaceAttribute("generic.attack_damage", 10.0, item)
		replaceAttribute("generic.attack_speed", -2.0, item)
		replaceAttribute("apoc_patches:headshot", 1.35, item)
		item.setMaxDamage(2142.0)
	})

})