
import { useState } from 'react';

import DashboardLayout from '../../../components/dashboard/DashboardLayout/DashboardLayout';
import candidateNavigation from '../../../data/candidateNavigation';

import './Notifications.css';

const initialNotifications = [
  {
    id: 1,
    title: 'Your application is under review',
    message:
      'PixelCraft Studios has started reviewing your application for the Frontend Developer position.',
    category: 'Applications',
    date: 'Dec 16, 2026',
    time: '10:30 AM',
    read: false,
  },
  {
    id: 2,
    title: 'You have been shortlisted!',
    message:
      'Vertex Solutions has shortlisted your application for the Backend Developer position.',
    category: 'Applications',
    date: 'Dec 15, 2026',
    time: '02:15 PM',
    read: false,
  },
  {
    id: 3,
    title: 'Complete your profile',
    message:
      'A complete profile helps employers understand your experience and skills.',
    category: 'Account',
    date: 'Dec 14, 2026',
    time: '09:00 AM',
    read: true,
  },
  {
    id: 4,
    title: 'New opportunities are waiting',
    message:
      'New software development jobs matching your interests have been posted.',
    category: 'Jobs',
    date: 'Dec 13, 2026',
    time: '11:45 AM',
    read: true,
  },
  {
    id: 5,
    title: 'Application update',
    message:
      'Your application for the Digital Marketing Specialist position has been updated.',
    category: 'Applications',
    date: 'Dec 12, 2026',
    time: '04:20 PM',
    read: false,
  },
];

function Notifications() {
  const [notifications, setNotifications] = useState(
    initialNotifications
  );

  const [activeFilter, setActiveFilter] = useState('All');

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const filteredNotifications = notifications.filter(
    (notification) => {
      if (activeFilter === 'Unread') {
        return !notification.read;
      }

      if (activeFilter === 'Read') {
        return notification.read;
      }

      return true;
    }
  );

  const markAsRead = (notificationId) => {
    setNotifications((previousNotifications) =>
      previousNotifications.map((notification) =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((previousNotifications) =>
      previousNotifications.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const deleteNotification = (notificationId) => {
    setNotifications((previousNotifications) =>
      previousNotifications.filter(
        (notification) => notification.id !== notificationId
      )
    );
  };

  return (
    <DashboardLayout
      title="Candidate"
      navigation={candidateNavigation}
    >
      <div className="notifications-page">
        <header className="notifications-header">
          <div>
            <span className="dashboard-eyebrow">
              YOUR ACTIVITY
            </span>
            <h1>Notifications</h1>
            <p>
              Stay informed about your applications and account.
            </p>
          </div>

          <button
            type="button"
            className="mark-all-read"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
          >
            Mark all as read
          </button>
        </header>

        <section className="notifications-summary">
          <div>
            <span>Total notifications</span>
            <strong>{notifications.length}</strong>
          </div>

          <div>
            <span>Unread notifications</span>
            <strong>{unreadCount}</strong>
          </div>
        </section>

        <section className="notifications-content">
          <div className="notifications-toolbar">
            <h2>Recent activity</h2>

            <div className="notification-filters">
              {['All', 'Unread', 'Read'].map((filter) => (
                <button
                  type="button"
                  key={filter}
                  className={
                    activeFilter === filter ? 'active' : ''
                  }
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {filteredNotifications.length > 0 ? (
            <div className="notifications-list">
              {filteredNotifications.map((notification) => (
                <article
                  key={notification.id}
                  className={`notification-item ${
                    notification.read ? 'read' : 'unread'
                  }`}
                >
                  <div className="notification-indicator">
                    <span>
                      {notification.category === 'Applications'
                        ? '▤'
                        : notification.category === 'Account'
                          ? '○'
                          : '✦'}
                    </span>
                  </div>

                  <div className="notification-details">
                    <div className="notification-meta">
                      <span className="notification-category">
                        {notification.category}
                      </span>

                      {!notification.read && (
                        <span className="unread-label">NEW</span>
                      )}
                    </div>

                    <h3>{notification.title}</h3>

                    <p>{notification.message}</p>

                    <span className="notification-time">
                      {notification.date} · {notification.time}
                    </span>
                  </div>

                  <div className="notification-actions">
                    {!notification.read && (
                      <button
                        type="button"
                        onClick={() => markAsRead(notification.id)}
                      >
                        Mark as read
                      </button>
                    )}

                    <button
                      type="button"
                      className="notification-delete"
                      onClick={() =>
                        deleteNotification(notification.id)
                      }
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="notifications-empty">
              <span>♧</span>
              <h3>
                {activeFilter === 'Unread'
                  ? 'All caught up!'
                  : activeFilter === 'Read'
                    ? 'No read notifications'
                    : 'No notifications yet'}
              </h3>
              <p>
                {activeFilter === 'Unread'
                  ? 'You have no unread notifications.'
                  : 'Your notifications will appear here when there is activity.'}
              </p>
            </div>
          )}
        </section>
      </div>
    </DashboardLayout>
  );
}

export default Notifications;
