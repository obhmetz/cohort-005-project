import { MAX_NOTE_LENGTH } from "~/lib/notes";

export type NoteDraft = {
  /** Characters that count against the limit: the server saves the trimmed body. */
  length: number;
  max: number;
  tooLong: boolean;
  empty: boolean;
  /** Differs from what is saved, so there is something to save. */
  unsaved: boolean;
  canSave: boolean;
};

export function readDraft(draft: string, saved: string | null): NoteDraft {
  const trimmed = draft.trim();
  const length = trimmed.length;
  const tooLong = length > MAX_NOTE_LENGTH;
  const empty = length === 0;
  const unsaved = trimmed !== (saved ?? "").trim();

  return {
    length,
    max: MAX_NOTE_LENGTH,
    tooLong,
    empty,
    unsaved,
    canSave: unsaved && !empty && !tooLong,
  };
}
