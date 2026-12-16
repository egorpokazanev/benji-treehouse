import { audio } from '../audio';
import { SpriteSheetKey } from '../types';

export interface ImageAssetSpec {
  key: string;
  url: string;
}

export interface SpriteSheetAssetSpec {
  key: string;
  url: string;
  frameWidth: number;
  frameHeight: number;
}

export interface AudioAssetSpec {
  key: string;
  url: string;
}

/**
 * Minimal assets strictly required to render TitleScene (main menu).
 */
export const MENU_IMAGES: ImageAssetSpec[] = [
  { key: 'forest_bg', url: './assets/backgrounds/forest_bg.jpg' },
];

export const MENU_SHEETS: SpriteSheetAssetSpec[] = [
  {
    key: 'benji_sheet',
    url: './assets/sprites/benji_sheet_4x1.webp',
    frameWidth: 512,
    frameHeight: 512,
  },
  {
    key: 'treehouse_stages',
    url: './assets/sprites/treehouse_stages_4x1.webp',
    frameWidth: 512,
    frameHeight: 512,
  },
  {
    key: 'friends_sheet',
    url: './assets/sprites/friends_sheet_4x1.webp',
    frameWidth: 1024,
    frameHeight: 1024,
  },
  {
    key: 'friends_sheet_2',
    url: './assets/sprites/friends_sheet_2_4x1.webp',
    frameWidth: 512,
    frameHeight: 512,
  },
];

/**
 * Match-3 gameplay pack — lazy-loaded after menu is visible or on entering GameScene.
 */
export const GAMEPLAY_IMAGES: ImageAssetSpec[] = [
  { key: 'tile_leaf', url: './assets/sprites/tile_leaf.webp' },
  { key: 'tile_fruit', url: './assets/sprites/tile_fruit.webp' },
  { key: 'tile_wood', url: './assets/sprites/tile_wood.webp' },
  { key: 'tile_furball', url: './assets/sprites/tile_furball.webp' },
  { key: 'tile_flower', url: './assets/sprites/tile_flower.webp' },
  { key: 'obstacle_web', url: './assets/sprites/obstacle_web.webp' },
  { key: 'obstacle_acorn', url: './assets/sprites/obstacle_acorn.webp' },
  { key: 'obstacle_ice', url: './assets/sprites/obstacle_ice.webp' },
  { key: 'obstacle_crate', url: './assets/sprites/obstacle_crate.webp' },
  { key: 'obstacle_moss', url: './assets/sprites/obstacle_moss.webp' },
  { key: 'special_bomb', url: './assets/sprites/special_bomb.webp' },
  { key: 'special_rainbow', url: './assets/sprites/special_rainbow.webp' },
  { key: 'special_arrow', url: './assets/sprites/special_arrow.webp' },
  { key: 'bunny_static', url: './assets/sprites/bunny.webp' },
];

export const GAMEPLAY_SHEETS: SpriteSheetAssetSpec[] = [
  {
    key: 'bunny_hop',
    url: './assets/sprites/bunny_hop_8x4.webp',
    frameWidth: 512,
    frameHeight: 512,
  },
];

export const FRIENDS_SHEET_3: SpriteSheetAssetSpec = {
  key: 'friends_sheet_3',
  url: './assets/sprites/friends_sheet_3_4x1.webp',
  frameWidth: 512,
  frameHeight: 512,
};

/**
 * Town scene pack — lazy-loaded only when opening TreehouseScene.
 */
export const TOWN_IMAGES: ImageAssetSpec[] = [
  { key: 'treehouse_town_bg', url: './assets/backgrounds/treehouse_town_bg.jpg' },
];

export const TOWN_SHEETS: SpriteSheetAssetSpec[] = [
  {
    key: 'town_buildings',
    url: './assets/sprites/town_buildings_4x1.webp',
    frameWidth: 1024,
    frameHeight: 1024,
  },
  {
    key: 'town_buildings_2',
    url: './assets/sprites/town_buildings_2_4x1.webp',
    frameWidth: 1024,
    frameHeight: 1024,
  },
  {
    key: 'town_buildings_3',
    url: './assets/sprites/town_buildings_3_4x1.webp',
    frameWidth: 512,
    frameHeight: 512,
  },
  FRIENDS_SHEET_3,
];

/**
 * Album / Scrapbook pack — lazy-loaded only when opening the Album.
 */
export const ALBUM_IMAGES: ImageAssetSpec[] = [
  { key: 'treehouse_bg', url: './assets/backgrounds/treehouse_bg.jpg' },
  { key: 'album_river', url: './assets/backgrounds/album_river.jpg' },
  { key: 'album_campfire', url: './assets/backgrounds/album_campfire.jpg' },
  { key: 'album_winter', url: './assets/backgrounds/album_winter.jpg' },
  { key: 'album_meadow', url: './assets/backgrounds/album_meadow.jpg' },
  { key: 'album_workshop', url: './assets/backgrounds/album_workshop.jpg' },
  { key: 'album_kitchen', url: './assets/backgrounds/album_kitchen.jpg' },
  { key: 'album_observatory', url: './assets/backgrounds/album_observatory.jpg' },
  { key: 'album_greenhouse', url: './assets/backgrounds/album_greenhouse.jpg' },
  {
    key: 'album_autumn_woods',
    url: './assets/backgrounds/album_autumn_woods.jpg',
  },
  { key: 'album_veranda', url: './assets/backgrounds/album_veranda.jpg' },
  { key: 'album_library', url: './assets/backgrounds/album_library.jpg' },
  {
    key: 'album_rainy_porch',
    url: './assets/backgrounds/album_rainy_porch.jpg',
  },
  // Small tile props drawn inside composite album cards
  { key: 'tile_leaf', url: './assets/sprites/tile_leaf.webp' },
  { key: 'tile_fruit', url: './assets/sprites/tile_fruit.webp' },
  { key: 'tile_wood', url: './assets/sprites/tile_wood.webp' },
  { key: 'tile_flower', url: './assets/sprites/tile_flower.webp' },
  { key: 'obstacle_acorn', url: './assets/sprites/obstacle_acorn.webp' },
];

export const ALBUM_SHEETS: SpriteSheetAssetSpec[] = [
  {
    key: 'polaroid_memories',
    url: './assets/sprites/polaroid_memories_4x1.webp',
    frameWidth: 512,
    frameHeight: 512,
  },
  {
    key: 'polaroid_memories_2',
    url: './assets/sprites/polaroid_memories_2_4x1.webp',
    frameWidth: 1024,
    frameHeight: 1024,
  },
  {
    key: 'polaroid_memories_3',
    url: './assets/sprites/polaroid_memories_3_4x1.webp',
    frameWidth: 512,
    frameHeight: 512,
  },
  {
    key: 'polaroid_memories_4',
    url: './assets/sprites/polaroid_memories_4_4x1.webp',
    frameWidth: 512,
    frameHeight: 512,
  },
];

/**
 * Audio packs — never block startup; loaded asynchronously after TitleScene appears.
 */
export const SFX_ASSETS: AudioAssetSpec[] = [
  { key: 'sfx_ui_click', url: './assets/audio/sfx_ui_click.wav' },
  { key: 'sfx_swap', url: './assets/audio/sfx_swap.wav' },
  { key: 'sfx_invalid', url: './assets/audio/sfx_invalid.wav' },
  { key: 'sfx_match', url: './assets/audio/sfx_match.wav' },
  { key: 'sfx_combo', url: './assets/audio/sfx_combo.wav' },
  { key: 'sfx_web_break', url: './assets/audio/sfx_web_break.wav' },
  { key: 'sfx_acorn_drop', url: './assets/audio/sfx_acorn_drop.wav' },
  { key: 'sfx_bunny_hop', url: './assets/audio/sfx_bunny_hop.wav' },
  { key: 'sfx_cat_purr', url: './assets/audio/sfx_cat_purr.wav' },
  { key: 'sfx_build', url: './assets/audio/sfx_build.wav' },
  { key: 'sfx_level_win', url: './assets/audio/sfx_level_win.wav' },
  { key: 'sfx_level_lose', url: './assets/audio/sfx_level_lose.wav' },
];

export const BGM_ASSET: AudioAssetSpec = {
  key: 'bgm_cozy',
  url: './assets/audio/bgm_cozy.mp3',
};

function queueImageIfMissing(scene: Phaser.Scene, spec: ImageAssetSpec): boolean {
  if (scene.textures.exists(spec.key)) return false;
  scene.load.image(spec.key, spec.url);
  return true;
}

function queueSheetIfMissing(
  scene: Phaser.Scene,
  spec: SpriteSheetAssetSpec
): boolean {
  if (scene.textures.exists(spec.key)) return false;
  scene.load.spritesheet(spec.key, spec.url, {
    frameWidth: spec.frameWidth,
    frameHeight: spec.frameHeight,
  });
  return true;
}

function queueAudioIfMissing(scene: Phaser.Scene, spec: AudioAssetSpec): boolean {
  if (scene.cache.audio.exists(spec.key)) return false;
  scene.load.audio(spec.key, spec.url);
  return true;
}

export function queueMenuAssets(scene: Phaser.Scene): number {
  let count = 0;
  for (const img of MENU_IMAGES) {
    if (queueImageIfMissing(scene, img)) count++;
  }
  for (const sheet of MENU_SHEETS) {
    if (queueSheetIfMissing(scene, sheet)) count++;
  }
  return count;
}

export function queueGameplayAssets(
  scene: Phaser.Scene,
  friendSheet?: SpriteSheetKey
): number {
  let count = 0;
  for (const img of GAMEPLAY_IMAGES) {
    if (queueImageIfMissing(scene, img)) count++;
  }
  for (const sheet of GAMEPLAY_SHEETS) {
    if (queueSheetIfMissing(scene, sheet)) count++;
  }
  if (friendSheet === 'friends_sheet_3') {
    if (queueSheetIfMissing(scene, FRIENDS_SHEET_3)) count++;
  }
  return count;
}

export function queueTownAssets(scene: Phaser.Scene): number {
  let count = 0;
  for (const img of TOWN_IMAGES) {
    if (queueImageIfMissing(scene, img)) count++;
  }
  for (const sheet of TOWN_SHEETS) {
    if (queueSheetIfMissing(scene, sheet)) count++;
  }
  return count;
}

export function queueAlbumAssets(scene: Phaser.Scene): number {
  let count = 0;
  for (const img of ALBUM_IMAGES) {
    if (queueImageIfMissing(scene, img)) count++;
  }
  for (const sheet of ALBUM_SHEETS) {
    if (queueSheetIfMissing(scene, sheet)) count++;
  }
  return count;
}

export function ensureBunnyHopAnimation(scene: Phaser.Scene): void {
  if (scene.anims.exists('bunny_hop_loop')) return;
  if (!scene.textures.exists('bunny_hop')) return;
  scene.anims.create({
    key: 'bunny_hop_loop',
    frames: scene.anims.generateFrameNumbers('bunny_hop', {
      start: 11,
      end: 20,
    }),
    frameRate: 13,
    repeat: -1,
  });
}

let backgroundAudioQueued = false;

/**
 * Loads SFX + BGM asynchronously in the background after TitleScene is already visible.
 * Never blocks menu rendering or scene transitions.
 */
export function startBackgroundAudioAndGameplayPreload(scene: Phaser.Scene): void {
  if (!scene.sys?.isActive()) return;

  let queued = 0;
  if (!backgroundAudioQueued) {
    backgroundAudioQueued = true;
    for (const sfx of SFX_ASSETS) {
      if (queueAudioIfMissing(scene, sfx)) queued++;
    }
    if (queueAudioIfMissing(scene, BGM_ASSET)) {
      queued++;
      scene.load.once('filecomplete-audio-bgm_cozy', () => {
        audio.onBgmLoaded();
      });
    }
  }

  // Gently warm up Match-3 gameplay assets in background while user is on TitleScene
  // so clicking "Играть" enters Level 1 almost instantaneously.
  queued += queueGameplayAssets(scene);

  if (queued > 0 && !scene.load.isLoading()) {
    scene.load.once('complete', () => {
      if (scene.sys?.isActive()) {
        ensureBunnyHopAnimation(scene);
      }
    });
    scene.load.start();
  }
}

/**
 * Ensures all album backdrops and polaroid sheets are loaded on demand.
 * Returns true if everything is already in texture cache.
 */
export function ensureAlbumAssetsLoaded(
  scene: Phaser.Scene,
  onReady?: () => void
): boolean {
  const queued = queueAlbumAssets(scene);
  if (queued === 0) {
    return true;
  }
  if (onReady) {
    scene.load.once('complete', () => {
      if (scene.sys?.isActive()) {
        onReady();
      }
    });
  }
  if (!scene.load.isLoading()) {
    scene.load.start();
  }
  return false;
}
