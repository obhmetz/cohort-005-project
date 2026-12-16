import { describe, it, expect } from "vitest";
import { describeNoteDraft } from "../index";
import { MAX_NOTE_LENGTH } from "~/lib/notes";

describe("describeNoteDraft", () => {
  it("lets a new note be saved", () => {
    expect(describeNoteDraft("First thought", null)).toEqual({
      length: 13,
      max: MAX_NOTE_LENGTH,
      tooLong: false,
      empty: false,
      unsaved: true,
      canSave: true,
    });
  });

  it("has nothing to save when the box is empty", () => {
    const draft = describeNoteDraft("", null);
    expect(draft.empty).toBe(true);
    expect(draft.unsaved).toBe(false);
    expect(draft.canSave).toBe(false);
  });

  it("treats whitespace alone as empty", () => {
    const draft = describeNoteDraft("   \n  ", null);
    expect(draft.length).toBe(0);
    expect(draft.empty).toBe(true);
    expect(draft.canSave).toBe(false);
  });

  it("does not offer to save a note that has not changed", () => {
    const draft = describeNoteDraft("Same words", "Same words");
    expect(draft.unsaved).toBe(false);
    expect(draft.canSave).toBe(false);
  });

  it("ignores surrounding whitespace when comparing with the saved note", () => {
    expect(describeNoteDraft("  Same words \n", "Same words").unsaved).toBe(
      false
    );
    expect(describeNoteDraft("Same words", " Same words ").unsaved).toBe(false);
  });

  it("offers to save an edit to a saved note", () => {
    const draft = describeNoteDraft("Same words, more", "Same words");
    expect(draft.unsaved).toBe(true);
    expect(draft.canSave).toBe(true);
  });

  it("does not offer to save a saved note cleared to nothing", () => {
    const draft = describeNoteDraft("", "Something");
    expect(draft.unsaved).toBe(true);
    expect(draft.empty).toBe(true);
    expect(draft.canSave).toBe(false);
  });

  it("counts the trimmed body against the limit", () => {
    expect(describeNoteDraft("  abc  ", null).length).toBe(3);
  });

  it("allows a note exactly at the limit", () => {
    const draft = describeNoteDraft("a".repeat(MAX_NOTE_LENGTH), null);
    expect(draft.tooLong).toBe(false);
    expect(draft.canSave).toBe(true);
  });

  it("refuses a note one character over the limit", () => {
    const draft = describeNoteDraft("a".repeat(MAX_NOTE_LENGTH + 1), null);
    expect(draft.length).toBe(MAX_NOTE_LENGTH + 1);
    expect(draft.tooLong).toBe(true);
    expect(draft.canSave).toBe(false);
  });
});
