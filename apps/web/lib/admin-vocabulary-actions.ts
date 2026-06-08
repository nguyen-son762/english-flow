"use server";

import { difficultyValues, type Difficulty, type VocabularyMutationInput } from "@english-flow/shared";
import { revalidatePath } from "next/cache";
import { ApiRequestError } from "@/lib/api-client";
import { createAdminVocabulary, hideAdminVocabulary, updateAdminVocabulary } from "@/lib/admin-vocabularies";
import { redirectWithParams } from "@/lib/auth";
import { routes } from "@/lib/routes";

export async function createVocabularyAction(formData: FormData) {
  const input = parseVocabularyForm(formData);

  if ("error" in input) {
    redirectWithParams(routes.adminVocabularies, { error: input.error });
  }

  try {
    await createAdminVocabulary(input);
  } catch (error) {
    redirectWithParams(routes.adminVocabularies, { error: vocabularyErrorCode(error) });
  }

  revalidatePath(routes.adminVocabularies);
  redirectWithParams(routes.adminVocabularies, { message: "vocabulary_created" });
}

export async function updateVocabularyAction(id: string, formData: FormData) {
  const input = parseVocabularyForm(formData);

  if ("error" in input) {
    redirectWithParams(routes.adminVocabularies, { error: input.error });
  }

  try {
    await updateAdminVocabulary(id, input);
  } catch (error) {
    redirectWithParams(routes.adminVocabularies, { error: vocabularyErrorCode(error) });
  }

  revalidatePath(routes.adminVocabularies);
  redirectWithParams(routes.adminVocabularies, { message: "vocabulary_updated" });
}

export async function hideVocabularyAction(id: string) {
  try {
    await hideAdminVocabulary(id);
  } catch (error) {
    redirectWithParams(routes.adminVocabularies, { error: vocabularyErrorCode(error) });
  }

  revalidatePath(routes.adminVocabularies);
  redirectWithParams(routes.adminVocabularies, { message: "vocabulary_hidden" });
}

function parseVocabularyForm(formData: FormData): VocabularyMutationInput | { error: string } {
  const topicId = textValue(formData, "topicId");
  const word = textValue(formData, "word");
  const meaningVi = textValue(formData, "meaningVi");
  const difficulty = difficultyValue(formData);

  if (!topicId) {
    return { error: "vocabulary_topic_required" };
  }

  if (!word) {
    return { error: "vocabulary_word_required" };
  }

  if (!meaningVi) {
    return { error: "vocabulary_meaning_required" };
  }

  if (!difficulty) {
    return { error: "vocabulary_difficulty_invalid" };
  }

  return {
    audioUrl: nullableTextValue(formData, "audioUrl"),
    difficulty,
    exampleSentence: nullableTextValue(formData, "exampleSentence"),
    exampleTranslation: nullableTextValue(formData, "exampleTranslation"),
    imageUrl: nullableTextValue(formData, "imageUrl"),
    isActive: formData.get("isActive") === "on",
    meaningEn: nullableTextValue(formData, "meaningEn"),
    meaningVi,
    partOfSpeech: nullableTextValue(formData, "partOfSpeech"),
    pronunciation: nullableTextValue(formData, "pronunciation"),
    topicId,
    word
  };
}

function textValue(formData: FormData, key: string) {
  const value = formData.get(key);

  if (typeof value !== "string") {
    return undefined;
  }

  const trimmed = value.trim();

  return trimmed.length ? trimmed : undefined;
}

function nullableTextValue(formData: FormData, key: string) {
  const value = formData.get(key);

  if (typeof value !== "string") {
    return undefined;
  }

  const trimmed = value.trim();

  return trimmed.length ? trimmed : null;
}

function difficultyValue(formData: FormData): Difficulty | undefined {
  const value = textValue(formData, "difficulty");

  return difficultyValues.includes(value as Difficulty) ? (value as Difficulty) : undefined;
}

function vocabularyErrorCode(error: unknown) {
  if (error instanceof ApiRequestError) {
    if (error.status === 409) {
      return "vocabulary_duplicate";
    }

    if (error.status === 401 || error.status === 403) {
      return "vocabulary_forbidden";
    }

    if (error.status === 404) {
      return "vocabulary_not_found";
    }
  }

  return "vocabulary_save_failed";
}
