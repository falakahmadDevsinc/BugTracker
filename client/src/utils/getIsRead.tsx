import type { Notification } from "../interfaces";

export const getIsRead = (notification: Notification): boolean => {
  const userId = getUserIdFromToken();
  if (!userId) return false;

  const recipient = notification.recipients.find((r) => r.userId === userId);
  return recipient ? recipient.isRead : false;
};

export const getUserIdFromToken = (): string | null => {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.user._id;
  } catch (err) {
    console.error("Failed to parse token:", err);
    return null;
  }
};
