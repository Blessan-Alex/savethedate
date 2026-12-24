const READY_TIMEOUT_MS = 12_000;

function onceMediaReady(
  el: HTMLMediaElement,
  event: "canplay" | "loadeddata" = "canplay",
): Promise<void> {
  if (el.readyState >= (event === "canplay" ? HTMLMediaElement.HAVE_FUTURE_DATA : HTMLMediaElement.HAVE_CURRENT_DATA)) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const done = () => {
      el.removeEventListener(event, done);
      resolve();
    };
    el.addEventListener(event, done, { once: true });
  });
}

export async function waitForBothMedia(
  video: HTMLVideoElement,
  audio: HTMLAudioElement | null,
): Promise<void> {
  const timeout = new Promise<void>((resolve) =>
    setTimeout(resolve, READY_TIMEOUT_MS),
  );

  const loads = [
    onceMediaReady(video, "canplay"),
    audio ? onceMediaReady(audio, "canplay") : Promise.resolve(),
  ];

  await Promise.race([Promise.all(loads), timeout]);
}