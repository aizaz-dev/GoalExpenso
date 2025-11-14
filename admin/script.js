let supabaseClient = null;
let users = [];
let selectedUserIds = new Set();
let notificationsSentCount = 0;

// Templates
const templates = {
    goal: {
        type: 'goal_update',
        priority: 'high',
        title: '🎉 Amazing Progress!',
        message: 'You\'re making great progress on your goals! Keep up the excellent work and you\'ll reach your targets in no time.'
    },
    reminder: {
        type: 'reminder',
        priority: 'medium',
        title: '📅 Monthly Savings Reminder',
        message: 'Don\'t forget to add to your savings this month! Every contribution brings you closer to your financial goals.'
    },
    achievement: {
        type: 'achievement',
        priority: 'high',
        title: '🏆 Milestone Reached!',
        message: 'Congratulations! You\'ve reached an important milestone. Your dedication to your financial goals is inspiring!'
    },
    update: {
        type: 'system',
        priority: 'low',
        title: '🔔 New Features Available',
        message: 'We\'ve added exciting new features to help you reach your goals faster. Check them out in the app!'
    }
};

// Load environment variables from .env file
async function loadEnvFile() {
    try {
        const response = await fetch('../.env');
        const text = await response.text();
        
        const env = {};
        text.split('\n').forEach(line => {
            line = line.trim();
            if (line && !line.startsWith('#')) {
                const [key, ...valueParts] = line.split('=');
                const value = valueParts.join('=').trim();
                env[key.trim()] = value;
            }
        });
        
        return env;
    } catch (error) {
        console.error('Error loading .env file:', error);
        return null;
    }
}

// Update connection status
function updateConnectionStatus(connected) {
    const statusEl = document.getElementById('connectionStatus');
    if (connected) {
        statusEl.textContent = '🟢 Connected to Supabase';
        statusEl.className = 'connection-status status-connected';
    } else {
        statusEl.textContent = '🔴 Not Connected';
        statusEl.className = 'connection-status status-disconnected';
    }
}

// Auto-load users using .env credentials
async function autoLoadUsers() {
    const btn = document.getElementById('autoLoadBtn');
    btn.disabled = true;
    btn.textContent = 'Loading...';

    try {
        // Load .env file
        const env = await loadEnvFile();
        
        if (!env) {
            showAlert('error', '❌ Could not load .env file. Make sure it exists in the project root.');
            btn.disabled = false;
            btn.textContent = '🚀 Auto-Load Users from .env';
            return;
        }

        const url = env.EXPO_PUBLIC_SUPABASE_URL;
        const key = env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

        if (!url || !key) {
            showAlert('error', '❌ Missing EXPO_PUBLIC_SUPABASE_URL or EXPO_PUBLIC_SUPABASE_ANON_KEY in .env file');
            btn.disabled = false;
            btn.textContent = '🚀 Auto-Load Users from .env';
            return;
        }

        // Initialize Supabase client
        supabaseClient = supabase.createClient(url, key);
        updateConnectionStatus(true);

        // Show loading
        document.getElementById('loading').style.display = 'block';
        document.getElementById('userList').innerHTML = '';

        // Fetch users
        const { data, error } = await supabaseClient
            .from('users')
            .select('id, email, full_name, created_at')
            .order('created_at', { ascending: false });

        if (error) throw error;

        users = data || [];
        document.getElementById('totalUsers').textContent = users.length;

        // Render users
        renderUsers();
        showAlert('success', `✅ Successfully loaded ${users.length} users from .env configuration!`);
        
        btn.textContent = '✅ Connected! Reload Users';
    } catch (error) {
        showAlert('error', `❌ Error: ${error.message}`);
        updateConnectionStatus(false);
        console.error('Error:', error);
        btn.textContent = '🚀 Auto-Load Users from .env';
    } finally {
        document.getElementById('loading').style.display = 'none';
        btn.disabled = false;
    }
}

// Show alerts
function showAlert(type, message) {
    const alertId = type === 'success' ? 'successAlert' : type === 'error' ? 'errorAlert' : 'infoAlert';
    const alertEl = document.getElementById(alertId);
    alertEl.textContent = message;
    alertEl.style.display = 'block';
    
    setTimeout(() => {
        alertEl.style.display = 'none';
    }, 5000);
}

// Render users list
function renderUsers() {
    const userList = document.getElementById('userList');
    
    if (users.length === 0) {
        userList.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">No users found</p>';
        return;
    }

    userList.innerHTML = users.map(user => {
        const initials = user.full_name ? user.full_name.split(' ').map(n => n[0]).join('').toUpperCase() : '?';
        const isSelected = selectedUserIds.has(user.id);

        return `
            <div class="user-item">
                <div class="user-info">
                    <div class="user-avatar">${initials}</div>
                    <div class="user-details">
                        <h4>${user.full_name || 'Unknown User'}</h4>
                        <p>${user.email}</p>
                    </div>
                </div>
                <input 
                    type="checkbox" 
                    class="checkbox" 
                    ${isSelected ? 'checked' : ''}
                    onchange="toggleUser('${user.id}')"
                >
            </div>
        `;
    }).join('');

    updateSelectedCount();
}

// Toggle user selection
function toggleUser(userId) {
    if (selectedUserIds.has(userId)) {
        selectedUserIds.delete(userId);
    } else {
        selectedUserIds.add(userId);
    }
    updateSelectedCount();
}

// Select all users
function selectAllUsers() {
    selectedUserIds = new Set(users.map(u => u.id));
    renderUsers();
}

// Deselect all users
function deselectAllUsers() {
    selectedUserIds.clear();
    renderUsers();
}

// Update selected count
function updateSelectedCount() {
    document.getElementById('selectedUsers').textContent = selectedUserIds.size;
}

// Use template
function useTemplate(templateName) {
    const template = templates[templateName];
    if (!template) return;

    document.getElementById('notifType').value = template.type;
    document.getElementById('priority').value = template.priority;
    document.getElementById('title').value = template.title;
    document.getElementById('message').value = template.message;

    showAlert('info', '💡 Template loaded! You can customize it before sending.');
}

// Send notifications
async function sendNotifications() {
    if (!supabaseClient) {
        showAlert('error', '❌ Please connect to Supabase first by clicking "Auto-Load Users"');
        return;
    }

    if (selectedUserIds.size === 0) {
        showAlert('error', '❌ Please select at least one user');
        return;
    }

    const type = document.getElementById('notifType').value;
    const priority = document.getElementById('priority').value;
    const title = document.getElementById('title').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!title || !message) {
        showAlert('error', '❌ Please fill in both title and message');
        return;
    }

    try {
        const sendBtn = document.getElementById('sendBtn');
        sendBtn.disabled = true;
        sendBtn.textContent = 'Sending...';

        let successCount = 0;
        let errorCount = 0;

        // Send notification to each selected user
        for (const userId of selectedUserIds) {
            try {
                const { error } = await supabaseClient
                    .from('notifications')
                    .insert({
                        user_id: userId,
                        type: type,
                        priority: priority,
                        title: title,
                        message: message,
                        is_read: false,
                        is_deleted: false,
                    });

                if (error) {
                    console.error('Error sending to user:', userId, error);
                    errorCount++;
                } else {
                    successCount++;
                }

                // Small delay to avoid rate limiting
                await new Promise(resolve => setTimeout(resolve, 100));
            } catch (err) {
                console.error('Error processing user:', userId, err);
                errorCount++;
            }
        }

        notificationsSentCount += successCount;
        document.getElementById('notificationsSent').textContent = notificationsSentCount;

        if (successCount > 0) {
            showAlert('success', `✅ Successfully sent ${successCount} notification(s)!${errorCount > 0 ? ` (${errorCount} failed)` : ''}`);
            
            // Clear form
            document.getElementById('title').value = '';
            document.getElementById('message').value = '';
            deselectAllUsers();
        } else {
            showAlert('error', '❌ Failed to send notifications. Please check console for details.');
        }
    } catch (error) {
        showAlert('error', `❌ Error: ${error.message}`);
        console.error('Error:', error);
    } finally {
        const sendBtn = document.getElementById('sendBtn');
        sendBtn.disabled = false;
        sendBtn.textContent = '📤 Send to Selected Users';
    }
}

// Send to all users
async function sendToAll() {
    if (!supabaseClient) {
        showAlert('error', '❌ Please connect to Supabase first by clicking "Auto-Load Users"');
        return;
    }

    if (users.length === 0) {
        showAlert('error', '❌ No users loaded. Please load users first.');
        return;
    }

    const confirmed = confirm(`Are you sure you want to send this notification to ALL ${users.length} users?`);
    if (!confirmed) return;

    // Select all users and send
    selectAllUsers();
    await sendNotifications();
}

// Auto-load on page load
window.addEventListener('DOMContentLoaded', () => {
    showAlert('info', '💡 Click "Auto-Load Users" to automatically load users from your .env file');
});
