import { getDb } from "./mongodb";

export const DEFAULT_ACTIVE_RESUME_ID = "1PRPbcnMlDVuROMaDTuqLgVOV4BhmcFHr";
const SETTINGS_COLLECTION = "settings";
const RESUME_DOC_ID = "resume";

export interface ActiveResumeState {
  _id: string;
  activeResumeId: string;
  activeResumeName?: string;
  activeResumeFileTitle?: string;
  updatedAt: string;
}

interface StoredResumeDoc {
  _id: string;
  activeResumeId: string;
  activeResumeName?: string;
  activeResumeFileTitle?: string;
  updatedAt: Date | string;
}

export async function getActiveResumeState(): Promise<{
  state: ActiveResumeState;
  source: "mongodb" | "fallback";
}> {
  try {
    const db = await getDb();
    const doc = await db
      .collection<StoredResumeDoc>(SETTINGS_COLLECTION)
      .findOne({ _id: RESUME_DOC_ID });

    if (doc && typeof doc.activeResumeId === "string" && doc.activeResumeId.trim()) {
      return {
        state: {
          _id: RESUME_DOC_ID,
          activeResumeId: doc.activeResumeId.trim(),
          activeResumeName: doc.activeResumeName,
          activeResumeFileTitle: doc.activeResumeFileTitle,
          updatedAt:
            doc.updatedAt instanceof Date
              ? doc.updatedAt.toISOString()
              : String(doc.updatedAt || new Date().toISOString()),
        },
        source: "mongodb",
      };
    }

    return {
      state: {
        _id: RESUME_DOC_ID,
        activeResumeId: DEFAULT_ACTIVE_RESUME_ID,
        updatedAt: new Date(0).toISOString(),
      },
      source: "mongodb",
    };
  } catch (err) {
    console.error("[resume-store] Failed to fetch active resume from MongoDB:", err);
    return {
      state: {
        _id: RESUME_DOC_ID,
        activeResumeId: DEFAULT_ACTIVE_RESUME_ID,
        updatedAt: new Date(0).toISOString(),
      },
      source: "fallback",
    };
  }
}

export async function setActiveResumeState(input: {
  id: string;
  name?: string;
  fileTitle?: string;
}): Promise<ActiveResumeState> {
  const db = await getDb();
  const now = new Date();
  const cleanId = input.id.trim();

  const updateFields: Record<string, unknown> = {
    activeResumeId: cleanId,
    updatedAt: now,
  };
  if (typeof input.name === "string" && input.name.trim()) {
    updateFields.activeResumeName = input.name.trim();
  }
  if (typeof input.fileTitle === "string" && input.fileTitle.trim()) {
    updateFields.activeResumeFileTitle = input.fileTitle.trim();
  }

  await db.collection<StoredResumeDoc>(SETTINGS_COLLECTION).updateOne(
    { _id: RESUME_DOC_ID },
    { $set: updateFields },
    { upsert: true }
  );

  return {
    _id: RESUME_DOC_ID,
    activeResumeId: cleanId,
    activeResumeName: updateFields.activeResumeName as string | undefined,
    activeResumeFileTitle: updateFields.activeResumeFileTitle as string | undefined,
    updatedAt: now.toISOString(),
  };
}
