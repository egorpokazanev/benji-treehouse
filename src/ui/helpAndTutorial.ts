import { safeStorage } from '../safeStorage';
import {
  createCozyButton,
  drawCozyPanel,
  FONT_FAMILY,
  PALETTE,
  placeBenjiSpriteInFlow,
} from './cozyUi';
import { getViewport } from './viewport';

export const ONBOARDING_STORAGE_KEY = 'benji_onboarding_v1_done';

export function isOnboardingCompleted(): boolean {
  return safeStorage.getItem(ONBOARDING_STORAGE_KEY) === '1';
}

export function markOnboardingCompleted(): void {
  safeStorage.setItem(ONBOARDING_STORAGE_KEY, '1');
}

/**
 * Opens the cozy Rules / Help modal ("Правила игры") accessible from the "?" button.
 * Uses strict vertical flow with dynamic height calculation and safe auto-scaling
 * so text never clips or overlaps on narrow, square, or short screens.
 */
export function openHelpModal(
  scene: Phaser.Scene,
  onClosed?: () => void
): Phaser.GameObjects.Container {
  const vp = getViewport(scene);
  const w = vp.width;
  const h = vp.height;
  const modal = scene.add.container(0, 0).setDepth(95);

  const scrim = scene.add
    .rectangle(w / 2, h / 2, w, h, 0x1a0f07, 0.74)
    .setInteractive();

  const cardW = Math.min(vp.safeW - 24, 520);
  const cx = vp.safeLeft + vp.safeW / 2;
  const cy = vp.safeTop + vp.safeH / 2;
  const narrow = cardW < 420;

  const card = scene.add.container(cx, cy);
  const cardGfx = scene.add.graphics();
  card.add(cardGfx);

  // Strict top-to-bottom flow in local card coordinates (top = 0, then shifted by -cardH/2)
  const flowItems: Phaser.GameObjects.GameObject[] = [];
  let curY = 28; // 1) Top inner padding: 28 px

  // 2) Benji sprite
  const benjiH = narrow ? 62 : 70;
  const { sprite: benjiPic, bottomY: benjiBottom } = placeBenjiSpriteInFlow(
    scene,
    0,
    curY,
    benjiH,
    3
  );
  flowItems.push(benjiPic);
  curY = benjiBottom + 16; // 16 px gap below Benji

  // 3) Title
  const title = scene.add
    .text(0, curY, 'Правила игры', {
      fontFamily: FONT_FAMILY,
      fontSize: narrow ? '23px' : '26px',
      fontStyle: 'bold',
      color: PALETTE.inkDark,
      align: 'center',
    })
    .setOrigin(0.5, 0);
  flowItems.push(title);
  curY += title.height + 16;

  // 4) Concise rules blocks
  const sections: Array<{ heading: string; body: string }> = [
    {
      heading: '1. Цель уровня',
      body: 'Меняй местами соседние фишки, чтобы собрать 3 и больше одинаковых в ряд и выполнить все цели уровня за отведённые ходы.',
    },
    {
      heading: '2. Спецфишки и Кролик',
      body: '4 в ряд — Стрела ветра, углом (Г/Т) — Бомба-шишка, 5 в ряд — Волшебный цветок. Заполняй шкалу Кролика, чтобы очистить целый ряд!',
    },
    {
      heading: '3. Препятствия и бустеры',
      body: 'Паутина, иней и ящики снимаются совпадениями рядом, а жёлуди нужно опустить вниз. Внизу поля помогают Совок, Лапка и Ветерок.',
    },
    {
      heading: '4. Жизни, монеты и Городок',
      body: 'За победы ты получаешь монеты и открываешь новые детали домиков и фото в альбоме Городка Бенджи. Жизни тратятся только при поражении.',
    },
  ];

  const boxW = cardW - 40;
  const textWrapW = boxW - 24;

  for (let i = 0; i < sections.length; i++) {
    const sec = sections[i];
    const secTop = curY;

    const headTxt = scene.add
      .text(-boxW / 2 + 12, secTop + 8, sec.heading, {
        fontFamily: FONT_FAMILY,
        fontSize: narrow ? '13px' : '15px',
        fontStyle: 'bold',
        color: '#6b3e1d',
        wordWrap: { width: textWrapW },
      })
      .setOrigin(0, 0);

    const bodyTxt = scene.add
      .text(-boxW / 2 + 12, secTop + 8 + headTxt.height + 3, sec.body, {
        fontFamily: FONT_FAMILY,
        fontSize: narrow ? '12px' : '13px',
        color: PALETTE.inkSoft,
        lineSpacing: 3,
        wordWrap: { width: textWrapW },
      })
      .setOrigin(0, 0);

    const secH = 8 + headTxt.height + 3 + bodyTxt.height + 9;
    const secGfx = scene.add.graphics();
    drawCozyPanel(
      secGfx,
      -boxW / 2,
      secTop,
      boxW,
      secH,
      12,
      0xfffaf0,
      PALETTE.parchmentBorder,
      0.95
    );

    flowItems.push(secGfx, headTxt, bodyTxt);
    curY = secTop + secH + (i < sections.length - 1 ? 8 : 0);
  }

  curY += 20;

  const closeModal = () => {
    if (modal.scene) modal.destroy();
    onClosed?.();
  };

  // 5) Primary "Понятно" button
  const btnH = 44;
  const okBtn = createCozyButton(scene, {
    x: 0,
    y: curY + btnH / 2,
    width: Math.min(cardW - 56, 220),
    height: btnH,
    label: 'Понятно',
    fill: PALETTE.sageBtn,
    hoverFill: PALETTE.sageBtnHover,
    fontSize: 18,
    onClick: closeModal,
  });
  flowItems.push(okBtn.container);
  curY += btnH + 28; // Bottom inner padding: 28 px

  const cardH = curY;
  const shiftY = -cardH / 2;

  // Draw card panel centered around (0, 0)
  drawCozyPanel(
    cardGfx,
    -cardW / 2,
    -cardH / 2,
    cardW,
    cardH,
    24,
    PALETTE.parchment,
    PALETTE.woodDark,
    0.99
  );

  // Shift all flow items into centered card coordinate space
  for (const item of flowItems) {
    if ('y' in item && typeof (item as { y: number }).y === 'number') {
      (item as { y: number }).y += shiftY;
    }
    card.add(item);
  }

  // Scale down proportionally if viewport is very short (e.g. 390px landscape phone)
  const maxCardH = Math.max(240, vp.safeH - 20);
  if (cardH > maxCardH) {
    card.setScale(maxCardH / cardH);
  }

  modal.add([scrim, card]);
  return modal;
}
