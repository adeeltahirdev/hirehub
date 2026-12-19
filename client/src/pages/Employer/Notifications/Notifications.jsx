
import { useMemo, useState } from 'react';
import DashboardLayout from '../../../components/dashboard/DashboardLayout/DashboardLayout';
import employerNavigation from '../../../data/employerNavigation';
import './Notifications.css';

const initialNotifications = [
  {
    id: 1,
    type: 'Application',
    title: 'New application received',
    message: 'Sarah Johnson applied for your Frontend Developer position.',
    time: '10 minutes ago',
    read: false,
  },
  {
    id: 2,
    type: 'Application',
    title: 'New application received',
    message: 'Daniel Smith applied for your Backend Developer position.',
    time: '2 hours ago',
    read: false,
  },
  {
    id: 3,
    type: 'Company',
    title: 'Company profile approved',
    message: 'Your company profile has been reviewed and approved.',
    time: 'Yesterday',
    read: true,
  },
  {
    id: 4,
    type: 'Job',
    title: 'Job posting published',
    message: 'Your Frontend Developer job posting is now visible to candidates.',
    time: 'Yesterday',
    read: true,
  },
  {
    id: 5,
    type: 'Job',
    title: 'Job expiration reminder',
    message: 'Your Digital Marketing Specialist listing is approaching its application deadline.',
    time: '2 days ago',
    read: false,
  },
  {
    id: 6,
    type: 'Application',
    title: 'Candidate shortlisted',
    message: 'Emily Carter has been shortlisted for your UI/UX Designer position.',
    time: '3 days ago',
    read: true,
  },
  {
    id: 7,
    type: 'Company',
    title: 'Company information required',
    message: 'Please review your company contact information to keep your profile up to date.',
    time: '4 days ago',
    read: true,
  },
];

const filters = ['All', 'Unread', 'Read'];

function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeCategory, setActiveCategory] = useState('All');

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const filteredNotifications = useMemo(() => {
    return notifications.filter((notification) => {
      const matchesReadStatus =
        activeFilter === 'All' ||
        (activeFilter === 'Unread' && !notification.read) ||
        (activeFilter === 'Read' && notification.read);

      const matchesCategory =
        activeCategory === 'All' ||
        notification.type === activeCategory;

      return matchesReadStatus && matchesCategory;
    });
  }, [notifications, activeFilter, activeCategory]);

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

  const getCategoryIcon = (type) => {
    const icons = {
      Application: '▤',
      Company: '▦',
      Job: '▣',
    };

    return icons[type] || '○';
  };

  return (
    <DashboardLayout
      title="Employer Portal"
      navigation={employerNavigation}
    >
      <div className="employer-notifications-page">
        <div className="employer-notifications-header">
          <div>
            <p className="employer-notifications-eyebrow">
              ACCOUNT ACTIVITY
            </p>
            <h1>Notifications</h1>
            <p>Stay updated on applications, jobs, and company activity.</p>
          </div>

          {unreadCount > 0 && (
            <button
              type="button"
              className="mark-all-read-button"
              onClick={markAllAsRead}
            >
              Mark all as read
            </button>
          )}
        </div>

        <div className="employer-notification-summary">
          <div>
            <span>All notifications</span>
            <strong>{notifications.length}</strong>
          </div>

          <div>
            <span>Unread notifications</span>
            <strong>{unreadCount}</strong>
          </div>
        </div>

        <section className="employer-notifications-content">
          <div className="employer-notification-toolbar">
            <h2>Your activity</h2>

            <div className="employer-notification-filters">
              {filters.map((filter) => (
                <button
                  type="button"
                  key={filter}
                  className={activeFilter === filter ? 'selected' : ''}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                  {filter === 'Unread' && ` (${unreadCount})`}
                </button>
              ))}
            </div>
          </div>

          <div className="employer-notification-categories">
            {['All', 'Application', 'Company', 'Job'].map((category) => (
              <button
                type="button"
                key={category}
                className={activeCategory === category ? 'selected' : ''}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {filteredNotifications.length > 0 ? (
            <div className="employer-notification-list">
              {filteredNotifications.map((notification) => (
                <article
                  key={notification.id}
                  className={`employer-notification-item ${
                    notification.read ? 'read' : 'unread'
                  }`}
                >
                  <div className="employer-notification-icon">
                    {getCategoryIcon(notification.type)}
                  </div>

                  <div className="employer-notification-details">
                    <div className="employer-notification-title-row">
                      <h3>{notification.title}</h3>
                      {!notification.read && (
                        <span className="employer-unread-indicator">
                          New
                        </span>
                      )}
                    </div>

                    <p>{notification.message}</p>

                    <div className="employer-notification-meta">
                      <span>{notification.type}</span>
                      <span>{notification.time}</span>
                    </div>
                  </div>

                  <div className="employer-notification-actions">
                    {!notification.read && (
                      <button
                        type="button"
                        onClick={() => markAsRead(notification.id)}
                      >
                        Mark read
                      </button>
                    )}

                    <button
                      type="button"
                      className="employer-delete-notification"
                      onClick={() => deleteNotification(notification.id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="employer-notifications-empty">
              <h3>No notifications found</h3>
              <p>There are no notifications matching your selected filters.</p>

              <button
                type="button"
                onClick={() => {
                  setActiveFilter('All');
                  setActiveCategory('All');
                }}
              >
                Clear filters
              </button>
            </div>
          )}

          <div className="employer-notifications-footer">
            Showing {filteredNotifications.length} of {notifications.length} notifications
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}

export default Notifications;
