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
	safeModify(event, 'chovys_apocalypse_mod:rubber_hammer', item => { 
		replaceAttribute("generic.attack_damage", 4.0, item)
		replaceAttribute("generic.attack_speed", -1.9, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(199.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:hammer', item => { 
		replaceAttribute("generic.attack_damage", 5.0, item)
		replaceAttribute("generic.attack_speed", -2.3, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(451.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:improvised_hammer', item => { 
		replaceAttribute("generic.attack_damage", 4.0, item)
		replaceAttribute("generic.attack_speed", -2.1, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(451.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:premium_hammer', item => { 
		replaceAttribute("generic.attack_damage", 5.0, item)
		replaceAttribute("generic.attack_speed", -2.2, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(546.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:ballpeen_hammer', item => { 
		replaceAttribute("generic.attack_damage", 6.0, item)
		replaceAttribute("generic.attack_speed", -2.2, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(372.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:meat_hammer', item => { 
		replaceAttribute("generic.attack_damage", 9.0, item)
		replaceAttribute("generic.attack_speed", -2.4, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(819.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:sledge_hammer', item => { 
		replaceAttribute("generic.attack_damage", 17.0, item)
		replaceAttribute("generic.attack_speed", -2.9, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(1573.0)
	})

})