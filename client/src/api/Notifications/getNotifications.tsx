import { BASE_URL } from "../../constants/config";
import type { Notification } from "../../interfaces";
import { notifyError } from "../../utils/toast";

export async function fetchNotifications(): Promise<Notification[]> {
  const res = await fetch(`${BASE_URL}/notifications`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  if (!res.ok) notifyError("Failed to fetch notifications");

  const data = await res.json();
  const notifications: Notification[] = data.notifications.map((n: any) => ({
    ...n,
    recipients: n.recipients.map((r: any) => ({
      userId: r.userId.toString(),
      isRead: r.isRead,
    })),
  }));

  return notifications;
}

export async function markNotificationAsRead(
  notificationId: string
): Promise<Notification> {
  const res = await fetch(`${BASE_URL}/notifications/${notificationId}/read`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  if (!res.ok) notifyError("Failed to update notification");

  const data = await res.json();
  return data.notification;
}
