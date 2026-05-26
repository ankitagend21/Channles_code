import type { ImagePickerResponse } from 'react-native-image-picker';

let globalPickerInFlight = false;

/**
 * Ensures only one native image-picker session runs app-wide.
 * Prevents overlapping launchImageLibrary/launchCamera calls that can
 * trigger "Callback arg cannot be called more than once" on iOS.
 */
export async function runImagePickerSession(
  task: () => Promise<ImagePickerResponse>,
  onResult: (result: ImagePickerResponse) => Promise<void>,
): Promise<void> {
  if (globalPickerInFlight) {
    return;
  }
  globalPickerInFlight = true;
  try {
    const result = await task();
    await onResult(result);
  } finally {
    globalPickerInFlight = false;
  }
}
