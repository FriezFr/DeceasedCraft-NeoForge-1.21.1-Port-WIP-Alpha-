# DeceasedCraft (NeoForge 1.21.1 Port) ⚠️ [WIP / Alpha]

An open-source community port of the popular zombie apocalypse modpack **DeceasedCraft** to **Minecraft 1.21.1 (NeoForge)**. Everyone is welcome to test, contribute, adjust configs, and submit pull requests.

> ⚠️ **Current State: Alpha / Work In Progress**  
> This port is actively under heavy development. Key systems including Lost Cities generation, hostile NPC behaviors, menu cleanup, and loot tables are being adjusted. Play at your own risk!

---

### ⚠️ Disclaimer to Original Developers
This is an **unofficial, fan-made community port** created independently for the 1.21.1 NeoForge ecosystem. All credit for the original DeceasedCraft concept, storyline, assets, and design belongs to the original creators (**TCT_Team** / DeceasedCraft developers).

**If the original developers want this repository taken down, transferred, or modified, please contact me or open an issue, and I will take action immediately.**

---

### 📥 How to Install & Play:
Because GitHub cannot host all the heavy `.jar` mod files directly, you can install the full modpack instance directly via CurseForge:

- **Direct Install Link:** [CurseForge Share Link](https://www.curseforge.com/minecraft/share/g9iKn7sX)
- **CurseForge Import Code:** `g9iKn7sX`

**Installation Steps:**
1. Open the **CurseForge App**.
2. Click **Create Custom Profile** / **Import**.
3. Paste the code `g9iKn7sX` to download and install all mods automatically.

---

### 🛠️ Known Issues & What Needs Work:
- [ ] **Lost Cities Generation**: Cities spawn, but some buildings generate with cut-off walls or missing floor pieces.
- [ ] **Hostile NPCs (Bandit, Rogue, etc.)**: Still throw console warnings and need AI/compatibility fixes.
- [ ] **Main Menu UI**: Some extra buttons appear on the main menu that need cleanup.
- [ ] **World Creation Load Times**: Initial world generation takes some time to load.
- [ ] **Loot Tables**: Some chests populate properly while others spawn empty.
- [ ] **Performance & FPS**: FPS is not constant high yet due to console warnings (aiming for steady 200+ FPS once warnings are cleaned up).
- [ ] **Apocalypse Horde Spawns & Quests**: Progression balancing and FTB Quest rewards.

---

### 🚀 Working Features:
- [x] Modern gun mechanics (TaCZ) and shooting system.
- [x] Basic survival combat, weapons, and movement.
- [x] Core modpack configs and KubeJS integration.
- [x] Initial performance stack (ModernFix, C2ME, FerriteCore, Entity Culling).

---

### 📦 Recommended Specs:
- **Minecraft Version:** 1.21.1
- **Modloader:** NeoForge
- **Allocated RAM:** 6 GB to 8 GB recommended

---

### 🤝 How to Contribute:
1. **Fork** this repository.
2. Clone your fork locally and make your changes (configs, KubeJS scripts, asset fixes, InControl rules).
3. Test your changes in-game to verify stability and gameplay feel.
4. Submit a **Pull Request (PR)** with a clear description of what you resolved or balanced.

---

### 📄 License:
This repository's configuration, script, and customization files are open-source under the [MIT License](LICENSE).
