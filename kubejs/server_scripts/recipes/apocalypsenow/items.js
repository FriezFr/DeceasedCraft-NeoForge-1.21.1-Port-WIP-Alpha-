
// Materials
ServerEvents.recipes(event => {
	if (Item.exists('chovys_apocalypse_mod:cloth')) {
		event.remove({ output: 'chovys_apocalypse_mod:cloth' })
		event.shaped('chovys_apocalypse_mod:cloth', [
			' I ',
			'XOX',
			' X '
		], {
			I: '#c:nuggets/iron',
			X: '#minecraft:wool',
			O: 'minecraft:string'
		})
	}

	if (Item.exists('chovys_apocalypse_mod:epmtycan')) {
		event.remove({ output: 'chovys_apocalypse_mod:epmtycan' })
		event.recipes.create.pressing('chovys_apocalypse_mod:epmtycan', '#c:plates/aluminum')
	}
})