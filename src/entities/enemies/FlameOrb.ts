
import Phaser from 'phaser';
import { Enemy } from '@/entities/Enemy';
import type { GameScene } from '@/scenes/GameScene';

const TEXTURE = 'flame-orb';

function createFlameTexture(scene: Phaser.Scene): void {
  if (scene.textures.exists(TEXTURE)) return;

  const graphics = scene.make.graphics({ x: 0, y: 0 });

  graphics.fillStyle(0xff5a1f, 0.25);
  graphics.fillCircle(16, 16, 16);

  graphics.fillStyle(0xff7b24, 0.8);
  graphics.fillCircle(16, 16, 12);

  graphics.fillStyle(0xffd166, 1);
  graphics.fillCircle(16, 16, 8);

  graphics.fillStyle(0xffffff, 1);
  graphics.fillCircle(16, 16, 3);

  graphics.generateTexture(TEXTURE, 32, 32);
  graphics.destroy();
}

export class FlameOrb extends Enemy {
  private homeX: number;
  private homeY: number;

  constructor(scene: GameScene, x: number, y: number) {
    createFlameTexture(scene);

    super(scene, x, y, TEXTURE);

    this.homeX = x;
    this.homeY = y;

    this.points = 250;
    this.body.setSize(22, 22);
    this.body.setAllowGravity(false);

    scene.groups.enemies.add(this);
  }

  protected tick(time: number, _delta: number): void {
    const horizontal = Math.sin(time / 550) * 42;
    const vertical = Math.sin(time / 260) * 9;

    this.setPosition(
      this.homeX + horizontal,
      this.homeY + vertical,
    );

    this.setRotation(Math.sin(time / 300) * 0.12);
  }
}
