// background.js

/**
 * Helper to get the next weekday occurrence from a given date
 * @param {Date} fromDate - Starting date
 * @returns {number} - Timestamp of next weekday at same time
 */
function getNextWeekday(fromDate) {
  const next = new Date(fromDate);
  next.setDate(next.getDate() + 1);
  
  // Skip weekends (0 = Sunday, 6 = Saturday)
  while (next.getDay() === 0 || next.getDay() === 6) {
    next.setDate(next.getDate() + 1);
  }
  
  return next.getTime();
}

/**
 * Listen for the alarm to fire.
 * The alarm name is set to the specific Reminder ID.
 */
chrome.alarms.onAlarm.addListener((alarm) => {
  const reminderId = alarm.name;

  // Retrieve the specific reminder data from storage using the ID
  chrome.storage.local.get([reminderId], (result) => {
    const reminder = result[reminderId];

    if (reminder && reminder.enabled) {
      const now = new Date();
      const isWeekday = now.getDay() >= 1 && now.getDay() <= 5;
      
      // For weekdays repeat: only notify on Mon-Fri
      if (reminder.repeat === 'weekdays') {
        if (isWeekday) {
          // Show notification
          chrome.notifications.create(reminderId, {
            type: 'basic',
            iconUrl: 'icons/remind.png',
            title: reminder.title,
            message: reminder.desc || 'Time for your task!',
            priority: 2
          });
        }
        
        // Always reschedule for next weekday
        const nextWeekdayTime = getNextWeekday(now);
        reminder.time = nextWeekdayTime;
        
        // Update storage with new time
        chrome.storage.local.set({ [reminderId]: reminder }, () => {
          // Create new alarm for next weekday
          chrome.alarms.create(reminderId, { when: nextWeekdayTime });
        });
      } else {
        // For other repeat types (daily, weekly, none), show notification normally
        chrome.notifications.create(reminderId, {
          type: 'basic',
          iconUrl: 'icons/remind.png',
          title: reminder.title,
          message: reminder.desc || 'Time for your task!',
          priority: 2
        });
      }
    }
  });
});

// Optional: Handle notification clicks (e.g., focus the window)
chrome.notifications.onClicked.addListener((notificationId) => {
  // Logic to open the app or focus window could go here
  console.log(`Notification ${notificationId} clicked`);
});
