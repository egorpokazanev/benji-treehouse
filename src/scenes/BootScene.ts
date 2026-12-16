import { audio } from '../audio';
import { platform } from '../platform';
import { queueMenuAssets } from '../services/assetLoader';
import { applyViewportCamera } from '../ui/viewport';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  public preload(): void {
    applyViewportCamera(this);
    this.cameras.main.setBackgroundColor('#2b1e14');

    this.load.on('progress', (val: number) => {
      // Map BootScene minimal-pack progress into 40%..95% of the instant HTML loader
      const pct = Math.round(40 + val * 55);
      window.__updateBootProgress?.(pct);
    });

    // Load ONLY the minimal textures required to display TitleScene (main menu).
    // Gameplay tiles, town buildings, album backdrops, and audio are lazy-loaded.
    queueMenuAssets(this);
  }

  public create(): void {
    window.__updateBootProgress?.(98);
    this.createProceduralParticles();

    // Local save is already hydrated synchronously; cloud sync runs in parallel.
    platform.loadLocalSync();
    audio.bind(this.sound);

    this.scene.start('TitleScene');
  }

  private createProceduralParticles(): void {
    if (!this.textures.exists('sparkle_dot')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xffffff, 1);
      g.fillCircle(8, 8, 6);
      g.fillStyle(0xfff6d0, 0.8);
      g.fillCircle(8, 8, 3);
      g.generateTexture('sparkle_dot', 16, 16);
      g.destroy();
    }

    if (!this.textures.exists('leaf_confetti')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xffffff, 1);
      g.fillEllipse(10, 8, 16, 9);
      g.lineStyle(1.5, 0x4b2f1c, 0.55);
      g.lineBetween(2, 8, 18, 8);
      g.generateTexture('leaf_confetti', 20, 16);
      g.destroy();
    }

    if (!this.textures.exists('rain_drop')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xd8ecff, 0.85);
      g.fillRoundedRect(2, 0, 3, 16, 1.5);
      g.generateTexture('rain_drop', 8, 16);
      g.destroy();
    }

    if (!this.textures.exists('snow_flake')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xffffff, 0.4);
      g.fillCircle(8, 8, 7);
      g.fillStyle(0xffffff, 0.95);
      g.fillCircle(8, 8, 4.2);
      g.generateTexture('snow_flake', 16, 16);
      g.destroy();
    }

    if (!this.textures.exists('star_dot')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xffffff, 1);
      g.fillTriangle(8, 0, 10, 8, 6, 8);
      g.fillTriangle(8, 16, 10, 8, 6, 8);
      g.fillTriangle(0, 8, 8, 6, 8, 10);
      g.fillTriangle(16, 8, 8, 6, 8, 10);
      g.fillCircle(8, 8, 2.5);
      g.generateTexture('star_dot', 16, 16);
      g.destroy();
    }

    if (!this.textures.exists('petal_particle')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xffffff, 0.96);
      g.fillEllipse(9, 8, 14, 10);
      g.fillStyle(0xfff6e5, 0.7);
      g.fillEllipse(11, 7, 7, 5);
      g.generateTexture('petal_particle', 18, 16);
      g.destroy();
    }

    if (!this.textures.exists('wood_chip')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xffffff, 1);
      g.fillPoints(
        [
          new Phaser.Math.Vector2(1, 5),
          new Phaser.Math.Vector2(15, 2),
          new Phaser.Math.Vector2(17, 8),
          new Phaser.Math.Vector2(4, 11),
        ],
        true
      );
      g.lineStyle(1.5, 0x4b2912, 0.55);
      g.lineBetween(3, 7, 15, 5);
      g.generateTexture('wood_chip', 18, 12);
      g.destroy();
    }

    if (!this.textures.exists('ice_shard')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xffffff, 0.95);
      g.fillPoints(
        [
          new Phaser.Math.Vector2(8, 1),
          new Phaser.Math.Vector2(14, 7),
          new Phaser.Math.Vector2(9, 15),
          new Phaser.Math.Vector2(2, 8),
        ],
        true
      );
      g.lineStyle(1.5, 0xe8fbff, 0.95);
      g.lineBetween(8, 2, 8, 14);
      g.generateTexture('ice_shard', 16, 16);
      g.destroy();
    }

    if (!this.textures.exists('blocked_knot')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0x5b3b22, 1);
      g.fillRoundedRect(6, 6, 116, 116, 20);
      g.lineStyle(4, 0x361f0e, 1);
      g.strokeRoundedRect(6, 6, 116, 116, 20);
      // Concentric wood knot rings
      g.lineStyle(3, 0x7c5331, 0.85);
      g.strokeCircle(64, 64, 34);
      g.strokeCircle(64, 64, 20);
      g.strokeCircle(64, 64, 8);
      // Cozy moss accents
      g.fillStyle(0x639945, 0.95);
      g.fillCircle(28, 26, 14);
      g.fillCircle(42, 22, 10);
      g.fillCircle(98, 96, 13);
      g.fillCircle(85, 104, 9);
      g.generateTexture('blocked_knot', 128, 128);
      g.destroy();
    }
  }
}
