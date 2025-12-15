// popup.js

document.addEventListener('DOMContentLoaded', loadReminders);
document.getElementById('reminder-form').addEventListener('submit', addReminder);

/**
 * Adds a new reminder to storage and schedules the alarm.
 */
function addReminder(e) {
  e.preventDefault();

  const title = document.getElementById('title').value;
  const desc = document.getElementById('desc').value;
  const datetimeStr = document.getElementById('datetime').value;
  const repeat = document.getElementById('repeat').value;

  const targetTime = new Date(datetimeStr).getTime();
  const now = Date.now();

  if (targetTime <= now) {
    alert("Please select a future date and time.");
    return;
  }

  // Create a unique ID based on timestamp
  const id = 'rem_' + now;

  const reminder = {
    id,
    title,
    desc,
    time: targetTime,
    repeat,
    enabled: true
  };

  // 1. Save to Chrome Storage
  chrome.storage.local.set({ [id]: reminder }, () => {
    
    // 2. Create the Alarm
    createAlarm(id, targetTime, repeat);
    
    // 3. Clear form and reload list
    document.getElementById('reminder-form').reset();
    loadReminders();
  });
}

/**
 * Helper to create chrome.alarm
 */
function createAlarm(name, timestamp, repeat) {
  const alarmInfo = {
    when: timestamp
  };

  // Add repeat interval if selected
  // periodInMinutes: 1440 = 24 hours (Daily), 10080 = 7 days (Weekly)
  // Note: weekdays repeat is handled in background.js by rescheduling on each alarm
  if (repeat === 'daily') {
    alarmInfo.periodInMinutes = 1440;
  } else if (repeat === 'weekly') {
    alarmInfo.periodInMinutes = 10080;
  }
  // weekdays doesn't use periodInMinutes - will be rescheduled by background script

  chrome.alarms.create(name, alarmInfo);
}

/**
 * Loads reminders from storage and renders them.
 */
function loadReminders() {
  chrome.storage.local.get(null, (items) => {
    const list = document.getElementById('reminder-list');
    list.innerHTML = '';

    // Convert object to array and sort by time
    const reminders = Object.values(items).sort((a, b) => a.time - b.time);

    reminders.forEach(rem => {
      const li = document.createElement('li');
      const dateString = new Date(rem.time).toLocaleString();

      li.innerHTML = `
        <div class="item-header">
          <span>${rem.title}</span>
          <span style="font-size:0.8em; color:${rem.enabled ? 'green' : 'gray'}">
            ${rem.enabled ? 'ON' : 'OFF'}
          </span>
        </div>
        <div class="item-time">${dateString} (${rem.repeat})</div>
        <div class="item-actions">
           <button class="toggle-btn" data-id="${rem.id}">
             ${rem.enabled ? 'Disable' : 'Enable'}
           </button>
           <button class="delete-btn" data-id="${rem.id}">Delete</button>
        </div>
      `;
      list.appendChild(li);
    });

    // Attach event listeners to dynamic buttons
    document.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', (e) => deleteReminder(e.target.dataset.id));
    });
    
    document.querySelectorAll('.toggle-btn').forEach(btn => {
      btn.addEventListener('click', (e) => toggleReminder(e.target.dataset.id));
    });
  });
}

/**
 * Deletes reminder from storage and clears alarm.
 */
function deleteReminder(id) {
  chrome.storage.local.remove(id, () => {
    chrome.alarms.clear(id);
    loadReminders();
  });
}

/**
 * Toggles the enabled state.
 * Note: chrome.alarms persist even if we "disable" logically in UI,
 * but our background script checks the 'enabled' flag before notifying.
 */
function toggleReminder(id) {
  chrome.storage.local.get([id], (result) => {
    const rem = result[id];
    rem.enabled = !rem.enabled;
    chrome.storage.local.set({ [id]: rem }, () => loadReminders());
  });
}
