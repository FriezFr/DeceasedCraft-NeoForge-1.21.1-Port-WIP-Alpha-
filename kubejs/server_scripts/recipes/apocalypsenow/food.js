priority: 1

ServerEvents.recipes(event => {

	// MRE
	if (Item.exists('chovys_apocalypse_mod:mre')) {
		event.remove({output: 'chovys_apocalypse_mod:mre'})
		event.shaped('chovys_apocalypse_mod:mre', [
			' B ', 
			'DAC',
			'AAA'
		  ], {
			A: '#c:plates/plastic', 
			B: '#c:crops/wheat',
			C: 'minecraft:potion',
			D: 'minecraft:cooked_beef'
		  }
		)
	}

	let incomplete_item = ''
	let baseIngredient = 'immersiveengineering:plate_duroplast'

	// Protein Bar
	if (Item.exists('chovys_apocalypse_mod:proteinbar') && Item.exists('deceasedcraft:incomplete_nutrition_bar')) {
		incomplete_item = 'deceasedcraft:incomplete_nutrition_bar'
		event.remove({output: 'chovys_apocalypse_mod:proteinbar'})
		event.recipes.create.sequenced_assembly([
			Item.of('2x chovys_apocalypse_mod:proteinbar')
		], baseIngredient, [
			event.recipes.createDeploying(incomplete_item, [incomplete_item, '#c:berries']),
			event.recipes.createDeploying(incomplete_item, [incomplete_item, '#c:crops/wheat']),
			event.recipes.createDeploying(incomplete_item, [incomplete_item, '#c:seeds']),
			event.recipes.createFilling(incomplete_item, [incomplete_item, Fluid.of('create:honey', 25)]),
			event.recipes.createPressing(incomplete_item, incomplete_item)
		]).transitionalItem(incomplete_item).loops(1)
	}

	// Soda
	if (Item.exists('chovys_apocalypse_mod:soda') && Item.exists('chovys_apocalypse_mod:epmtycan')) {
		incomplete_item = 'deceasedcraft:incomplete_porpsi'
		let canIngredient = 'chovys_apocalypse_mod:epmtycan'
		event.remove({output: 'chovys_apocalypse_mod:soda'})
		event.recipes.create.sequenced_assembly([
			Item.of('chovys_apocalypse_mod:soda')
		], canIngredient, [
			event.recipes.createDeploying(incomplete_item, [incomplete_item, 'minecraft:sugar']),
			event.recipes.createFilling(incomplete_item, [incomplete_item, Fluid.of('minecraft:water', 25)]),
			event.recipes.createPressing(incomplete_item, incomplete_item)
		]).transitionalItem(incomplete_item).loops(1)
	}
	
	// Canned Beef
	if (Item.exists('chovys_apocalypse_mod:cannedbeef') && Item.exists('chovys_apocalypse_mod:epmtycan')) {
		incomplete_item = 'deceasedcraft:incomplete_canned_beetroot'
		let canIngredient = 'chovys_apocalypse_mod:epmtycan'
		event.remove({output: 'chovys_apocalypse_mod:cannedbeef'})
		event.recipes.create.sequenced_assembly([
			Item.of('chovys_apocalypse_mod:cannedbeef')
		], canIngredient, [
			event.recipes.createDeploying(incomplete_item, [incomplete_item, 'minecraft:beef']),
			event.recipes.createPressing(incomplete_item, incomplete_item)
		]).transitionalItem(incomplete_item).loops(1)
	}

	// Canned Potato
	if (Item.exists('chovys_apocalypse_mod:cannedpatato') && Item.exists('chovys_apocalypse_mod:epmtycan')) {
		incomplete_item = 'deceasedcraft:incomplete_canned_carrot'
		let canIngredient = 'chovys_apocalypse_mod:epmtycan'
		event.remove({output: 'chovys_apocalypse_mod:cannedpatato'})
		event.recipes.create.sequenced_assembly([
			Item.of('chovys_apocalypse_mod:cannedpatato')
		], canIngredient, [
			event.recipes.createDeploying(incomplete_item, [incomplete_item, '#c:crops/potato']),
			event.recipes.createPressing(incomplete_item, incomplete_item)
		]).transitionalItem(incomplete_item).loops(1)
	}

	// Canned Salmon
	if (Item.exists('chovys_apocalypse_mod:cannedsalmon') && Item.exists('chovys_apocalypse_mod:epmtycan')) {
		incomplete_item = 'deceasedcraft:incomplete_canned_fish'
		let canIngredient = 'chovys_apocalypse_mod:epmtycan'
		event.remove({output: 'chovys_apocalypse_mod:cannedsalmon'})
		event.recipes.create.sequenced_assembly([
			Item.of('chovys_apocalypse_mod:cannedsalmon')
		], canIngredient, [
			event.recipes.createDeploying(incomplete_item, [incomplete_item, 'minecraft:salmon']),
			event.recipes.createPressing(incomplete_item, incomplete_item)
		]).transitionalItem(incomplete_item).loops(1)
	}
})