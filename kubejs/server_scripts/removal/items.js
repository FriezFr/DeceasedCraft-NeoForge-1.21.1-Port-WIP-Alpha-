priority: 1

ServerEvents.recipes(event => {
	global.removal.forEach(itemName => {
		if (Item.exists(itemName)) {
			event.remove({output: itemName})
			event.remove({input: itemName})
		}
	})

	event.remove({ id: 'tacz:gunpowder' })
})