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
	safeModify(event, 'chovys_apocalypse_mod:club', item => { 
		replaceAttribute("generic.attack_damage", 4.0, item)
		replaceAttribute("generic.attack_speed", -2.6, item)
		replaceAttribute("apoc_patches:headshot", 2.0, item)
		item.setMaxDamage(230.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:club_with_saw', item => { 
		replaceAttribute("generic.attack_damage", 7.0, item)
		replaceAttribute("generic.attack_speed", -2.7, item)
		replaceAttribute("apoc_patches:headshot", 2.0, item)
		item.setMaxDamage(365.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:nailed_club', item => { 
		replaceAttribute("generic.attack_damage", 6.0, item)
		replaceAttribute("generic.attack_speed", -2.8, item)
		replaceAttribute("apoc_patches:headshot", 2.0, item)
		item.setMaxDamage(324.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:pipe', item => { 
		replaceAttribute("generic.attack_damage", 6.0, item)
		replaceAttribute("generic.attack_speed", -2.8, item)
		replaceAttribute("apoc_patches:headshot", 2.0, item)
		item.setMaxDamage(721.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:pipe_wrench', item => { 
		replaceAttribute("generic.attack_damage", 8.0, item)
		replaceAttribute("generic.attack_speed", -3.0, item)
		replaceAttribute("apoc_patches:headshot", 2.0, item)
		item.setMaxDamage(721.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:mace', item => { 
		replaceAttribute("generic.attack_damage", 7.0, item)
		replaceAttribute("generic.attack_speed", -2.6, item)
		replaceAttribute("apoc_patches:headshot", 2.0, item)
		item.setMaxDamage(1050.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:tatical_mace', item => { 
		replaceAttribute("generic.attack_damage", 10.0, item)
		replaceAttribute("generic.attack_speed", -2.5, item)
		replaceAttribute("apoc_patches:headshot", 2.0, item)
		item.setMaxDamage(1852.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:electrical_tactical_mace', item => { 
		replaceAttribute("generic.attack_damage", 12.0, item)
		replaceAttribute("generic.attack_speed", -2.4, item)
		replaceAttribute("apoc_patches:headshot", 2.0, item)
		item.setMaxDamage(2144.0)
	})

})