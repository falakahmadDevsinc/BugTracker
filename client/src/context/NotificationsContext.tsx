import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import {
  fetchNotifications,
  markNotificationAsRead,
} from "../api/Notifications/getNotifications";
import { getIsRead } from "../utils/getIsRead";
import { useAuth } from "./AuthContext";
import type { Notification } from "../interfaces";
import { notifyError } from "../utils/toast";

interface NotificationsContextType {
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  refreshNotifications: () => Promise<void>;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
}

const NotificationsContext = createContext<
  NotificationsContextType | undefined
>(undefined);

interface NotificationsProviderProps {
  children: ReactNode;
}

export const NotificationsProvider: React.FC<NotificationsProviderProps> = ({
  children,
}) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  const refreshNotifications = async () => {
    if (!isAuthenticated) return;

    try {
      setLoading(true);
      const data = await fetchNotifications();
      setNotifications(data);
    } catch (error) {
      notifyError(`Failed to fetch notifications: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id: string) => {
    try {
      await markNotificationAsRead(id);
      // Fetch fresh notifications from backend
      await refreshNotifications();
    } catch (error) {
      notifyError(`Failed to mark notification as read: ${error}`);
      throw error;
    }
  };

  const markAllAsRead = async () => {
    // Filter unread notifications to know which ones to update
    const unreadNotifications = notifications.filter((n) => !getIsRead(n));
    try {
      // Update all unread notifications on backend
      await Promise.all(
        unreadNotifications.map((n) => markNotificationAsRead(n._id))
      );
      await refreshNotifications();
    } catch (error) {
      notifyError(`Failed to mark all notifications as read: ${error}`);
      throw error;
    }
  };

  // Calculate unread count
  const unreadCount = notifications.filter((n) => !getIsRead(n)).length;

  // Load notifications on mount and set up polling
  useEffect(() => {
    if (isAuthenticated) {
      refreshNotifications();

      // Poll for updates every 30 seconds
      const interval = setInterval(refreshNotifications, 30000);
      return () => clearInterval(interval);
    } else {
      setNotifications([]);
      setLoading(false);
    }
  }, [isAuthenticated]);

  const value: NotificationsContextType = {
    notifications,
    unreadCount,
    loading,
    refreshNotifications,
    markAsRead,
    markAllAsRead,
  };

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
};

export const useNotifications = (): NotificationsContextType => {
  const context = useContext(NotificationsContext);
  if (!context) {
    throw new Error(
      "useNotifications must be used within a NotificationsProvider"
    );
  }
  return context;
};
