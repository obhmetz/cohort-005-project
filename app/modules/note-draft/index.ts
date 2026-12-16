import { readDraft, type NoteDraft } from "./lib/draft";

export type { NoteDraft };

/**
 * What the note editor shows for the text in the box: the character count
 * against the limit, and whether Save has anything valid to send.
 */
export function describeNoteDraft(
  draft: string,
  savedBody: string | null
): NoteDraft {
  return readDraft(draft, savedBody);
}
