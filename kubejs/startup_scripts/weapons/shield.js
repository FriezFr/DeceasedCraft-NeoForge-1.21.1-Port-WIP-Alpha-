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
	safeModify(event, 'minecraft:shield', item => { 
		item.setMaxDamage(80.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:stopsign_shield', item => { 
		item.setMaxDamage(160.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:trash_shield', item => { 
		item.setMaxDamage(160.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:police_shield', item => { 
		item.setMaxDamage(400.0)
	})
	safeModify(event, 'immersiveengineering:shield', item => { 
		item.setMaxDamage(450.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:riot_shield', item => { 
		item.setMaxDamage(600.0)
	})
	safeModify(event, 'chovys_apocalypse_mod:ballistic_shield', item => { 
		item.setMaxDamage(1250.0)
	})
})