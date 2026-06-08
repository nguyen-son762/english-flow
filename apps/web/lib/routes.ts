export const routes = {
  home: "/",
  login: "/login",
  register: "/register",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",
  dashboard: "/dashboard",
  notebook: "/notebook",
  vocabulary: "/vocabulary",
  vocabularyDetail: (slug: string, vocabularyId: string) => `/vocabulary/${slug}/${vocabularyId}`,
  vocabularyTopic: (slug: string) => `/vocabulary/${slug}`,
  adminDashboard: "/admin/dashboard",
  adminTopics: "/admin/topics",
  adminVocabularies: "/admin/vocabularies"
} as const;
