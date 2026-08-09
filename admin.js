/* ============================================================
   AI FITNESS COACH — admin.js
   Admin Panel Management Engine
   ============================================================ */

'use strict';

/* ─────────────────────────────────────────────────────────────
   1. STORAGE HELPERS & INITIAL DATA SEEDING
───────────────────────────────────────────────────────────── */

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error('Storage Save Error:', err);
  }
}

function loadFromStorage(key, defaultValue = null) {
  try {
    const item = localStorage.getItem(key);
    return item !== null ? JSON.parse(item) : defaultValue;
  } catch (err) {
    console.error('Storage Load Error:', err);
    return defaultValue;
  }
}

// Seed default users if none exist in localStorage
function seedInitialData() {
  let users = loadFromStorage('usersList', null);
  if (!users || users.length === 0) {
    users = [
      {
        id: 'u_1',
        name: 'Alex Morgan',
        email: 'alex@fitcoach.ai',
        age: 26,
        gender: 'male',
        goal: 'weightLoss',
        activityLevel: '1.55',
        joinDate: '2026-06-15',
        status: 'Active',
        heightCm: 178,
        weightKg: 74,
        bmi: 23.4,
        targetCalories: 2250,
        streak: 5,
        totalWorkouts: 24,
        recentMeals: ['Oatmeal with Blueberries', 'Grilled Chicken Salad', 'Salmon & Vegetables']
      },
      {
        id: 'u_2',
        name: 'Sarah Connor',
        email: 'sarah@example.com',
        age: 29,
        gender: 'female',
        goal: 'muscleGain',
        activityLevel: '1.725',
        joinDate: '2026-07-01',
        status: 'Active',
        heightCm: 165,
        weightKg: 62,
        bmi: 22.8,
        targetCalories: 2400,
        streak: 12,
        totalWorkouts: 40,
        recentMeals: ['Egg Omelette', 'Lean Beef Rice Bowl', 'Protein Shake']
      },
      {
        id: 'u_3',
        name: 'Marcus Vance',
        email: 'marcus@fitness.net',
        age: 32,
        gender: 'male',
        goal: 'fitness',
        activityLevel: '1.55',
        joinDate: '2026-07-10',
        status: 'Active',
        heightCm: 182,
        weightKg: 80,
        bmi: 24.2,
        targetCalories: 2300,
        streak: 8,
        totalWorkouts: 18,
        recentMeals: ['Avocado Toast', 'Tuna Chickpea Wrap', 'Chicken Stir Fry']
      },
      {
        id: 'u_4',
        name: 'Elena Rostova',
        email: 'elena@wellness.org',
        age: 24,
        gender: 'female',
        goal: 'endurance',
        activityLevel: '1.725',
        joinDate: '2026-07-22',
        status: 'Active',
        heightCm: 170,
        weightKg: 58,
        bmi: 20.1,
        targetCalories: 2100,
        streak: 15,
        totalWorkouts: 32,
        recentMeals: ['Fruit Smoothie', 'Quinoa Salad', 'Baked Cod & Veggies']
      },
      {
        id: 'u_5',
        name: 'David Kim',
        email: 'david@demo.com',
        age: 35,
        gender: 'male',
        goal: 'maintain',
        activityLevel: '1.375',
        joinDate: '2026-08-02',
        status: 'Inactive',
        heightCm: 175,
        weightKg: 78,
        bmi: 25.5,
        targetCalories: 2000,
        streak: 1,
        totalWorkouts: 4,
        recentMeals: ['Greek Yogurt', 'Chicken Sandwich', 'Apple & Almonds']
      }
    ];
    saveToStorage('usersList', users);
  }

  // Seed AI Coach conversation logs if empty
  let aiLogs = loadFromStorage('aiLogsData', null);
  if (!aiLogs) {
    aiLogs = [
      { id: 'l1', user: 'alex@fitcoach.ai', query: 'What workout should I do?', reply: 'Focus on HIIT fat burning exercises: jumping jacks, squats, and mountain climbers.', topic: 'Workouts', time: '10 mins ago' },
      { id: 'l2', user: 'sarah@example.com', query: 'What should I eat for muscle gain?', reply: 'Eat high protein meals with a +350 kcal surplus: whole eggs, lean beef, and sweet potatoes.', topic: 'Nutrition', time: '25 mins ago' },
      { id: 'l3', user: 'marcus@fitness.net', query: 'How much water should I drink?', reply: 'Drink at least 2,000 ml (8 glasses) daily to stay energized and hydrated.', topic: 'Hydration', time: '1 hour ago' },
      { id: 'l4', user: 'elena@wellness.org', query: 'How can I stay consistent?', reply: 'Build small daily habits and protect your streak! Consistency compounds over time.', topic: 'Motivation', time: '3 hours ago' }
    ];
    saveToStorage('aiLogsData', aiLogs);
  }

  // Seed Meals Database if empty
  let meals = loadFromStorage('mealsData', null);
  if (!meals) {
    meals = [
      { id: 'm1', name: 'Oatmeal with Blueberries & Almonds', category: 'Breakfast', portion: '1 bowl', calories: 320, protein: 12, carbs: 48, fat: 8 },
      { id: 'm2', name: 'Grilled Chicken Breast & Quinoa Salad', category: 'Lunch', portion: '250g', calories: 450, protein: 42, carbs: 35, fat: 10 },
      { id: 'm3', name: 'Baked Salmon with Steamed Broccoli', category: 'Dinner', portion: '200g', calories: 480, protein: 38, carbs: 12, fat: 22 },
      { id: 'm4', name: 'Whole Eggs Omelette with Toast', category: 'Breakfast', portion: '2 slices + 4 eggs', calories: 550, protein: 32, carbs: 30, fat: 24 },
      { id: 'm5', name: 'Greek Yogurt with Honey & Seeds', category: 'Snack', portion: '150g', calories: 180, protein: 15, carbs: 20, fat: 4 }
    ];
    saveToStorage('mealsData', meals);
  }
}

/* ─────────────────────────────────────────────────────────────
   2. NAVIGATION & ROUTING
───────────────────────────────────────────────────────────── */

let currentChartInstances = {};

function showAdminSection(sectionId) {
  document.querySelectorAll('.app-section').forEach(sec => sec.classList.remove('active'));

  const target = document.getElementById('admin-section-' + sectionId);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-link-item').forEach(btn => btn.classList.remove('active'));
  const activeBtn = document.getElementById('adminNav-' + sectionId);
  if (activeBtn) {
    activeBtn.classList.add('active');
    // Delay so render functions finish before we read offsetTop
    setTimeout(function () {
      const navEl = activeBtn.closest('.sidebar-nav');
      if (!navEl) return;
      const itemTop    = activeBtn.offsetTop;
      const itemBottom = itemTop + activeBtn.offsetHeight;
      if (itemTop < navEl.scrollTop) {
        navEl.scrollTop = Math.max(0, itemTop - 8);
      } else if (itemBottom > navEl.scrollTop + navEl.clientHeight) {
        navEl.scrollTop = itemBottom - navEl.clientHeight + 8;
      }
    }, 0);
  }

  const titles = {
    dashboard: 'Admin Dashboard & Metrics',
    users: 'User Directory & Management',
    workouts: 'Workout Plan Management',
    diets: 'Diet Plan Management',
    meals: 'Meals & Food Database',
    habits: 'Habit Management',
    analytics: 'Progress & Activity Analytics',
    aicoach: 'AI Coach Management',
    settings: 'Admin System Settings'
  };
  document.getElementById('adminTopbarTitle').textContent = titles[sectionId] || 'Admin Dashboard';

  if (sectionId === 'dashboard') renderAdminDashboard();
  if (sectionId === 'users') renderUsersTable();
  if (sectionId === 'workouts') renderWorkoutPlansManagement();
  if (sectionId === 'diets') renderDietPlansManagement();
  if (sectionId === 'meals') renderMealsTable();
  if (sectionId === 'habits') renderHabitsTable();
  if (sectionId === 'analytics') renderAnalyticsCharts();
  if (sectionId === 'aicoach') renderAiCoachLogs();

  if (window.lucide) window.lucide.createIcons();
  closeAdminSidebar();
}

function openAdminSidebar() {
  document.getElementById('adminSidebar').classList.add('open');
  document.getElementById('sidebarOverlay').classList.add('show');
}

function closeAdminSidebar() {
  document.getElementById('adminSidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('show');
}

/* ─────────────────────────────────────────────────────────────
   3. ADMIN DASHBOARD & CHARTS
───────────────────────────────────────────────────────────── */

function renderAdminDashboard() {
  const users = loadFromStorage('usersList', []);
  const aiLogs = loadFromStorage('aiLogsData', []);

  // Update Counters
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.status === 'Active').length;
  const workoutsLogged = users.reduce((acc, u) => acc + (u.totalWorkouts || 0), 0);
  const avgStreak = totalUsers > 0 ? Math.round(users.reduce((acc, u) => acc + (u.streak || 0), 0) / totalUsers) : 0;

  document.getElementById('adminStatTotalUsers').textContent = totalUsers;
  document.getElementById('adminStatActiveUsers').textContent = activeUsers;
  document.getElementById('adminStatNewUsers').textContent = Math.max(1, Math.round(totalUsers * 0.4));
  document.getElementById('adminStatWorkoutsLogged').textContent = workoutsLogged;
  document.getElementById('adminStatMealsLogged').textContent = Math.round(workoutsLogged * 2.5);
  document.getElementById('adminStatAvgStreak').textContent = avgStreak;
  document.getElementById('adminStatAiConversations').textContent = aiLogs.length * 15 + 128;

  // Render Charts
  initUserGrowthChart();
  initGoalSplitChart();
  initWeeklyActivityChart();
  initHabitsHydrationChart();
}

function refreshAdminDashboard() {
  renderAdminDashboard();
  showToast('Dashboard data refreshed! 🔄', 'success');
}

function initUserGrowthChart() {
  const ctx = document.getElementById('chartUserGrowth');
  if (!ctx) return;

  if (currentChartInstances['userGrowth']) {
    currentChartInstances['userGrowth'].destroy();
  }

  currentChartInstances['userGrowth'] = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
      datasets: [{
        label: 'Active Users',
        data: [120, 240, 480, 750, 1100, 1450],
        borderColor: '#6C63FF',
        backgroundColor: 'rgba(108, 99, 255, 0.15)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#00D9A5'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#A0A8C0' } },
        y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#A0A8C0' } }
      }
    }
  });
}

function initGoalSplitChart() {
  const ctx = document.getElementById('chartGoalSplit');
  if (!ctx) return;

  if (currentChartInstances['goalSplit']) {
    currentChartInstances['goalSplit'].destroy();
  }

  currentChartInstances['goalSplit'] = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Lose Weight', 'Build Muscle', 'Improve Fitness', 'Maintain', 'Endurance'],
      datasets: [{
        data: [35, 30, 20, 10, 5],
        backgroundColor: ['#6C63FF', '#00D9A5', '#FFB830', '#4FC3F7', '#FF6584'],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'right', labels: { color: '#A0A8C0', font: { size: 12 } } } }
    }
  });
}

function initWeeklyActivityChart() {
  const ctx = document.getElementById('chartWeeklyActivity');
  if (!ctx) return;

  if (currentChartInstances['weeklyActivity']) {
    currentChartInstances['weeklyActivity'].destroy();
  }

  currentChartInstances['weeklyActivity'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [
        { label: 'Workouts', data: [65, 80, 75, 90, 85, 95, 70], backgroundColor: '#6C63FF', borderRadius: 6 },
        { label: 'Meals Logged', data: [85, 90, 88, 95, 92, 100, 80], backgroundColor: '#00D9A5', borderRadius: 6 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: '#A0A8C0' } } },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#A0A8C0' } },
        y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#A0A8C0' } }
      }
    }
  });
}

function initHabitsHydrationChart() {
  const ctx = document.getElementById('chartHabitsHydration');
  if (!ctx) return;

  if (currentChartInstances['habitsHydration']) {
    currentChartInstances['habitsHydration'].destroy();
  }

  currentChartInstances['habitsHydration'] = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
      datasets: [{
        label: 'Hydration Avg (Liters)',
        data: [1.8, 2.1, 2.3, 2.0, 2.4, 2.5, 2.2],
        borderColor: '#4FC3F7',
        backgroundColor: 'rgba(79, 195, 247, 0.1)',
        fill: true,
        tension: 0.3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: '#A0A8C0' } } },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#A0A8C0' } },
        y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#A0A8C0' } }
      }
    }
  });
}

/* ─────────────────────────────────────────────────────────────
   4. USER MANAGEMENT CONTROLLER
───────────────────────────────────────────────────────────── */

function renderUsersTable() {
  const users = loadFromStorage('usersList', []);
  const tbody = document.getElementById('adminUsersTableBody');
  if (!tbody) return;

  const searchQuery = (document.getElementById('userSearchInput')?.value || '').toLowerCase().trim();
  const goalFilter = document.getElementById('userGoalFilter')?.value || 'all';
  const statusFilter = document.getElementById('userStatusFilter')?.value || 'all';

  const filtered = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchQuery) || u.email.toLowerCase().includes(searchQuery);
    const matchesGoal = goalFilter === 'all' || u.goal === goalFilter;
    const matchesStatus = statusFilter === 'all' || u.status === statusFilter;
    return matchesSearch && matchesGoal && matchesStatus;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="text-center py-4 text-muted-custom">No matching users found.</td></tr>`;
    return;
  }

  const goalLabels = {
    weightLoss: 'Lose Weight',
    muscleGain: 'Build Muscle',
    fitness: 'Improve Fitness',
    maintain: 'Maintain',
    endurance: 'Endurance'
  };

  let html = '';
  filtered.forEach(u => {
    const isActive = u.status === 'Active';
    html += `
      <tr>
        <td>
          <div class="d-flex align-items-center gap-2">
            <div class="sidebar-avatar" style="width:32px;height:32px;font-size:13px;">${u.name.charAt(0)}</div>
            <div>
              <strong style="font-size:14px;">${u.name}</strong>
              <div style="font-size:12px;color:var(--text-secondary);">${u.email}</div>
            </div>
          </div>
        </td>
        <td><span class="badge" style="background:rgba(108,99,255,0.2);color:var(--primary-light);">${goalLabels[u.goal] || u.goal}</span></td>
        <td>${u.age || 25} y/o (${u.gender || 'male'})</td>
        <td>${u.activityLevel || '1.55'}x TDEE</td>
        <td>${u.joinDate || '2026-08-01'}</td>
        <td>
          <span class="status-dot ${isActive ? 'active' : 'inactive'}"></span>
          <span style="font-size:13px;font-weight:600;color:${isActive ? 'var(--accent)' : 'var(--danger)'};">${u.status}</span>
        </td>
        <td class="text-end">
          <button class="btn btn-sm btn-outline-brand action-btn-sm" onclick="viewUserDetails('${u.id}')" title="View Details">
            <i data-lucide="eye" style="width:12px;height:12px;"></i> View
          </button>
          <button class="btn btn-sm btn-outline-brand action-btn-sm" onclick="openEditUserModal('${u.id}')" title="Edit">
            <i data-lucide="edit" style="width:12px;height:12px;"></i>
          </button>
          <button class="btn btn-sm ${isActive ? 'btn-outline-warning' : 'btn-outline-success'} action-btn-sm" onclick="toggleUserStatus('${u.id}')" title="Toggle Status">
            <i data-lucide="${isActive ? 'user-x' : 'user-check'}" style="width:12px;height:12px;"></i>
          </button>
          <button class="btn btn-sm btn-outline-danger action-btn-sm" onclick="confirmDeleteUser('${u.id}')" title="Delete">
            <i data-lucide="trash-2" style="width:12px;height:12px;"></i>
          </button>
        </td>
      </tr>
    `;
  });

  tbody.innerHTML = html;
  if (window.lucide) window.lucide.createIcons();
}

function filterUsersTable() {
  renderUsersTable();
}

function resetUserFilters() {
  if (document.getElementById('userSearchInput')) document.getElementById('userSearchInput').value = '';
  if (document.getElementById('userGoalFilter')) document.getElementById('userGoalFilter').value = 'all';
  if (document.getElementById('userStatusFilter')) document.getElementById('userStatusFilter').value = 'all';
  renderUsersTable();
}

function viewUserDetails(userId) {
  const users = loadFromStorage('usersList', []);
  const user = users.find(u => u.id === userId);
  if (!user) return;

  const modalBody = document.getElementById('userDetailsModalBody');
  modalBody.innerHTML = `
    <div class="d-flex align-items-center gap-3 mb-4 p-3 rounded-3" style="background:var(--bg-input);">
      <div class="sidebar-avatar" style="width:50px;height:50px;font-size:20px;">${user.name.charAt(0)}</div>
      <div>
        <h4 style="font-size:18px;margin:0;">${user.name}</h4>
        <div style="font-size:13px;color:var(--text-secondary);">${user.email} • Joined ${user.joinDate || 'Recently'}</div>
      </div>
    </div>

    <div class="row g-3">
      <div class="col-md-6">
        <div class="p-3 rounded-3" style="background:var(--bg-input);border:1px solid var(--border);">
          <h5 style="font-size:14px;color:var(--primary-light);margin-bottom:12px;">Personal Metrics</h5>
          <div class="d-flex justify-content-between mb-2"><span class="text-muted-custom">Age / Gender:</span> <strong>${user.age || 25} y/o (${user.gender || 'male'})</strong></div>
          <div class="d-flex justify-content-between mb-2"><span class="text-muted-custom">Height / Weight:</span> <strong>${user.heightCm || 175} cm / ${user.weightKg || 70} kg</strong></div>
          <div class="d-flex justify-content-between mb-2"><span class="text-muted-custom">BMI Index:</span> <strong style="color:var(--accent);">${user.bmi || 23.4}</strong></div>
          <div class="d-flex justify-content-between"><span class="text-muted-custom">Target Calories:</span> <strong>${user.targetCalories || 2000} kcal/day</strong></div>
        </div>
      </div>

      <div class="col-md-6">
        <div class="p-3 rounded-3" style="background:var(--bg-input);border:1px solid var(--border);">
          <h5 style="font-size:14px;color:var(--accent);margin-bottom:12px;">Activity Stats</h5>
          <div class="d-flex justify-content-between mb-2"><span class="text-muted-custom">Current Goal:</span> <strong>${user.goal}</strong></div>
          <div class="d-flex justify-content-between mb-2"><span class="text-muted-custom">Current Streak:</span> <strong style="color:var(--warning);">${user.streak || 0} Days 🔥</strong></div>
          <div class="d-flex justify-content-between mb-2"><span class="text-muted-custom">Workouts Done:</span> <strong>${user.totalWorkouts || 0} Sessions</strong></div>
          <div class="d-flex justify-content-between"><span class="text-muted-custom">Status:</span> <strong class="text-accent">${user.status}</strong></div>
        </div>
      </div>
    </div>
  `;

  const modal = new bootstrap.Modal(document.getElementById('userDetailsModal'));
  modal.show();
}

function openAddUserModal() {
  document.getElementById('userFormId').value = '';
  document.getElementById('userFormTitle').textContent = 'Add New User';
  document.getElementById('userForm').reset();
  const modal = new bootstrap.Modal(document.getElementById('userFormModal'));
  modal.show();
}

function openEditUserModal(userId) {
  const users = loadFromStorage('usersList', []);
  const user = users.find(u => u.id === userId);
  if (!user) return;

  document.getElementById('userFormId').value = user.id;
  document.getElementById('userFormTitle').textContent = 'Edit User Details';
  document.getElementById('userFormName').value = user.name;
  document.getElementById('userFormEmail').value = user.email;
  document.getElementById('userFormAge').value = user.age || 25;
  document.getElementById('userFormGender').value = user.gender || 'male';
  document.getElementById('userFormGoal').value = user.goal || 'fitness';
  document.getElementById('userFormStatus').value = user.status || 'Active';

  const modal = new bootstrap.Modal(document.getElementById('userFormModal'));
  modal.show();
}

function saveUserForm(e) {
  e.preventDefault();
  const id = document.getElementById('userFormId').value;
  const name = document.getElementById('userFormName').value.trim();
  const email = document.getElementById('userFormEmail').value.trim();
  const age = parseInt(document.getElementById('userFormAge').value);
  const gender = document.getElementById('userFormGender').value;
  const goal = document.getElementById('userFormGoal').value;
  const status = document.getElementById('userFormStatus').value;

  let users = loadFromStorage('usersList', []);

  if (id) {
    // Edit existing user
    users = users.map(u => u.id === id ? { ...u, name, email, age, gender, goal, status } : u);
    showToast('User profile updated successfully!', 'success');
  } else {
    // Add new user
    const newUser = {
      id: 'u_' + Date.now(),
      name,
      email,
      age,
      gender,
      goal,
      status,
      joinDate: new Date().toISOString().slice(0, 10),
      streak: 0,
      totalWorkouts: 0
    };
    users.push(newUser);
    showToast('New user added successfully!', 'success');
  }

  saveToStorage('usersList', users);

  const modalEl = document.getElementById('userFormModal');
  const modal = bootstrap.Modal.getInstance(modalEl);
  if (modal) modal.hide();

  renderUsersTable();
}

function toggleUserStatus(userId) {
  let users = loadFromStorage('usersList', []);
  users = users.map(u => {
    if (u.id === userId) {
      const newStatus = u.status === 'Active' ? 'Inactive' : 'Active';
      showToast(`User status set to ${newStatus}`, 'info');
      return { ...u, status: newStatus };
    }
    return u;
  });
  saveToStorage('usersList', users);
  renderUsersTable();
}

let pendingDeleteUserId = null;
function confirmDeleteUser(userId) {
  pendingDeleteUserId = userId;
  const modal = new bootstrap.Modal(document.getElementById('deleteConfirmModal'));
  modal.show();

  document.getElementById('confirmDeleteBtn').onclick = () => {
    let users = loadFromStorage('usersList', []);
    users = users.filter(u => u.id !== pendingDeleteUserId);
    saveToStorage('usersList', users);

    modal.hide();
    renderUsersTable();
    showToast('User deleted successfully.', 'error');
  };
}

/* ─────────────────────────────────────────────────────────────
   5. WORKOUT & DIET MANAGEMENT
───────────────────────────────────────────────────────────── */

function renderWorkoutPlansManagement() {
  const container = document.getElementById('adminWorkoutPlansGrid');
  if (!container) return;

  const plans = [
    { title: 'Fat Loss & Cardio Circuit', category: 'weightLoss', difficulty: 'Moderate', duration: '45 mins', exercises: 6, status: 'Active' },
    { title: 'Hypertrophy & Strength Split', category: 'muscleGain', difficulty: 'Hard', duration: '60 mins', exercises: 6, status: 'Active' },
    { title: 'Full Body Athletic Conditioning', category: 'fitness', difficulty: 'Moderate', duration: '50 mins', exercises: 5, status: 'Active' },
    { title: 'Stamina & Aerobic Endurance', category: 'endurance', difficulty: 'Moderate', duration: '60 mins', exercises: 5, status: 'Active' },
    { title: 'Beginner Bodyweight Foundation', category: 'beginner', difficulty: 'Easy', duration: '35 mins', exercises: 5, status: 'Active' }
  ];

  let html = '';
  plans.forEach(p => {
    html += `
      <div class="col-md-6 col-lg-4">
        <div class="glass-card h-100">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="badge" style="background:rgba(108,99,255,0.2);color:var(--primary-light);">${p.difficulty}</span>
            <span class="status-dot active"></span>
          </div>
          <h4 style="font-size:16px;font-weight:700;margin-bottom:6px;">${p.title}</h4>
          <p style="font-size:12px;color:var(--text-secondary);margin-bottom:14px;">Duration: ${p.duration} • ${p.exercises} Exercises</p>
          <div class="d-flex gap-2 border-top border-subtle pt-3">
            <button class="btn btn-sm btn-outline-brand w-50" onclick="showToast('Edit plan interface opened', 'info')"><i data-lucide="edit"></i> Edit</button>
            <button class="btn btn-sm btn-outline-danger w-50" onclick="showToast('Workout plan disabled', 'warning')"><i data-lucide="power"></i> Disable</button>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
  if (window.lucide) window.lucide.createIcons();
}

function renderDietPlansManagement() {
  const container = document.getElementById('adminDietPlansGrid');
  if (!container) return;

  const diets = [
    { title: 'Low-Calorie Fat Burning Diet', calories: '1,600 kcal', meals: 4, type: 'Standard', status: 'Active' },
    { title: 'High-Protein Muscle Building Diet', calories: '2,600 kcal', meals: 4, type: 'High Protein', status: 'Active' },
    { title: 'Balanced Energetic Performance Diet', calories: '2,000 kcal', meals: 4, type: 'Balanced', status: 'Active' },
    { title: 'Nutritious Maintenance Diet Plan', calories: '2,000 kcal', meals: 4, type: 'Standard', status: 'Active' }
  ];

  let html = '';
  diets.forEach(d => {
    html += `
      <div class="col-md-6 col-lg-3">
        <div class="glass-card h-100">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="badge" style="background:rgba(0,217,165,0.2);color:var(--accent);">${d.calories}</span>
            <span class="status-dot active"></span>
          </div>
          <h4 style="font-size:15px;font-weight:700;margin-bottom:6px;">${d.title}</h4>
          <p style="font-size:12px;color:var(--text-secondary);margin-bottom:14px;">Template: ${d.type} • ${d.meals} Meals</p>
          <div class="d-flex gap-2 border-top border-subtle pt-3">
            <button class="btn btn-sm btn-outline-brand w-100" onclick="showToast('Diet plan edit panel ready', 'info')"><i data-lucide="edit"></i> Manage</button>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
  if (window.lucide) window.lucide.createIcons();
}

/* ─────────────────────────────────────────────────────────────
   6. MEALS & HABITS MANAGEMENT
───────────────────────────────────────────────────────────── */

function renderMealsTable() {
  const meals = loadFromStorage('mealsData', []);
  const tbody = document.getElementById('adminMealsTableBody');
  if (!tbody) return;

  let html = '';
  meals.forEach(m => {
    html += `
      <tr>
        <td><strong>${m.name}</strong></td>
        <td><span class="badge bg-dark border border-secondary">${m.category}</span></td>
        <td>${m.portion}</td>
        <td style="color:var(--accent);font-weight:700;">${m.calories} kcal</td>
        <td>${m.protein}g</td>
        <td>${m.carbs}g</td>
        <td>${m.fat}g</td>
        <td class="text-end">
          <button class="btn btn-sm btn-outline-brand action-btn-sm" onclick="showToast('Edit meal opened', 'info')"><i data-lucide="edit"></i></button>
          <button class="btn btn-sm btn-outline-danger action-btn-sm" onclick="deleteMeal('${m.id}')"><i data-lucide="trash-2"></i></button>
        </td>
      </tr>
    `;
  });

  tbody.innerHTML = html;
  if (window.lucide) window.lucide.createIcons();
}

function deleteMeal(id) {
  let meals = loadFromStorage('mealsData', []);
  meals = meals.filter(m => m.id !== id);
  saveToStorage('mealsData', meals);
  renderMealsTable();
  showToast('Food item deleted.', 'error');
}

function renderHabitsTable() {
  const tbody = document.getElementById('adminHabitsTableBody');
  if (!tbody) return;

  const habits = [
    { name: 'Drink water (2,000 ml)', icon: 'droplet', freq: 'Daily', rate: '92%', status: 'Active' },
    { name: 'Complete workout routine', icon: 'dumbbell', freq: 'Daily', rate: '85%', status: 'Active' },
    { name: 'Eat healthy planned meals', icon: 'utensils', freq: 'Daily', rate: '88%', status: 'Active' },
    { name: 'Stay active (8,000 steps)', icon: 'footprints', freq: 'Daily', rate: '76%', status: 'Active' },
    { name: '8-hour healthy sleep', icon: 'moon', freq: 'Daily', rate: '80%', status: 'Active' }
  ];

  let html = '';
  habits.forEach(h => {
    html += `
      <tr>
        <td><strong>${h.name}</strong></td>
        <td><i data-lucide="${h.icon}"></i></td>
        <td>${h.freq}</td>
        <td style="color:var(--accent);font-weight:700;">${h.rate}</td>
        <td><span class="status-dot active"></span> Active</td>
        <td class="text-end">
          <button class="btn btn-sm btn-outline-brand action-btn-sm" onclick="showToast('Habit settings opened', 'info')"><i data-lucide="edit"></i> Edit</button>
        </td>
      </tr>
    `;
  });

  tbody.innerHTML = html;
  if (window.lucide) window.lucide.createIcons();
}

/* ─────────────────────────────────────────────────────────────
   7. ANALYTICS & AI COACH LOGS
───────────────────────────────────────────────────────────── */

function renderAnalyticsCharts() {
  const ctx1 = document.getElementById('chartWaterVolume');
  if (ctx1) {
    if (currentChartInstances['waterVolume']) currentChartInstances['waterVolume'].destroy();
    currentChartInstances['waterVolume'] = new Chart(ctx1, {
      type: 'bar',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{ label: 'Total Liters Hydrated', data: [450, 520, 490, 610, 580, 630, 540], backgroundColor: '#4FC3F7', borderRadius: 6 }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#A0A8C0' } } } }
    });
  }

  const ctx2 = document.getElementById('chartStreakDistribution');
  if (ctx2) {
    if (currentChartInstances['streakDist']) currentChartInstances['streakDist'].destroy();
    currentChartInstances['streakDist'] = new Chart(ctx2, {
      type: 'doughnut',
      data: {
        labels: ['1-3 Days', '4-7 Days', '8-14 Days', '15+ Days'],
        datasets: [{ data: [25, 40, 20, 15], backgroundColor: ['#FF6584', '#FFB830', '#6C63FF', '#00D9A5'] }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { color: '#A0A8C0' } } } }
    });
  }
}

function renderAiCoachLogs() {
  const logs = loadFromStorage('aiLogsData', []);
  const tbody = document.getElementById('adminAiLogsTableBody');
  if (!tbody) return;

  let html = '';
  logs.forEach(l => {
    html += `
      <tr>
        <td><strong>${l.user}</strong></td>
        <td>"${l.query}"</td>
        <td style="color:var(--text-secondary);font-size:13px;">${l.reply}</td>
        <td><span class="badge bg-primary">${l.topic}</span></td>
        <td style="font-size:12px;color:var(--text-muted);">${l.time}</td>
      </tr>
    `;
  });

  tbody.innerHTML = html;
  if (window.lucide) window.lucide.createIcons();
}

/* ─────────────────────────────────────────────────────────────
   8. SETTINGS & UTILITIES
───────────────────────────────────────────────────────────── */

function saveAdminAppSettings(e) {
  e.preventDefault();
  showToast('Application configuration saved successfully! ⚙️', 'success');
}

function saveAdminCredentials(e) {
  e.preventDefault();
  showToast('Admin profile credentials updated.', 'success');
}

function toggleAdminTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  saveToStorage('appTheme', newTheme);
  showToast(`Admin theme set to ${newTheme.toUpperCase()}`, 'info');
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const icons = { success: '✓', error: '✕', info: 'ℹ', warning: '⚠' };
  const toast = document.createElement('div');
  toast.className = `toast-item ${type}`;
  toast.innerHTML = `<span>${icons[type] || 'ℹ'}</span> ${message}`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => { if (container.contains(toast)) container.removeChild(toast); }, 300);
  }, 3000);
}

function logoutAdmin() {
  localStorage.removeItem('currentUser');
  window.location.href = 'login.html';
}

function initAdmin() {
  const isAdminPage = document.getElementById('adminSidebar') || document.getElementById('adminPageContent');
  if (!isAdminPage) return;

  const currentUser = loadFromStorage('currentUser', null);
  if (!currentUser || currentUser.role !== 'admin') {
    window.location.href = 'login.html';
    return;
  }

  seedInitialData();

  const savedTheme = loadFromStorage('appTheme', 'dark');
  document.documentElement.setAttribute('data-theme', savedTheme);

  const dateOptions = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
  if (document.getElementById('adminTopbarDate')) {
    document.getElementById('adminTopbarDate').textContent = new Date().toLocaleDateString('en-US', dateOptions);
  }

  showAdminSection('dashboard');

  // Intercept mouse wheel on sidebar — scroll ONLY sidebar-nav, never the page.
  const adminSidebar = document.getElementById('adminSidebar');
  const sidebarNav   = adminSidebar && adminSidebar.querySelector('.sidebar-nav');
  if (adminSidebar && sidebarNav) {
    adminSidebar.addEventListener('wheel', function (e) {
      e.preventDefault();
      e.stopPropagation();
      sidebarNav.scrollTop += e.deltaY;
    }, { passive: false, capture: true });
  }
}

document.addEventListener('DOMContentLoaded', initAdmin);
