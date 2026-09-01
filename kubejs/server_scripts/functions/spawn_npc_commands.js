var maxNPCs = 1
var spawnChance = 0.35

EntityEvents.spawned(event => {
    const { entity } = event
    if (entity.type == "customnpcs:customnpc")
    {
        entity.mergeNbt(`{StartPosNew:[I;${Math.floor(entity.x)},${Math.floor(entity.y)},${Math.floor(entity.z)}]}`)
    }
});

function registerNewSurvivorLocation(server, sourcePosition)
{
	if (!server.persistentData.survivorLocations)
	{
		server.persistentData.survivorLocations = []
	}
	let fullLocation = { x: sourcePosition.x(), y: sourcePosition.y(), z: sourcePosition.z() }
	server.persistentData.survivorLocations.push(fullLocation)
}

ServerEvents.commandRegistry(event => { //command registry event
    const { commands: Commands, arguments: Arguments } = event;

	event.register(
        Commands.literal("spawnGrampsBartleyNPC")
		.requires(src => src.hasPermission(2))
		.executes(ctx => {
			const sourcePosition = ctx.source.position
			const server = ctx.source.server
			const x = Math.floor(sourcePosition.x());
            const y = Math.floor(sourcePosition.y()) + 1;
            const z = Math.floor(sourcePosition.z());

			if (!server.persistentData.gramps)
			{
				server.persistentData.gramps = 0
			}
			if (server.persistentData.gramps >= maxNPCs)
			{
				let randomSpawnChance = Math.random(); 
				if (randomSpawnChance > spawnChance)
				{
					server.runCommandSilent(`setblock ${x} ${y - 1} ${z} minecraft:air`)
					return 1;
				}
			}
			registerNewSurvivorLocation(server, sourcePosition)
			server.persistentData.gramps++
			server.runCommandSilent(`noppes clone spawn GrampsBartley 2 ${x} ${y} ${z}`)
			server.runCommandSilent(`setblock ${x} ${y - 1} ${z} minecraft:air`)
			return 1
		})
    )

	event.register(
        Commands.literal("spawnEmilyCarterNPC")
		.requires(src => src.hasPermission(2))
		.executes(ctx => {
			const sourcePosition = ctx.source.position
			const server = ctx.source.server
			const x = Math.floor(sourcePosition.x());
            const y = Math.floor(sourcePosition.y()) + 1;
            const z = Math.floor(sourcePosition.z());

			if (!server.persistentData.emily) {
				server.persistentData.emily = 0
			}
			if (server.persistentData.emily >= maxNPCs) {
				let randomSpawnChance = Math.random(); 
				if (randomSpawnChance > spawnChance)
				{
					server.runCommandSilent(`setblock ${x} ${y - 1} ${z} minecraft:air`)
					return 1;
				}
			}
			registerNewSurvivorLocation(server, sourcePosition)
			server.persistentData.emily++
			server.runCommandSilent(`noppes clone spawn EmilyCarter 2 ${x} ${y} ${z}`)
			server.runCommandSilent(`setblock ${x} ${y - 1} ${z} minecraft:air`)
			return 1
		})
    )

    event.register(
        Commands.literal("spawnTybergheinNPC")
		.requires(src => src.hasPermission(2))
		.executes(ctx => {
			const sourcePosition = ctx.source.position
			const server = ctx.source.server
			const x = Math.floor(sourcePosition.x());
            const y = Math.floor(sourcePosition.y()) + 1;
            const z = Math.floor(sourcePosition.z());

			if (!server.persistentData.doctor)
			{
				server.persistentData.doctor = 0
			}
			if (server.persistentData.doctor >= maxNPCs)
			{
				let randomSpawnChance = Math.random(); 
				if (randomSpawnChance > spawnChance)
				{
					server.runCommandSilent(`setblock ${x} ${y - 1} ${z} minecraft:air`)
					return 1;
				}
			}
			registerNewSurvivorLocation(server, sourcePosition)
			server.persistentData.doctor++
			server.runCommandSilent(`noppes clone spawn Dr.Tyberghein 2 ${x} ${y} ${z}`)
			server.runCommandSilent(`setblock ${x} ${y - 1} ${z} minecraft:air`)
			return 1
		})
    )

    event.register(
        Commands.literal("spawnChuckNPC")
		.requires(src => src.hasPermission(2))
		.executes(ctx => {
			const sourcePosition = ctx.source.position
			const server = ctx.source.server
			const x = Math.floor(sourcePosition.x());
            const y = Math.floor(sourcePosition.y()) + 1;
            const z = Math.floor(sourcePosition.z());

			if (!server.persistentData.chuck)
			{
				server.persistentData.chuck = 0
			}
			if (server.persistentData.chuck >= maxNPCs)
			{
				let randomSpawnChance = Math.random(); 
				if (randomSpawnChance > spawnChance)
				{
					server.runCommandSilent(`setblock ${x} ${y - 1} ${z} minecraft:air`)
					return 1;
				}
			}

			registerNewSurvivorLocation(server, sourcePosition)
			server.persistentData.chuck++
			server.runCommandSilent(`noppes clone spawn Mr.Chuck 2 ${x} ${y} ${z}`)
			server.runCommandSilent(`setblock ${x} ${y - 1} ${z} minecraft:air`)
			return 1
		})
    )

	event.register(
        Commands.literal("spawnCharlieNPC")
		.requires(src => src.hasPermission(2))
		.executes(ctx => {
			const sourcePosition = ctx.source.position
			const server = ctx.source.server
			const x = Math.floor(sourcePosition.x());
            const y = Math.floor(sourcePosition.y()) + 1;
            const z = Math.floor(sourcePosition.z());

			if (!server.persistentData.charlie)
			{
				server.persistentData.charlie = 0
			}
			if (server.persistentData.charlie >= maxNPCs)
			{
				let randomSpawnChance = Math.random(); 
				if (randomSpawnChance > spawnChance)
				{
					server.runCommandSilent(`setblock ${x} ${y - 1} ${z} minecraft:air`)
					return 1;
				}
			}
			registerNewSurvivorLocation(server, sourcePosition)
			server.persistentData.charlie++
			server.runCommandSilent(`noppes clone spawn Charlie 2 ${x} ${y} ${z}`)
			server.runCommandSilent(`setblock ${x} ${y - 1} ${z} minecraft:air`)
			return 1
		})
    )

	event.register(
        Commands.literal("spawnJohnNPC")
		.requires(src => src.hasPermission(2))
		.executes(ctx => {
			const sourcePosition = ctx.source.position
			const server = ctx.source.server
			const x = Math.floor(sourcePosition.x());
            const y = Math.floor(sourcePosition.y()) + 1;
            const z = Math.floor(sourcePosition.z());

			if (!server.persistentData.john)
			{
				server.persistentData.john = 0
			}
			if (server.persistentData.john >= maxNPCs)
			{
				let randomSpawnChance = Math.random(); 
				if (randomSpawnChance > spawnChance)
				{
					server.runCommandSilent(`setblock ${x} ${y - 1} ${z} minecraft:air`)
					return 1;
				}
			}
			registerNewSurvivorLocation(server, sourcePosition)
			server.persistentData.john++
			server.runCommandSilent(`noppes clone spawn JohnMaroon 2 ${x} ${y} ${z}`)
			server.runCommandSilent(`setblock ${x} ${y - 1} ${z} minecraft:air`)
			return 1
		})
    )

	
	event.register(
        Commands.literal("spawnBlakeNPC")
		.requires(src => src.hasPermission(2))
		.executes(ctx => {
			const sourcePosition = ctx.source.position
			const server = ctx.source.server
			const x = Math.floor(sourcePosition.x());
            const y = Math.floor(sourcePosition.y()) + 1;
            const z = Math.floor(sourcePosition.z());

			if (!server.persistentData.blake)
			{
				server.persistentData.blake = 0
			}
			if (server.persistentData.blake >= maxNPCs)
			{
				let randomSpawnChance = Math.random(); 
				if (randomSpawnChance > spawnChance)
				{
					server.runCommandSilent(`setblock ${x} ${y - 1} ${z} minecraft:air`)
					return 1;
				}
			}
			registerNewSurvivorLocation(server, sourcePosition)
			server.persistentData.blake++
			server.runCommandSilent(`noppes clone spawn Blake 2 ${x} ${y} ${z}`)
			server.runCommandSilent(`setblock ${x} ${y - 1} ${z} minecraft:air`)
			return 1
		})
    )

	
	event.register(
        Commands.literal("spawnFordNPC")
		.requires(src => src.hasPermission(2))
		.executes(ctx => {
			const sourcePosition = ctx.source.position
			const server = ctx.source.server
			const x = Math.floor(sourcePosition.x());
            const y = Math.floor(sourcePosition.y()) + 1;
            const z = Math.floor(sourcePosition.z());

			if (!server.persistentData.ford)
			{
				server.persistentData.ford = 0
			}
			if (server.persistentData.ford >= maxNPCs)
			{
				let randomSpawnChance = Math.random(); 
				if (randomSpawnChance > spawnChance)
				{
					server.runCommandSilent(`setblock ${x} ${y - 1} ${z} minecraft:air`)
					return 1;
				}
			}
			registerNewSurvivorLocation(server, sourcePosition)
			server.persistentData.ford++
			server.runCommandSilent(`noppes clone spawn Ford 2 ${x} ${y} ${z}`)
			server.runCommandSilent(`setblock ${x} ${y - 1} ${z} minecraft:air`)
			return 1
		})
    )
	
	event.register(
        Commands.literal("spawnJacksonNPC")
		.requires(src => src.hasPermission(2))
		.executes(ctx => {
			const sourcePosition = ctx.source.position
			const server = ctx.source.server
			const x = Math.floor(sourcePosition.x());
            const y = Math.floor(sourcePosition.y()) + 1;
            const z = Math.floor(sourcePosition.z());

			if (!server.persistentData.jackson)
			{
				server.persistentData.jackson = 0
			}
			if (server.persistentData.jackson >= maxNPCs)
			{
				let randomSpawnChance = Math.random(); 
				if (randomSpawnChance > spawnChance)
				{
					server.runCommandSilent(`setblock ${x} ${y - 1} ${z} minecraft:air`)
					return 1;
				}
			}
			registerNewSurvivorLocation(server, sourcePosition)
			server.persistentData.jackson++
			server.runCommandSilent(`noppes clone spawn Jackson 2 ${x} ${y} ${z}`)
			server.runCommandSilent(`setblock ${x} ${y - 1} ${z} minecraft:air`)
			return 1
		})
    )
})