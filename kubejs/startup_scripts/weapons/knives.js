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
	safeModify(event, 'chovys_apocalypse_mod:bread_knife', item => { 
		replaceAttribute("generic.attack_damage", 2.0, item)
		replaceAttribute("generic.attack_speed", -2.4, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(123.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:cutter_knife', item => { 
		replaceAttribute("generic.attack_damage", 2.0, item)
		replaceAttribute("generic.attack_speed", -1.5, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(123.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:shiv', item => { 
		replaceAttribute("generic.attack_damage", 3.0, item)
		replaceAttribute("generic.attack_speed", -1.6, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(118.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:scalpel', item => { 
		replaceAttribute("generic.attack_damage", 2.0, item)
		replaceAttribute("generic.attack_speed", -1.7999999999999998, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(160.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:switch_knife', item => { 
		replaceAttribute("generic.attack_damage", 4.5, item)
		replaceAttribute("generic.attack_speed", -2.0, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(267.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:knife', item => { 
		replaceAttribute("generic.attack_damage", 4.0, item)
		replaceAttribute("generic.attack_speed", -1.7999999999999998, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(212.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:chefs_knife', item => { 
		replaceAttribute("generic.attack_damage", 5.0, item)
		replaceAttribute("generic.attack_speed", -2.0, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(267.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:kitchen_knife', item => { 
		replaceAttribute("generic.attack_damage", 4.0, item)
		replaceAttribute("generic.attack_speed", -2.0, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(380.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:hunting_knife', item => { 
		replaceAttribute("generic.attack_damage", 5.5, item)
		replaceAttribute("generic.attack_speed", -2.0, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(212.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:long_knife', item => { 
		replaceAttribute("generic.attack_damage", 4.5, item)
		replaceAttribute("generic.attack_speed", -2.0, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(267.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:expedition_knife', item => { 
		replaceAttribute("generic.attack_damage", 6.0, item)
		replaceAttribute("generic.attack_speed", -2.2, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(345.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:stilettoknife', item => { 
		replaceAttribute("generic.attack_damage", 4.5, item)
		replaceAttribute("generic.attack_speed", -1.5, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(294.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:mk_knife', item => { 
		replaceAttribute("generic.attack_damage", 5.0, item)
		replaceAttribute("generic.attack_speed", -1.7999999999999998, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(294.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:english_punch_knife', item => { 
		replaceAttribute("generic.attack_damage", 3.0, item)
		replaceAttribute("generic.attack_speed", -1.0, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(242.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:combat_survival_knife', item => { 
		replaceAttribute("generic.attack_damage", 5.0, item)
		replaceAttribute("generic.attack_speed", -1.7000000000000002, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(719.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:combat_knife', item => { 
		replaceAttribute("generic.attack_damage", 6.0, item)
		replaceAttribute("generic.attack_speed", -1.9, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(719.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:dagger', item => { 
		replaceAttribute("generic.attack_damage", 5.0, item)
		replaceAttribute("generic.attack_speed", -1.2000000000000002, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(650.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:butterfly_knife', item => { 
		replaceAttribute("generic.attack_damage", 5.0, item)
		replaceAttribute("generic.attack_speed", -1.9, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(940.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:military_knife', item => { 
		replaceAttribute("generic.attack_damage", 8.0, item)
		replaceAttribute("generic.attack_speed", -1.6, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(1221.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:tactical_knife', item => { 
		replaceAttribute("generic.attack_damage", 7.0, item)
		replaceAttribute("generic.attack_speed", -1.4, item)
		replaceAttribute("apoc_patches:headshot", 1.25, item)
		item.setMaxDamage(1221.0)
	})

})