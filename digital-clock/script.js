// List of all available timezones
const ALL_TIMEZONES = [
    // North America
    'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles',
    'America/Anchorage', 'Pacific/Honolulu', 'America/Toronto', 'America/Mexico_City',
    
    // South America
    'America/Sao_Paulo', 'America/Argentina/Buenos_Aires', 'America/Lima', 'America/Caracas',
    
    // Europe
    'Europe/London', 'Europe/Paris', 'Europe/Berlin', 'Europe/Madrid',
    'Europe/Rome', 'Europe/Amsterdam', 'Europe/Brussels', 'Europe/Vienna',
    'Europe/Prague', 'Europe/Warsaw', 'Europe/Dublin', 'Europe/Athens',
    'Europe/Istanbul', 'Europe/Moscow', 'Europe/Lisbon', 'Europe/Zurich',
    
    // Africa
    'Africa/Cairo', 'Africa/Johannesburg', 'Africa/Lagos', 'Africa/Nairobi',
    'Africa/Casablanca', 'Africa/Algiers', 'Africa/Tunis', 'Africa/Accra',
    
    // Middle East
    'Asia/Dubai', 'Asia/Baghdad', 'Asia/Tehran', 'Asia/Jerusalem',
    'Asia/Riyadh', 'Asia/Kuwait', 'Asia/Bahrain', 'Asia/Qatar',
    'Asia/Oman', 'Asia/Muscat',
    
    // India & South Asia
    'Asia/Kolkata', 'Asia/Karachi', 'Asia/Dhaka', 'Asia/Bangkok',
    'Asia/Colombo', 'Asia/Kathmandu',
    
    // East Asia
    'Asia/Shanghai', 'Asia/Hong_Kong', 'Asia/Tokyo', 'Asia/Seoul',
    'Asia/Singapore', 'Asia/Manila', 'Asia/Bangkok', 'Asia/Taipei',
    'Asia/Ulaanbaatar', 'Asia/Macau',
    
    // Southeast Asia
    'Asia/Jakarta', 'Asia/Malaysia', 'Asia/Ho_Chi_Minh', 'Asia/Phnom_Penh',
    'Asia/Vientiane', 'Asia/Rangoon', 'Asia/Brunei',
    
    // Oceania
    'Australia/Sydney', 'Australia/Melbourne', 'Australia/Brisbane',
    'Australia/Perth', 'Australia/Adelaide', 'Pacific/Auckland',
    'Pacific/Fiji', 'Pacific/Tongatapu', 'Pacific/Apia',
];

// Default timezones to display
const DEFAULT_TIMEZONES = [
    'Europe/Istanbul',    // Türkiye (UTC+3)
    'Europe/London',      // UK (UTC+0/+1)
    'America/New_York',   // USA East (UTC-5/-4)
    'Asia/Tokyo',         // Japan (UTC+9)
];

let activeTimezones = [...DEFAULT_TIMEZONES];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    renderClocks();
    renderTimezoneList();
    setInterval(renderClocks, 1000);
});

/**
 * Render all active clocks
 */
function renderClocks() {
    const container = document.getElementById('clocksContainer');
    
    if (activeTimezones.length === 0) {
        container.innerHTML = '<div class="empty-message">No timezones selected. Add one to get started!</div>';
        return;
    }

    container.innerHTML = activeTimezones.map((tz, index) => createClockHTML(tz, index)).join('');
}

/**
 * Create HTML for a single clock
 */
function createClockHTML(timezone, index) {
    const now = new Date();
    const timeInTimezone = new Date(now.toLocaleString('en-US', { timeZone: timezone }));
    
    // Get formatted time
    const hours = String(timeInTimezone.getHours()).padStart(2, '0');
    const minutes = String(timeInTimezone.getMinutes()).padStart(2, '0');
    const seconds = String(timeInTimezone.getSeconds()).padStart(2, '0');
    const digitalTime = `${hours}:${minutes}:${seconds}`;
    
    // Get formatted date
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
    const formattedDate = timeInTimezone.toLocaleDateString('en-US', options);
    
    // Get offset from UTC
    const utcTime = new Date(now.toLocaleString('en-US', { timeZone: 'UTC' }));
    const offsetMinutes = Math.round((timeInTimezone - utcTime) / 60000);
    const offsetHours = Math.floor(Math.abs(offsetMinutes) / 60);
    const offsetMins = Math.abs(offsetMinutes) % 60;
    const sign = offsetMinutes >= 0 ? '+' : '-';
    const offset = `UTC ${sign}${String(offsetHours).padStart(2, '0')}:${String(offsetMins).padStart(2, '0')}`;
    
    // Get period (AM/PM)
    const period = hours >= 12 ? 'PM' : 'AM';
    
    return `
        <div class="clock">
            <button class="remove-btn" onclick="removeTimezone(${index})" title="Remove">✕</button>
            <div class="timezone-name">${timezone}</div>
            <div class="digital-time">${digitalTime}</div>
            <div class="time-details">
                <div class="date">${formattedDate}</div>
                <div class="offset">${offset}</div>
                <div style="margin-top: 5px; font-size: 0.85em;">${period}</div>
            </div>
        </div>
    `;
}

/**
 * Render timezone list for selection
 */
function renderTimezoneList() {
    const listContainer = document.getElementById('timezoneList');
    
    const timezoneItems = ALL_TIMEZONES
        .filter(tz => !activeTimezones.includes(tz))
        .map(tz => `
            <div class="timezone-item" onclick="addTimezone('${tz}')">${tz}</div>
        `)
        .join('');
    
    if (timezoneItems === '') {
        listContainer.innerHTML = '<div class="empty-message">All timezones are already added!</div>';
    } else {
        listContainer.innerHTML = timezoneItems;
    }
}

/**
 * Add a new timezone
 */
function addTimezone(timezone) {
    if (!timezone) {
        timezone = document.getElementById('timezoneInput').value.trim();
        
        if (!timezone) {
            alert('Please enter a timezone');
            return;
        }
    }
    
    // Validate timezone
    if (!isValidTimezone(timezone)) {
        alert(`"${timezone}" is not a valid timezone.\n\nPlease use format like: America/New_York`);
        return;
    }
    
    // Check if already added
    if (activeTimezones.includes(timezone)) {
        alert(`"${timezone}" is already added!`);
        return;
    }
    
    // Add timezone
    activeTimezones.push(timezone);
    activeTimezones.sort();
    
    // Clear input
    document.getElementById('timezoneInput').value = '';
    
    // Update UI
    renderClocks();
    renderTimezoneList();
}

/**
 * Remove a timezone
 */
function removeTimezone(index) {
    activeTimezones.splice(index, 1);
    renderClocks();
    renderTimezoneList();
}

/**
 * Reset to default timezones
 */
function reset() {
    activeTimezones = [...DEFAULT_TIMEZONES];
    document.getElementById('timezoneInput').value = '';
    renderClocks();
    renderTimezoneList();
}

/**
 * Validate if timezone is valid
 */
function isValidTimezone(timezone) {
    try {
        new Date().toLocaleString('en-US', { timeZone: timezone });
        return true;
    } catch (e) {
        return false;
    }
}

/**
 * Get current time in specific timezone
 */
function getTimeInTimezone(timezone) {
    const now = new Date();
    return new Date(now.toLocaleString('en-US', { timeZone: timezone }));
}

/**
 * Export current timezones to localStorage
 */
function saveTimezones() {
    localStorage.setItem('activeTimezones', JSON.stringify(activeTimezones));
}

/**
 * Load timezones from localStorage
 */
function loadTimezones() {
    const saved = localStorage.getItem('activeTimezones');
    if (saved) {
        activeTimezones = JSON.parse(saved);
    }
}

// Save timezones whenever they change
window.addEventListener('beforeunload', saveTimezones);

// Optional: Load saved timezones
// Uncomment the line below to use localStorage
// window.addEventListener('load', loadTimezones);
