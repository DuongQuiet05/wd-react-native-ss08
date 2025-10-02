import AsyncStorage from "@react-native-async-storage/async-storage";

/** V1: { name: "John Doe" }
 *  V2: { user: { firstName: string; lastName: string }, version: 2 }
 */
const STORAGE_KEY_V2 = "userData"; // key mới
const LEGACY_KEYS = ["user", "userName", "username"]; // nếu app cũ dùng các key này

export type UserV2 = {
  user: { firstName: string; lastName: string };
  version: 2;
};

function splitName(full: string) {
  const parts = full.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { firstName: "", lastName: "" };
  if (parts.length === 1) return { firstName: parts[0], lastName: "" };
  return { firstName: parts[0], lastName: parts.slice(1).join(" ") };
}

export async function migrateUserDataIfNeeded(): Promise<void> {
  const rawV2 = await AsyncStorage.getItem(STORAGE_KEY_V2);
  if (rawV2) {
    try {
      const parsed = JSON.parse(rawV2);
      if (parsed?.version === 2 && parsed?.user) return;
    } catch {}
  }

  let legacyRaw: string | null = null;
  let legacyKeyUsed: string | null = null;

  for (const k of [STORAGE_KEY_V2, ...LEGACY_KEYS]) {
    const r = await AsyncStorage.getItem(k);
    if (r) {
      legacyRaw = r;
      legacyKeyUsed = k;
      break;
    }
  }
  if (!legacyRaw) return;

  try {
    const parsed = JSON.parse(legacyRaw);

    if (parsed && typeof parsed.name === "string") {
      const { firstName, lastName } = splitName(parsed.name);
      const v2: UserV2 = { user: { firstName, lastName }, version: 2 };
      await AsyncStorage.setItem(STORAGE_KEY_V2, JSON.stringify(v2));
      if (legacyKeyUsed && legacyKeyUsed !== STORAGE_KEY_V2) {
        await AsyncStorage.removeItem(legacyKeyUsed);
      }
      return;
    }

    if (parsed?.version === 2 && parsed?.user) {
      await AsyncStorage.setItem(STORAGE_KEY_V2, legacyRaw);
      if (legacyKeyUsed && legacyKeyUsed !== STORAGE_KEY_V2) {
        await AsyncStorage.removeItem(legacyKeyUsed);
      }
      return;
    }

    if (typeof parsed === "string") {
      const { firstName, lastName } = splitName(parsed);
      const v2: UserV2 = { user: { firstName, lastName }, version: 2 };
      await AsyncStorage.setItem(STORAGE_KEY_V2, JSON.stringify(v2));
      if (legacyKeyUsed && legacyKeyUsed !== STORAGE_KEY_V2) {
        await AsyncStorage.removeItem(legacyKeyUsed);
      }
      return;
    }
  } catch {
    const { firstName, lastName } = splitName(legacyRaw!);
    const v2: UserV2 = { user: { firstName, lastName }, version: 2 };
    await AsyncStorage.setItem(STORAGE_KEY_V2, JSON.stringify(v2));
    if (legacyKeyUsed && legacyKeyUsed !== STORAGE_KEY_V2) {
      await AsyncStorage.removeItem(legacyKeyUsed);
    }
  }
}

export async function loadUserV2(): Promise<UserV2 | null> {
  await migrateUserDataIfNeeded();
  const raw = await AsyncStorage.getItem(STORAGE_KEY_V2);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    return parsed?.version === 2 ? (parsed as UserV2) : null;
  } catch {
    return null;
  }
}

export async function saveUserV2(firstName: string, lastName: string) {
  const v2: UserV2 = { user: { firstName, lastName }, version: 2 };
  await AsyncStorage.setItem(STORAGE_KEY_V2, JSON.stringify(v2));
}
