import {
  collection,
  deleteDoc,
  doc,
  documentId,
  getDocs,
  increment,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import {
  GUIDE_LIMITS,
  type CommunityGuide,
  type DifficultyType,
  type ElementType,
  type RoleType,
} from '../data/types';

export interface GuideFormInput {
  title: string;
  characterId: string;
  characterName: string;
  role: RoleType;
  element: ElementType;
  difficulty: DifficultyType;
  patchVersion: string;
  weaponType: string;
  weaponName: string;
  armorSet: string;
  armorPieces: string[];
  visageCore: string;
  visageCards: string[];
  visageSet: string;
  visageDistribution: string;
  buddyName: string;
  prioritySkills: string[];
  rotationSteps: string[];
  recommendedItems: string[];
  squadmates: string[];
  summary: string;
  hasAltBuild: boolean;
  altScenario: string;
  altTitle: string;
  altWeaponName: string;
  altArmorSet: string;
  altVisageCore: string;
  altBuddyName: string;
  altNotes: string;
}

const VALID_ID_RE = /^[a-zA-Z0-9_-]+$/;

function sanitizeText(val: string, maxLen: number): string {
  return val.trim().slice(0, maxLen);
}

function sanitizeList(items: string[], maxItems: number, maxItemLen: number): string[] {
  return items
    .map((item) => item.trim().slice(0, maxItemLen))
    .filter((item) => item.length > 0)
    .slice(0, maxItems);
}

export function makeSafeGuideId(characterId: string): string {
  const cleanChar = characterId.toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 20) || 'build';
  const rand = Math.random().toString(36).slice(2, 10);
  return `${cleanChar}_${Date.now()}_${rand}`;
}

export function validateGuideInput(input: GuideFormInput): string | null {
  const title = input.title.trim();
  if (title.length < GUIDE_LIMITS.TITLE_MIN) {
    return `O título precisa ter pelo menos ${GUIDE_LIMITS.TITLE_MIN} caracteres.`;
  }
  if (!input.characterId || !input.characterName) {
    return 'Selecione um personagem.';
  }
  if (!input.weaponName.trim()) {
    return 'Selecione ou informe a arma recomendada.';
  }
  if (!input.armorSet.trim()) {
    return 'Selecione ou informe o conjunto de armadura recomendado.';
  }
  if (!input.visageCore.trim()) {
    return 'Selecione o Visage principal (Core).';
  }
  const skills = sanitizeList(input.prioritySkills, GUIDE_LIMITS.SKILLS_MAX, GUIDE_LIMITS.STEP_MAX);
  if (skills.length < GUIDE_LIMITS.SKILLS_MIN) {
    return 'Adicione pelo menos 1 skill prioritária.';
  }
  const steps = sanitizeList(input.rotationSteps, GUIDE_LIMITS.ROTATION_MAX, GUIDE_LIMITS.STEP_MAX);
  if (steps.length < GUIDE_LIMITS.ROTATION_MIN) {
    return 'Adicione pelo menos 1 passo na ordem de rotação das skills.';
  }
  const summary = input.summary.trim();
  if (summary.length < GUIDE_LIMITS.SUMMARY_MIN) {
    return `O resumo da estratégia precisa ter pelo menos ${GUIDE_LIMITS.SUMMARY_MIN} caracteres.`;
  }
  if (input.hasAltBuild && !input.altScenario.trim()) {
    return 'Informe o cenário da segunda build (ex: F2P, Solo ou Co-op).';
  }
  return null;
}

function docToGuide(data: Record<string, unknown>): CommunityGuide {
  const createdAt = data.createdAt as Timestamp | undefined;
  const updatedAt = data.updatedAt as Timestamp | undefined;
  return {
    id: String(data.id ?? ''),
    authorId: String(data.authorId ?? ''),
    authorName: String(data.authorName ?? 'Caçador'),
    title: String(data.title ?? ''),
    characterId: String(data.characterId ?? ''),
    characterName: String(data.characterName ?? ''),
    role: (data.role as RoleType) ?? 'Flex',
    element: (data.element as ElementType) ?? 'Flex',
    difficulty: (data.difficulty as DifficultyType) ?? 'Intermediário',
    patchVersion: String(data.patchVersion ?? 'S1 · Dez 2026'),
    weaponType: String(data.weaponType ?? ''),
    weaponName: String(data.weaponName ?? ''),
    armorSet: String(data.armorSet ?? ''),
    armorPieces: Array.isArray(data.armorPieces) ? data.armorPieces.map(String) : [],
    visageCore: String(data.visageCore ?? ''),
    visageCards: Array.isArray(data.visageCards) ? data.visageCards.map(String) : [],
    visageSet: String(data.visageSet ?? ''),
    visageDistribution: String(data.visageDistribution ?? '4-3-3-1-1'),
    buddyName: String(data.buddyName ?? ''),
    prioritySkills: Array.isArray(data.prioritySkills) ? data.prioritySkills.map(String) : [],
    rotationSteps: Array.isArray(data.rotationSteps) ? data.rotationSteps.map(String) : [],
    recommendedItems: Array.isArray(data.recommendedItems) ? data.recommendedItems.map(String) : [],
    squadmates: Array.isArray(data.squadmates) ? data.squadmates.map(String) : [],
    summary: String(data.summary ?? ''),
    hasAltBuild: Boolean(data.hasAltBuild),
    altScenario: String(data.altScenario ?? ''),
    altTitle: String(data.altTitle ?? ''),
    altWeaponName: String(data.altWeaponName ?? ''),
    altArmorSet: String(data.altArmorSet ?? ''),
    altVisageCore: String(data.altVisageCore ?? ''),
    altBuddyName: String(data.altBuddyName ?? ''),
    altNotes: String(data.altNotes ?? ''),
    likesCount: typeof data.likesCount === 'number' ? data.likesCount : 0,
    status: (data.status as 'published' | 'archived') ?? 'published',
    createdAtMs: createdAt?.toMillis ? createdAt.toMillis() : Date.now(),
    updatedAtMs: updatedAt?.toMillis ? updatedAt.toMillis() : Date.now(),
    isReference: false,
  };
}

export async function fetchPublishedGuides(): Promise<CommunityGuide[]> {
  const path = 'guides';
  try {
    const q = query(
      collection(db, path),
      where('status', '==', 'published'),
      orderBy('createdAt', 'desc'),
      orderBy(documentId(), 'desc'),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => docToGuide(d.data() as Record<string, unknown>));
  } catch (error) {
    try {
      const qFallback = query(
        collection(db, path),
        where('status', '==', 'published'),
        limit(50)
      );
      const snap = await getDocs(qFallback);
      return snap.docs
        .map((d) => docToGuide(d.data() as Record<string, unknown>))
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
    } catch (innerError) {
      handleFirestoreError(innerError ?? error, OperationType.LIST, path);
    }
  }
}

export async function fetchUserLikedGuideIds(uid: string): Promise<Set<string>> {
  const path = 'guideLikes';
  try {
    const q = query(
      collection(db, path),
      where('userId', '==', uid),
      limit(100)
    );
    const snap = await getDocs(q);
    const ids = new Set<string>();
    snap.docs.forEach((d) => {
      const guideId = (d.data() as { guideId?: string }).guideId;
      if (guideId) ids.add(guideId);
    });
    return ids;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function upsertUserProfile(user: {
  uid: string;
  displayName: string | null;
  photoURL: string | null;
}): Promise<void> {
  if (!VALID_ID_RE.test(user.uid)) return;
  const path = `users/${user.uid}`;
  try {
    await setDoc(
      doc(db, 'users', user.uid),
      {
        uid: user.uid,
        displayName: sanitizeText(user.displayName || 'Caçador', GUIDE_LIMITS.AUTHOR_NAME_MAX),
        photoURL: sanitizeText(user.photoURL || '', 300),
        favoriteWeapon: '',
        updatedAt: serverTimestamp(),
      },
      { merge: false }
    );
  } catch (error) {
    console.warn('Could not sync user profile:', path, error);
  }
}

export async function createCommunityGuide(
  input: GuideFormInput,
  user: { uid: string; displayName: string | null }
): Promise<string> {
  const guideId = makeSafeGuideId(input.characterId);
  const path = `guides/${guideId}`;
  const payload = {
    id: guideId,
    authorId: user.uid,
    authorName: sanitizeText(user.displayName || 'Caçador', GUIDE_LIMITS.AUTHOR_NAME_MAX),
    title: sanitizeText(input.title, GUIDE_LIMITS.TITLE_MAX),
    characterId: sanitizeText(input.characterId.toLowerCase(), 50),
    characterName: sanitizeText(input.characterName, 50),
    role: input.role,
    element: input.element,
    difficulty: input.difficulty,
    patchVersion: sanitizeText(input.patchVersion || 'S1 · Dez 2026', GUIDE_LIMITS.PATCH_VERSION_MAX),
    weaponType: sanitizeText(input.weaponType, GUIDE_LIMITS.WEAPON_TYPE_MAX),
    weaponName: sanitizeText(input.weaponName, GUIDE_LIMITS.WEAPON_MAX),
    armorSet: sanitizeText(input.armorSet, GUIDE_LIMITS.ARMOR_SET_MAX),
    armorPieces: sanitizeList(input.armorPieces, GUIDE_LIMITS.ARMOR_PIECES_MAX, GUIDE_LIMITS.STEP_MAX),
    visageCore: sanitizeText(input.visageCore, GUIDE_LIMITS.VISAGE_CORE_MAX),
    visageCards: sanitizeList(input.visageCards, GUIDE_LIMITS.VISAGE_CARDS_MAX, GUIDE_LIMITS.VISAGE_CORE_MAX),
    visageSet: sanitizeText(input.visageSet, GUIDE_LIMITS.VISAGE_SET_MAX),
    visageDistribution: sanitizeText(input.visageDistribution || '4-3-3-1-1', GUIDE_LIMITS.VISAGE_DIST_MAX),
    buddyName: sanitizeText(input.buddyName, GUIDE_LIMITS.BUDDY_NAME_MAX),
    prioritySkills: sanitizeList(input.prioritySkills, GUIDE_LIMITS.SKILLS_MAX, GUIDE_LIMITS.STEP_MAX),
    rotationSteps: sanitizeList(input.rotationSteps, GUIDE_LIMITS.ROTATION_MAX, GUIDE_LIMITS.STEP_MAX),
    recommendedItems: sanitizeList(input.recommendedItems, GUIDE_LIMITS.ITEMS_MAX, GUIDE_LIMITS.STEP_MAX),
    squadmates: sanitizeList(input.squadmates, GUIDE_LIMITS.SQUAD_MAX, 50),
    summary: sanitizeText(input.summary, GUIDE_LIMITS.SUMMARY_MAX),
    hasAltBuild: Boolean(input.hasAltBuild),
    altScenario: input.hasAltBuild ? sanitizeText(input.altScenario, GUIDE_LIMITS.ALT_SCENARIO_MAX) : '',
    altTitle: input.hasAltBuild ? sanitizeText(input.altTitle, GUIDE_LIMITS.ALT_TITLE_MAX) : '',
    altWeaponName: input.hasAltBuild ? sanitizeText(input.altWeaponName, GUIDE_LIMITS.WEAPON_MAX) : '',
    altArmorSet: input.hasAltBuild ? sanitizeText(input.altArmorSet, GUIDE_LIMITS.ARMOR_SET_MAX) : '',
    altVisageCore: input.hasAltBuild ? sanitizeText(input.altVisageCore, GUIDE_LIMITS.VISAGE_CORE_MAX) : '',
    altBuddyName: input.hasAltBuild ? sanitizeText(input.altBuddyName, GUIDE_LIMITS.BUDDY_NAME_MAX) : '',
    altNotes: input.hasAltBuild ? sanitizeText(input.altNotes, GUIDE_LIMITS.ALT_NOTES_MAX) : '',
    likesCount: 0,
    status: 'published' as const,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'guides', guideId), payload);
    return guideId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateCommunityGuide(
  guideId: string,
  input: GuideFormInput,
  authorName: string
): Promise<void> {
  const path = `guides/${guideId}`;
  const payload = {
    authorName: sanitizeText(authorName || 'Caçador', GUIDE_LIMITS.AUTHOR_NAME_MAX),
    title: sanitizeText(input.title, GUIDE_LIMITS.TITLE_MAX),
    characterId: sanitizeText(input.characterId.toLowerCase(), 50),
    characterName: sanitizeText(input.characterName, 50),
    role: input.role,
    element: input.element,
    difficulty: input.difficulty,
    patchVersion: sanitizeText(input.patchVersion || 'S1 · Dez 2026', GUIDE_LIMITS.PATCH_VERSION_MAX),
    weaponType: sanitizeText(input.weaponType, GUIDE_LIMITS.WEAPON_TYPE_MAX),
    weaponName: sanitizeText(input.weaponName, GUIDE_LIMITS.WEAPON_MAX),
    armorSet: sanitizeText(input.armorSet, GUIDE_LIMITS.ARMOR_SET_MAX),
    armorPieces: sanitizeList(input.armorPieces, GUIDE_LIMITS.ARMOR_PIECES_MAX, GUIDE_LIMITS.STEP_MAX),
    visageCore: sanitizeText(input.visageCore, GUIDE_LIMITS.VISAGE_CORE_MAX),
    visageCards: sanitizeList(input.visageCards, GUIDE_LIMITS.VISAGE_CARDS_MAX, GUIDE_LIMITS.VISAGE_CORE_MAX),
    visageSet: sanitizeText(input.visageSet, GUIDE_LIMITS.VISAGE_SET_MAX),
    visageDistribution: sanitizeText(input.visageDistribution || '4-3-3-1-1', GUIDE_LIMITS.VISAGE_DIST_MAX),
    buddyName: sanitizeText(input.buddyName, GUIDE_LIMITS.BUDDY_NAME_MAX),
    prioritySkills: sanitizeList(input.prioritySkills, GUIDE_LIMITS.SKILLS_MAX, GUIDE_LIMITS.STEP_MAX),
    rotationSteps: sanitizeList(input.rotationSteps, GUIDE_LIMITS.ROTATION_MAX, GUIDE_LIMITS.STEP_MAX),
    recommendedItems: sanitizeList(input.recommendedItems, GUIDE_LIMITS.ITEMS_MAX, GUIDE_LIMITS.STEP_MAX),
    squadmates: sanitizeList(input.squadmates, GUIDE_LIMITS.SQUAD_MAX, 50),
    summary: sanitizeText(input.summary, GUIDE_LIMITS.SUMMARY_MAX),
    hasAltBuild: Boolean(input.hasAltBuild),
    altScenario: input.hasAltBuild ? sanitizeText(input.altScenario, GUIDE_LIMITS.ALT_SCENARIO_MAX) : '',
    altTitle: input.hasAltBuild ? sanitizeText(input.altTitle, GUIDE_LIMITS.ALT_TITLE_MAX) : '',
    altWeaponName: input.hasAltBuild ? sanitizeText(input.altWeaponName, GUIDE_LIMITS.WEAPON_MAX) : '',
    altArmorSet: input.hasAltBuild ? sanitizeText(input.altArmorSet, GUIDE_LIMITS.ARMOR_SET_MAX) : '',
    altVisageCore: input.hasAltBuild ? sanitizeText(input.altVisageCore, GUIDE_LIMITS.VISAGE_CORE_MAX) : '',
    altBuddyName: input.hasAltBuild ? sanitizeText(input.altBuddyName, GUIDE_LIMITS.BUDDY_NAME_MAX) : '',
    altNotes: input.hasAltBuild ? sanitizeText(input.altNotes, GUIDE_LIMITS.ALT_NOTES_MAX) : '',
    status: 'published' as const,
    updatedAt: serverTimestamp(),
  };

  try {
    await updateDoc(doc(db, 'guides', guideId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteCommunityGuide(guideId: string): Promise<void> {
  const path = `guides/${guideId}`;
  try {
    await deleteDoc(doc(db, 'guides', guideId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function toggleGuideLike(
  guideId: string,
  userId: string,
  currentlyLiked: boolean
): Promise<void> {
  const likeId = `${guideId}_${userId}`;
  const path = `guideLikes/${likeId}`;
  const batch = writeBatch(db);
  const likeRef = doc(db, 'guideLikes', likeId);
  const guideRef = doc(db, 'guides', guideId);

  if (currentlyLiked) {
    batch.delete(likeRef);
    batch.update(guideRef, { likesCount: increment(-1) });
  } else {
    batch.set(likeRef, {
      guideId,
      userId,
      createdAt: serverTimestamp(),
    });
    batch.update(guideRef, { likesCount: increment(1) });
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
