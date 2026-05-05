type NetworkMessageListener = (message: string) => void;

const MESSAGE_COOLDOWN_MS = 10000;
let lastShownAt = 0;
let listener: NetworkMessageListener | null = null;

export const setNetworkMessageListener = (
  nextListener: NetworkMessageListener | null,
) => {
  listener = nextListener;
};

export const showNetworkMessage = (message: string) => {
  const now = Date.now();
  if (now - lastShownAt < MESSAGE_COOLDOWN_MS) {
    return;
  }
  lastShownAt = now;
  listener?.(message);
};

