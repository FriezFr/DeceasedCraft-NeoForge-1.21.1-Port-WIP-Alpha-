
let sugarFoods = [
    'chovys_apocalypse_mod:porpsi',
	'chovys_apocalypse_mod:coke',
	'chovys_apocalypse_mod:orange_juice',
	'chovys_apocalypse_mod:grape_juice',
	'chovys_apocalypse_mod:apple_juice',
	'chovys_apocalypse_mod:peach_juice',
	'chovys_apocalypse_mod:large_soda',
	'chovys_apocalypse_mod:energy_drink',
	'chovys_apocalypse_mod:beer',
	'chovys_apocalypse_mod:nonalcoholic_beer',
	'chovys_apocalypse_mod:vodka',
	'chovys_apocalypse_mod:orangejuicebox',
	'chovys_apocalypse_mod:grapejuicebox',
	'chovys_apocalypse_mod:applejuicebox',
	'chovys_apocalypse_mod:peachjuicebox',
]

let grainFoods = [
    'chovys_apocalypse_mod:cereal',
	'chovys_apocalypse_mod:beer',
	'chovys_apocalypse_mod:nonalcoholic_beer',
	'chovys_apocalypse_mod:vodka'
]

let fruitFoods = [
   'chovys_apocalypse_mod:open_canned_melon',
	'chovys_apocalypse_mod:orange_juice',
	'chovys_apocalypse_mod:grape_juice',
	'chovys_apocalypse_mod:apple_juice',
	'chovys_apocalypse_mod:peach_juice',
	'chovys_apocalypse_mod:orangejuicebox',
	'chovys_apocalypse_mod:grapejuicebox',
	'chovys_apocalypse_mod:applejuicebox',
	'chovys_apocalypse_mod:peachjuicebox',
]

let proteinFoods = [
    'chovys_apocalypse_mod:chips',
	'chovys_apocalypse_mod:open_canned_fish',
	'chovys_apocalypse_mod:open_canned_pork',
	'chovys_apocalypse_mod:open_canned_rabbit_soup',
	'chovys_apocalypse_mod:cooked_canned_pork',
	'chovys_apocalypse_mod:cooked_caned_fish',
	'chovys_apocalypse_mod:cooked_canned_rabit_soup'
]

let vegetableFoods = [
	'chovys_apocalypse_mod:open_canned_carrot',
	'chovys_apocalypse_mod:open_canned_beetroot',
	'chovys_apocalypse_mod:open_canned_tomatos'
]

ServerEvents.tags('item', event => {
	sugarFoods.forEach((food) => {
		event.add('diet:sugars', food)
    });
	
	grainFoods.forEach((food) => {
		event.add('diet:grains', food)
    });

	fruitFoods.forEach((food) => {
		event.add('diet:fruits', food)
    });

	proteinFoods.forEach((food) => {
		event.add('diet:proteins', food)
    });

	vegetableFoods.forEach((food) => {
		event.add('diet:vegetables', food)
    });
})