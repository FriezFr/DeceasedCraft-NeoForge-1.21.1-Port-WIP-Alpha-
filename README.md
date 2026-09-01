# DeceasedCraft (NeoForge 1.21.1 Port) ⚠️ [WIP / Alpha]

An open-source community port of the popular zombie apocalypse modpack **DeceasedCraft** to **Minecraft 1.21.1 (NeoForge)**. Everyone is welcome to test, contribute, adjust configs, and submit pull requests.

> ⚠️ **Current State: Alpha / Work In Progress**  
> This port is actively under heavy development. Key systems including Lost Cities generation, combat animations, horde balancing, and quest progression are being ported and fine-tuned. Play at your own risk!

---

### ⚠️ Disclaimer to Original Developers
This is an **unofficial, fan-made community port** created independently for the 1.21.1 NeoForge ecosystem. All credit for the original DeceasedCraft concept, storyline, assets, and design belongs to the original creators (**TCT_Team** / DeceasedCraft developers).

**If the original developers want this repository taken down, transferred, or modified, please contact me or open an issue, and I will take action immediately.**

---

### 🛠️ What Needs Work:
- [ ] **Lost Cities Spawning & World Gen**: Fine-tuning city generation, building spawn rates, highway connections, and custom palette placement.
- [ ] **Apocalypse Horde Spawns**: Balancing infection progression, wave timings, and horde density in InControl / Hordes config.
- [ ] **Camera & Animations**: Smoothing first-person and third-person camera transitions, weapon aim-down-sight (ADS) offsets, and ParCool animations.
- [ ] **Quests & Loot Tables**: Porting FTB Quests, chapter progression, reward tables, and Lost Cities loot drops to 1.21.1 item components.
- [ ] **Server & LAN Stabilization**: Multiplayer sync testing, packet optimization, and dedicated server configurations.
- [ ] **Mod Compatibility & Bugfixes**: Addressing minor rendering artifacts, sound occlusion glitches, and recipe conflicts.

---

### 🚀 Recent Progress & Implemented Features:
- [x] **Custom Hostile NPCs Overhaul**: Fully reconstructed 1.21.1 native CustomNPCs archetypes:
  - **Rogue (Scavenger)**: Fast melee skirmisher in residential suburbs.
  - **Bandit (Enforcer)**: Tactical 9mm pistol shooter in high-rise towers.
  - **Raider (Marauder)**: High-damage shotgun breacher in retail/hotel districts.
  - **Plunderer (Mercenary)**: Automatic rifleman in wasteland zones.
- [x] **Performance Optimization**: Configured ModernFix, FerriteCore, C2ME, Entity Culling, ImmediatelyFast, and AI Improvements for maximum FPS and reduced tick lag.
- [x] **Repository Cleanup**: Configured clean `.gitignore` to prevent bloated commits and keep the codebase fast and lightweight.
- [x] **KubeJS & InControl Integration**: Updated spawn tags, entity attributes, and custom crafting recipes for NeoForge 1.21.1.

---

### 📦 Recommended Specs:
- **Minecraft Version:** 1.21.1
- **Modloader:** NeoForge (Recommended: `21.1.70+`)
- **Java:** Java 21
- **Allocated RAM:** 6 GB to 8 GB recommended

---

### 🤝 How to Contribute:
1. **Fork** this repository.
2. Clone your fork locally and make your changes (configs, KubeJS scripts, asset fixes, InControl rules).
3. Test your changes in-game to verify stability, spawn rates, and gameplay feel.
4. Submit a **Pull Request (PR)** with a clear description of what you resolved or balanced.

---

### 📄 License:
This repository's configuration, script, and customization files are open-source under the [MIT License](LICENSE).
