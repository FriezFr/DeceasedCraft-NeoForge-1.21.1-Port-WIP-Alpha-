let foodOverride = {
	'minecraft:rotten_flesh': [1, 0.1],
	'minecraft:spider_eye': [1, 0.1],
	'minecraft:poisonous_potato': [1, 0.1],
	'minecraft:pufferfish': [1, 0.1],
	'minecraft:golden_carrot': [3, 0.5],
	'minecraft:golden_apple': [4, 0.5],
	'minecraft:enchanted_golden_apple': [4, 0.5],
	'minecraft:melon_slice': [1, 0.1],
	'minecraft:sweet_berries': [1, 0.1],
	'minecraft:glow_berries': [1, 0.1],
	'minecraft:honey_bottle': [2, 0.2],
	'minecraft:chorus_fruit': [1, 0.1],
	'minecraft:apple': [2, 0.2],
	'minecraft:beetroot': [1, 0.1],
	'minecraft:dried_kelp': [1, 0.1],
	'minecraft:beef': [1, 0.1],
	'minecraft:porkchop': [1, 0.1],
	'minecraft:mutton': [1, 0.1],
	'minecraft:chicken': [1, 0.1],
	'minecraft:rabbit': [1, 0.1],
	'minecraft:cod': [1, 0.1],
	'minecraft:salmon': [1, 0.1],
	'minecraft:tropical_fish': [1, 0.1],
	'farmersdelight:cabbage_seeds': [1, 0.1],
	'farmersdelight:tomato_seeds': [1, 0.1],
	'farmersdelight:rotten_tomato': [1, 0.1],
	'farmersdelight:straw': [1, 0.1],
	'farmersdelight:tree_bark': [1, 0.1],
	'farmersdelight:canvas': [1, 0.1],
	'chovys_apocalypse_mod:canned_beef': [4, 0.5],
	'chovys_apocalypse_mod:cooked_canned_beef': [8, 0.5],
	'chovys_apocalypse_mod:canned_pork': [4, 0.5],
	'chovys_apocalypse_mod:cooked_canned_pork': [8, 0.5],
	'chovys_apocalypse_mod:open_canned_rabbit_soup': [3, 0.5],
	'chovys_apocalypse_mod:cooked_canned_rabbit_soup': [6, 0.5],
	'chovys_apocalypse_mod:cream_cracker': [3, 0.5],
	'chovys_apocalypse_mod:chips': [4, 0.5],
	'chovys_apocalypse_mod:cereal': [6, 0.5],
	'chovys_apocalypse_mod:macandcheese': [10, 0.5],
	'chovys_apocalypse_mod:nutrition_bar': [6, 0.5]
}

ItemEvents.modification((event) => {
    for (let itemId in foodOverride) {
        if (Item.exists(itemId)) {
            let [hunger, saturation] = foodOverride[itemId];
            event.modify(itemId, (foodItem) => {
                foodItem.setFood(hunger, saturation);
            });
        }
    }
});