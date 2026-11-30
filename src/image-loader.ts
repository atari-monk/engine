export type SpriteFrame = {
  image: HTMLImageElement;
  width: number;
  height: number;
};

export type SpriteAnimation = {
  frames: SpriteFrame[];
  frameCount: number;
  frameDuration: number;
  loop: boolean;
};

export function loadImage(path: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();

    image.onload = (): void => {
      resolve(image);
    };

    image.onerror = (): void => {
      reject(new Error(`Failed to load image: ${path}`));
    };

    image.src = path;
  });
}

export function createSpriteFrame(image: HTMLImageElement): SpriteFrame {
  return {
    image,
    width: image.naturalWidth,
    height: image.naturalHeight,
  };
}

export async function loadSpriteAnimation(
  paths: string[],
  frameDuration: number,
  loop: boolean = true,
): Promise<SpriteAnimation> {
  if (paths.length === 0) {
    throw new Error("Sprite animation must contain at least one frame");
  }

  if (frameDuration <= 0) {
    throw new Error("Frame duration must be greater than zero");
  }

  const images = await Promise.all(paths.map(loadImage));

  return {
    frames: images.map(createSpriteFrame),
    frameCount: images.length,
    frameDuration,
    loop,
  };
}
