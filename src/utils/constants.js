export const ROLES = {
  TEACHER: "teacher",
  PRINCIPAL: "principal",
};

export const CONTENT_STATUS = {
  PENDING: "pending",
  APPROVED: "approved",
  REJECTED: "rejected",
};

export const ALLOWED_FILE_TYPES = ["image/jpeg", "image/png", "image/gif"];
export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";
