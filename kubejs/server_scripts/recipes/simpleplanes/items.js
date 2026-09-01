ServerEvents.recipes(event => {
	
	if (Item.exists('simpleplanes:parachute')) {
		event.remove({output: 'simpleplanes:parachute'})
		event.shaped('simpleplanes:parachute', [
			'XXX',
			'I I',
			' I '
		], {
			I: 'immersiveengineering:hemp_fabric',
			X: 'immersiveengineering:hemp_fiber'
		})
	}
	  
	if (Item.exists('simpleplanes:healing')) {
		event.remove({output: 'simpleplanes:healing'})
		event.shaped('simpleplanes:healing', [
			'I I',
			' X ',
			' I '
		], {
			I: '#c:ingots/iron',
			X: '#c:rods/steel'
		})
	}
	  
	if (Item.exists('simpleplanes:seats')) {
		event.remove({output: 'simpleplanes:seats'})
		event.recipes.create.mechanical_crafting('simpleplanes:seats', [
			'II II',
			'IX XI',
			' YYY '
		], {
			I: '#minecraft:planks',
			X: '#c:rods/aluminum',
			Y: '#c:plates/aluminum'
		})
	}
	  
	if (Item.exists('simpleplanes:armor')) {
		event.remove({output: 'simpleplanes:armor'})
		event.recipes.create.mechanical_crafting('simpleplanes:armor', [
			'IIXII',
			'X   X',
			'I   I'
		], {
			I: '#c:plates/aluminum',
			X: '#c:plates/steel'
		})
	}
	  
	if (Item.exists('simpleplanes:electric_engine')) {
		event.remove({output: 'simpleplanes:electric_engine'})
		event.recipes.create.mechanical_crafting('simpleplanes:electric_engine', [
			' OOO ',
			'OIXIO',
			'OXBXO',
			'OIXIO',
			' OOO '
		], {
			I: '#c:wires/electrum',
			X: 'immersiveengineering:component_electronic',
			O: '#c:plates/aluminum',
			B: 'immersive_aircraft:engine'
		})
	}

	if (Item.exists('simpleplanes:furnace_engine')) {
		event.remove({output: 'simpleplanes:furnace_engine'})
		event.recipes.create.mechanical_crafting('simpleplanes:furnace_engine', [
			' OOO ',
			'OIXIO',
			'OXBXO',
			'OICIO',
			' OOO '
		], {
			I: '#c:wires/electrum',
			X: 'immersiveengineering:component_electronic',
			O: '#c:plates/aluminum',
			B: 'immersive_aircraft:engine',
			C: 'immersive_aircraft:boiler'
		})
	}
	  
	if (Item.exists('simpleplanes:liquid_engine')) {
		event.remove({output: 'simpleplanes:liquid_engine'})
		event.recipes.create.mechanical_crafting('simpleplanes:liquid_engine', [
			' OOO ',
			'OIFIO',
			'OXBXO',
			'OICIO',
			' OOO '
		], {
			I: '#c:wires/electrum',
			X: 'immersiveengineering:component_electronic',
			O: '#c:plates/aluminum',
			B: 'immersive_aircraft:engine',
			C: 'immersive_aircraft:boiler',
			F: 'create:fluid_tank'
		})
	}
	  
	if (Item.exists('simpleplanes:propeller')) {
		event.remove({output: 'simpleplanes:propeller'})
		event.recipes.create.mechanical_crafting('simpleplanes:propeller', [
			'  O  ',
			' IOI ',
			'OOBOO',
			' IOI ',
			'  O  '
		], {
			I: '#c:wires/electrum',
			O: '#c:plates/aluminum',
			B: '#create:casing'
		})
	}
	  
	if (Item.exists('simpleplanes:booster')) {
		event.remove({output: 'simpleplanes:booster'})
		event.recipes.create.mechanical_crafting('simpleplanes:booster', [
			'  O  ',
			' IOI ',
			'OOBOO',
			' IOI ',
			'  O  '
		], {
			I: '#c:plates/aluminum',
			O: '#c:rods/aluminum',
			B: 'immersive_aircraft:enhanced_propeller'
		})
	}
	  
	if (Item.exists('simpleplanes:solar_panel')) {
		event.remove({output: 'simpleplanes:solar_panel'})
		event.recipes.create.mechanical_crafting('simpleplanes:solar_panel', [
			' OGO ',
			'OIVIO',
			'GVBVG',
			'OIVIO',
			' OGO '
		], {
			I: '#c:silicon',
			O: '#c:plates/copper',
			V: '#c:wires/electrum',
			G: '#c:glass_blocks',
			B: 'immersiveengineering:component_electronic'
		})
	}

	if (Item.exists('simpleplanes:shooter')) {
		event.remove({output: 'simpleplanes:shooter'})
		event.recipes.create.mechanical_crafting('simpleplanes:shooter', [
			'OC ',
			'IB ',
			'  B'
		], {
			I: '#c:wires/electrum',
			O: 'minecraft:dispenser',
			B: '#c:rods/steel',
			C: 'minecraft:flint_and_steel'
		})
	}
	  
	if (Item.exists('simpleplanes:charging_station')) {
		event.remove({output: 'simpleplanes:charging_station'})
		event.recipes.create.mechanical_crafting('simpleplanes:charging_station', [
			' OGO ',
			'OIVIO',
			'GVBVG',
			'OIVIO',
			' OGO '
		], {
			I: 'immersiveengineering:component_electronic',
			O: '#c:plates/aluminum',
			V: '#c:wires/electrum',
			G: '#c:plates/copper',
			B: 'immersiveengineering:capacitor_mv'
		})
	}
})