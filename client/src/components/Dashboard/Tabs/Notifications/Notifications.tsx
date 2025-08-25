import React, { useState } from "react";
import { Bell, CheckCircle, Clock, CheckCheck } from "lucide-react";
import { useNotifications } from "../../../../context/NotificationsContext"; // Import the context
import { getIsRead } from "../../../../utils/getIsRead";

const Notifications: React.FC = () => {
  const { notifications, loading, unreadCount, markAsRead, markAllAsRead } =
    useNotifications();
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const handleMarkAsRead = async (id: string) => {
    try {
      await markAsRead(id);
    } catch (err) {
      console.error("Failed to mark notification as read:", err);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await markAllAsRead();
    } catch (err) {
      console.error("Failed to mark all notifications as read:", err);
    }
  };

  const filteredNotifications = notifications
    .filter((n) => (filter === "all" ? true : !getIsRead(n)))
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

  if (loading) {
    return (
      <div className="min-h-screen bg-base-100 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="loading loading-spinner loading-lg text-primary"></div>
          <p className="text-base-content/70">Loading notifications...</p>
        </div>
      </div>
    );
  }

  if (notifications.length === 0) {
    return (
      <div className="min-h-screen bg-base-100">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="bg-base-200 rounded-2xl p-12 text-center">
            <div className="w-24 h-24 mx-auto mb-6 bg-base-300 rounded-full flex items-center justify-center">
              <Bell className="w-12 h-12 text-base-content/40" />
            </div>
            <h3 className="text-2xl font-bold text-base-content mb-2">
              No notifications yet
            </h3>
            <p className="text-base-content/60">
              When you receive notifications, they'll appear here
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-100">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Bell className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-base-content">
                Notifications
              </h1>
              <p className="text-base-content/60 mt-1">
                {unreadCount > 0
                  ? `${unreadCount} unread notifications`
                  : "All caught up!"}
              </p>
            </div>
          </div>

          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllAsRead}
              className="btn btn-primary btn-sm gap-2"
            >
              <CheckCheck className="w-4 h-4" />
              Mark all as read
            </button>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="tabs tabs-boxed mb-6 bg-base-200 p-1">
          <button
            className={`tab flex-1 ${filter === "all" ? "tab-active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All ({notifications.length})
          </button>
          <button
            className={`tab flex-1 ${filter === "unread" ? "tab-active" : ""}`}
            onClick={() => setFilter("unread")}
          >
            Unread ({unreadCount})
          </button>
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {filteredNotifications.length === 0 ? (
            <div className="bg-base-200 rounded-2xl p-8 text-center">
              <Clock className="w-12 h-12 text-base-content/40 mx-auto mb-4" />
              <p className="text-base-content/60">
                {filter === "unread"
                  ? "No unread notifications"
                  : "No notifications found"}
              </p>
            </div>
          ) : (
            filteredNotifications.map((notification) => {
              const isRead = getIsRead(notification);
              const timeAgo = getTimeAgo(notification.createdAt);

              return (
                <div
                  key={notification._id}
                  className={`group relative bg-base-200 rounded-2xl p-6 border-2 transition-all duration-300 hover:shadow-lg ${
                    isRead
                      ? "border-transparent opacity-75"
                      : "border-primary/20 bg-primary/5"
                  }`}
                >
                  {/* Unread indicator */}
                  {!isRead && (
                    <div className="absolute top-4 right-4 w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                  )}

                  {/* Notification content */}
                  <div className="flex items-start space-x-4">
                    <div
                      className={`p-3 rounded-xl ${
                        isRead ? "bg-base-300" : "bg-primary/10"
                      }`}
                    >
                      <Bell
                        className={`w-5 h-5 ${
                          isRead ? "text-base-content/60" : "text-primary"
                        }`}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      {notification.title && (
                        <h3
                          className={`font-semibold mb-1 ${
                            isRead
                              ? "text-base-content/70"
                              : "text-base-content"
                          }`}
                        >
                          {notification.title}
                        </h3>
                      )}
                      <p
                        className={`text-sm leading-relaxed ${
                          isRead
                            ? "text-base-content/60"
                            : "text-base-content/80"
                        }`}
                      >
                        {notification.message}
                      </p>

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center space-x-4">
                          <span className="text-xs text-base-content/50 font-medium">
                            {timeAgo}
                          </span>
                          {isRead && (
                            <span className="inline-flex items-center gap-1 text-xs text-success">
                              <CheckCircle className="w-3 h-3" />
                              Read
                            </span>
                          )}
                        </div>

                        {!isRead && (
                          <button
                            onClick={() => handleMarkAsRead(notification._id)}
                            className="btn btn-primary btn-xs gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <CheckCircle className="w-3 h-3" />
                            Mark as read
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Statistics */}
        {notifications.length > 0 && (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="stat bg-base-200 rounded-2xl">
              <div className="stat-figure text-primary">
                <Bell className="w-8 h-8" />
              </div>
              <div className="stat-title">Total</div>
              <div className="stat-value text-primary">
                {notifications.length}
              </div>
              <div className="stat-desc">All notifications</div>
            </div>

            <div className="stat bg-base-200 rounded-2xl">
              <div className="stat-figure text-warning">
                <Clock className="w-8 h-8" />
              </div>
              <div className="stat-title">Unread</div>
              <div className="stat-value text-warning">{unreadCount}</div>
              <div className="stat-desc">Need attention</div>
            </div>

            <div className="stat bg-base-200 rounded-2xl">
              <div className="stat-figure text-success">
                <CheckCircle className="w-8 h-8" />
              </div>
              <div className="stat-title">Read</div>
              <div className="stat-value text-success">
                {notifications.length - unreadCount}
              </div>
              <div className="stat-desc">Completed</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

function getTimeAgo(dateString: string): string {
  const now = new Date();
  const date = new Date(dateString);
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return "Just now";
  } else if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes}m ago`;
  } else if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours}h ago`;
  } else if (diffInSeconds < 604800) {
    const days = Math.floor(diffInSeconds / 86400);
    return `${days}d ago`;
  } else {
    return date.toLocaleDateString();
  }
}

export default Notifications;
