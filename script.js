/* ============================================================
   AI FITNESS COACH — script.js
   Main JavaScript logic for entire application after login.

   SECTIONS:
     1. STATIC DATA (Goals, Workouts, Diet Plans, Habits, Chatbot)
     2. LOCALSTORAGE HELPERS
     3. USER AUTH & DEMO LOGIN
     4. THEME TOGGLE (DARK / LIGHT MODE)
     5. NAVIGATION & SECTION ROUTING
     6. MY GOAL CONTROLLER
     7. BMI & CALORIE CALCULATORS
     8. WORKOUT PLAN & EXERCISE TRACKER
     9. DIET PLAN & MEAL TRACKER
     10. WATER TRACKER
     11. HABIT TRACKER
     12. STREAK SYSTEM
     13. DASHBOARD RENDERER
     14. PROGRESS PAGE RENDERER
     15. AI COACH CHATBOT ENGINE
     16. APP INITIALIZATION
   ============================================================ */

'use strict';

/* ─────────────────────────────────────────────────────────────
   1. STATIC DATA DEFINITIONS
───────────────────────────────────────────────────────────── */

// ── Goal Definitions ──
const GOAL_DATA = {
  weightLoss: {
    id: 'weightLoss',
    title: 'Lose Weight',
    icon: 'scale',
    description: 'Burn body fat, reduce weight, and build lean definition.',
    workoutFocus: 'HIIT & Fat Burning Full Body Routine',
    calorieAdjustment: '-400 kcal Deficit',
    macroFocus: '40% Protein / 35% Carbs / 25% Fat'
  },
  muscleGain: {
    id: 'muscleGain',
    title: 'Build Muscle',
    icon: 'dumbbell',
    description: 'Increase muscle mass, progressive strength, and hypertrophy.',
    workoutFocus: 'Heavy Compound Strength & Hypertrophy Split',
    calorieAdjustment: '+350 kcal Surplus',
    macroFocus: '35% Protein / 45% Carbs / 20% Fat'
  },
  fitness: {
    id: 'fitness',
    title: 'Improve Fitness',
    icon: 'zap',
    description: 'Boost overall stamina, functional agility, and energy levels.',
    workoutFocus: 'Functional Circuit & Conditioning',
    calorieAdjustment: 'Maintenance Calories',
    macroFocus: '30% Protein / 45% Carbs / 25% Fat'
  },
  maintain: {
    id: 'maintain',
    title: 'Maintain Weight',
    icon: 'utensils',
    description: 'Keep current body weight while enhancing tone and vitality.',
    workoutFocus: 'Balanced Strength & Light Cardio',
    calorieAdjustment: 'Maintenance TDEE',
    macroFocus: '30% Protein / 40% Carbs / 30% Fat'
  },
  endurance: {
    id: 'endurance',
    title: 'Improve Endurance',
    icon: 'activity',
    description: 'Build cardiovascular capacity, stamina, and long-distance energy.',
    workoutFocus: 'Aerobic Cardio & High-Rep Circuit',
    calorieAdjustment: '+100 kcal Energy Fuel',
    macroFocus: '25% Protein / 55% Carbs / 20% Fat'
  }
};

// ── Workout Plans Data ──
const WORKOUT_PLANS = {
  weightLoss: {
    title: 'Fat Loss & Cardio Circuit',
    difficulty: 'Moderate',
    duration: '45 mins',
    exercises: [
      { id: 'ex_wl_1', name: 'Jumping Jacks', sets: 4, reps: '45 sec' },
      { id: 'ex_wl_2', name: 'Bodyweight Squats', sets: 4, reps: '15 reps' },
      { id: 'ex_wl_3', name: 'Mountain Climbers', sets: 3, reps: '40 sec' },
      { id: 'ex_wl_4', name: 'Push-Ups', sets: 3, reps: '12 reps' },
      { id: 'ex_wl_5', name: 'High Knees', sets: 3, reps: '45 sec' },
      { id: 'ex_wl_6', name: 'Plank Hold', sets: 3, reps: '60 sec' }
    ]
  },
  muscleGain: {
    title: 'Hypertrophy & Strength Split',
    difficulty: 'Hard',
    duration: '60 mins',
    exercises: [
      { id: 'ex_mg_1', name: 'Barbell Bench Press', sets: 4, reps: '8-10 reps' },
      { id: 'ex_mg_2', name: 'Barbell Squats', sets: 4, reps: '8-10 reps' },
      { id: 'ex_mg_3', name: 'Dumbbell Bent-Over Row', sets: 4, reps: '10-12 reps' },
      { id: 'ex_mg_4', name: 'Overhead Shoulder Press', sets: 3, reps: '10 reps' },
      { id: 'ex_mg_5', name: 'Romanian Deadlifts', sets: 3, reps: '10 reps' },
      { id: 'ex_mg_6', name: 'Bicep Curls & Tricep Dips', sets: 3, reps: '12 reps' }
    ]
  },
  fitness: {
    title: 'Full Body Athletic Conditioning',
    difficulty: 'Moderate',
    duration: '50 mins',
    exercises: [
      { id: 'ex_ft_1', name: 'Kettlebell Swings', sets: 4, reps: '15 reps' },
      { id: 'ex_ft_2', name: 'Dumbbell Lunges', sets: 3, reps: '12 each' },
      { id: 'ex_ft_3', name: 'Lat Pulldowns', sets: 3, reps: '12 reps' },
      { id: 'ex_ft_4', name: 'Burpees', sets: 3, reps: '10 reps' },
      { id: 'ex_ft_5', name: 'Bicycle Crunches', sets: 3, reps: '20 reps' }
    ]
  },
  endurance: {
    title: 'Stamina & Aerobic Endurance',
    difficulty: 'Moderate',
    duration: '60 mins',
    exercises: [
      { id: 'ex_ed_1', name: 'Treadmill / Outdoor Run', sets: 1, reps: '30 mins' },
      { id: 'ex_ed_2', name: 'Jump Rope Intervals', sets: 4, reps: '2 mins' },
      { id: 'ex_ed_3', name: 'Bodyweight Step-Ups', sets: 3, reps: '20 reps' },
      { id: 'ex_ed_4', name: 'Rowing Machine / Cycling', sets: 1, reps: '15 mins' },
      { id: 'ex_ed_5', name: 'Core Plank & Side Planks', sets: 3, reps: '45 sec' }
    ]
  },
  beginner: {
    title: 'Beginner Bodyweight Foundation',
    difficulty: 'Easy',
    duration: '35 mins',
    exercises: [
      { id: 'ex_bg_1', name: 'Wall / Incline Push-Ups', sets: 3, reps: '10 reps' },
      { id: 'ex_bg_2', name: 'Chair Squats', sets: 3, reps: '12 reps' },
      { id: 'ex_bg_3', name: 'Glute Bridges', sets: 3, reps: '15 reps' },
      { id: 'ex_bg_4', name: 'Standing Knee Raises', sets: 3, reps: '30 sec' },
      { id: 'ex_bg_5', name: 'Cat-Cow & Child Pose Stretch', sets: 2, reps: '60 sec' }
    ]
  }
};

// ── Diet Plans Data ──
const DIET_PLANS = {
  weightLoss: {
    title: 'Low-Calorie Fat Burning Diet',
    targetCalories: '1,600 kcal',
    meals: [
      { id: 'm_wl_1', type: 'Breakfast', name: 'Oatmeal with Blueberries & Almonds', portion: '1 bowl', calories: '320 kcal' },
      { id: 'm_wl_2', type: 'Lunch', name: 'Grilled Chicken Breast & Quinoa Salad', portion: '250g', calories: '450 kcal' },
      { id: 'm_wl_3', type: 'Dinner', name: 'Baked Salmon with Steamed Broccoli', portion: '200g', calories: '480 kcal' },
      { id: 'm_wl_4', type: 'Snack', name: 'Greek Yogurt with Honey & Chia Seeds', portion: '150g', calories: '180 kcal' }
    ]
  },
  muscleGain: {
    title: 'High-Protein Muscle Building Diet',
    targetCalories: '2,600 kcal',
    meals: [
      { id: 'm_mg_1', type: 'Breakfast', name: '4 Whole Eggs Omelette with Whole Wheat Toast', portion: '2 slices + 4 eggs', calories: '550 kcal' },
      { id: 'm_mg_2', type: 'Lunch', name: 'Lean Beef Rice Bowl with Avocado', portion: '350g', calories: '750 kcal' },
      { id: 'm_mg_3', type: 'Dinner', name: 'Grilled Turkey Breast & Sweet Potato', portion: '300g', calories: '650 kcal' },
      { id: 'm_mg_4', type: 'Snack', name: 'Whey Protein Shake & Banana with Peanut Butter', portion: '1 shake', calories: '400 kcal' }
    ]
  },
  fitness: {
    title: 'Balanced Energetic Performance Diet',
    targetCalories: '2,000 kcal',
    meals: [
      { id: 'm_ft_1', type: 'Breakfast', name: 'Avocado Toast with Poached Egg', portion: '2 slices', calories: '420 kcal' },
      { id: 'm_ft_2', type: 'Lunch', name: 'Tuna & Chickpea Salad Wrap', portion: '1 wrap', calories: '520 kcal' },
      { id: 'm_ft_3', type: 'Dinner', name: 'Chicken Stir-Fry with Brown Rice', portion: '300g', calories: '580 kcal' },
      { id: 'm_ft_4', type: 'Snack', name: 'Mixed Nuts & Dried Berries', portion: '50g', calories: '240 kcal' }
    ]
  },
  maintain: {
    title: 'Nutritious Maintenance Diet Plan',
    targetCalories: '2,000 kcal',
    meals: [
      { id: 'm_mt_1', type: 'Breakfast', name: 'Whole Grain Cereal with Almond Milk & Fruit', portion: '1 bowl', calories: '380 kcal' },
      { id: 'm_mt_2', type: 'Lunch', name: 'Mediterranean Chicken Sandwich & Salad', portion: '1 plate', calories: '540 kcal' },
      { id: 'm_mt_3', type: 'Dinner', name: 'Baked Cod with Roasted Vegetables', portion: '250g', calories: '480 kcal' },
      { id: 'm_mt_4', type: 'Snack', name: 'Apple Slices with Almond Butter', portion: '1 medium apple', calories: '200 kcal' }
    ]
  }
};

// ── Default Daily Habits ──
const DEFAULT_HABITS = [
  { id: 'habit_water', icon: 'droplet', name: 'Drink enough water (2,000 ml)' },
  { id: 'habit_workout', icon: 'dumbbell', name: 'Complete daily workout routine' },
  { id: 'habit_diet', icon: 'utensils', name: 'Eat healthy planned meals' },
  { id: 'habit_active', icon: 'footprints', name: 'Stay active & take 8,000 steps' },
  { id: 'habit_sleep', icon: 'moon', name: 'Maintain healthy 8-hour sleep' }
];

/* ─────────────────────────────────────────────────────────────
   2. LOCALSTORAGE HELPER FUNCTIONS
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

function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

function getTodayData() {
  const today = getTodayKey();
  const allDaily = loadFromStorage('dailyTrackerData', {});
  if (!allDaily[today]) {
    allDaily[today] = {
      waterMl: 0,
      completedExercises: {},
      completedMeals: {},
      habits: {}
    };
    saveToStorage('dailyTrackerData', allDaily);
  }
  return allDaily[today];
}

function saveTodayData(todayData) {
  const today = getTodayKey();
  const allDaily = loadFromStorage('dailyTrackerData', {});
  allDaily[today] = todayData;
  saveToStorage('dailyTrackerData', allDaily);
}

/* ─────────────────────────────────────────────────────────────
   3. USER AUTH & DEMO LOGIN
───────────────────────────────────────────────────────────── */

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim().toLowerCase();
  const password = document.getElementById('regPassword').value;
  const confirm = document.getElementById('regConfirm').value;

  if (!name || !email || !password || !confirm) {
    showAuthAlert('Please fill in all registration fields.', 'error');
    return;
  }
  if (password.length < 6) {
    showAuthAlert('Password must be at least 6 characters long.', 'error');
    return;
  }
  if (password !== confirm) {
    showAuthAlert('Passwords do not match.', 'error');
    return;
  }

  const users = loadFromStorage('usersList', []);
  if (users.some(u => u.email === email)) {
    showAuthAlert('An account with this email already exists.', 'error');
    return;
  }

  const newUser = { name, email, password, createdAt: new Date().toISOString() };
  users.push(newUser);
  saveToStorage('usersList', users);

  showAuthAlert('Account created successfully! Please log in.', 'success');
  e.target.reset();
  setTimeout(() => switchAuthTab('login'), 1200);
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const password = document.getElementById('loginPassword').value;

  if (!email || !password) {
    showAuthAlert('Please enter your email address and password.', 'error');
    return;
  }

  const users = loadFromStorage('usersList', []);
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    showAuthAlert('Invalid email or password.', 'error');
    return;
  }

  saveToStorage('currentUser', { name: user.name, email: user.email });
  loadApp();
}

function handleDemoLogin() {
  const demoUser = { name: 'Alex Morgan', email: 'alex@fitcoach.ai' };
  saveToStorage('currentUser', demoUser);

  // Initialize default profile if none exists
  let profile = loadFromStorage('userProfile', null);
  if (!profile) {
    profile = {
      goal: 'weightLoss',
      heightCm: 178,
      weightKg: 74,
      age: 26,
      gender: 'male',
      activityLevel: 1.55,
      bmi: 23.4,
      tdee: 2250
    };
    saveToStorage('userProfile', profile);
  }

  loadApp();
  showToast('Welcome to AI Fitness Coach Demo! 🚀', 'success');
}

function logoutUser() {
  localStorage.removeItem('currentUser');
  window.location.href = 'login.html';
}

function switchAuthTab(tab) {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const loginBtn = document.getElementById('loginTabBtn');
  const registerBtn = document.getElementById('registerTabBtn');
  const alert = document.getElementById('authAlert');

  alert.className = 'alert-custom';
  alert.textContent = '';

  if (tab === 'login') {
    loginForm.style.display = 'block';
    registerForm.style.display = 'none';
    loginBtn.classList.add('active');
    registerBtn.classList.remove('active');
  } else {
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
    registerBtn.classList.add('active');
    loginBtn.classList.remove('active');
  }
}

function showAuthAlert(msg, type) {
  const alert = document.getElementById('authAlert');
  alert.textContent = msg;
  alert.className = `alert-custom ${type} show`;
}

/* ─────────────────────────────────────────────────────────────
   4. THEME TOGGLE (DARK / LIGHT MODE)
───────────────────────────────────────────────────────────── */

function initTheme() {
  const savedTheme = loadFromStorage('appTheme', 'dark');
  applyTheme(savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme(newTheme);
  saveToStorage('appTheme', newTheme);
  showToast(`Switched to ${newTheme.toUpperCase()} mode`, 'info');
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.getElementById('themeToggleBtn');
  if (btn) {
    btn.textContent = theme === 'dark' ? '🌙 Dark' : '☀️ Light';
  }
}

/* ─────────────────────────────────────────────────────────────
   5. NAVIGATION & SECTION ROUTING
───────────────────────────────────────────────────────────── */

function showSection(sectionId) {
  // Hide all section blocks
  document.querySelectorAll('.app-section').forEach(sec => sec.classList.remove('active'));

  // Target element lookup
  let target = document.getElementById('section-' + sectionId);
  if (!target && sectionId === 'profile') target = document.getElementById('section-goal');
  if (!target && sectionId === 'goal') target = document.getElementById('section-profile');
  if (!target && sectionId === 'tracker') target = document.getElementById('section-habits');
  if (!target && sectionId === 'habits') target = document.getElementById('section-tracker');

  if (target) target.classList.add('active');

  // Sidebar active state
  document.querySelectorAll('.nav-link-item').forEach(btn => btn.classList.remove('active'));
  let activeSidebarBtn = document.getElementById('nav-' + sectionId);
  if (!activeSidebarBtn && sectionId === 'profile') activeSidebarBtn = document.getElementById('nav-goal');
  if (!activeSidebarBtn && sectionId === 'tracker') activeSidebarBtn = document.getElementById('nav-habits');
  if (activeSidebarBtn) activeSidebarBtn.classList.add('active');

  // Mobile nav active state
  document.querySelectorAll('.mobile-nav-item').forEach(btn => btn.classList.remove('active'));
  let activeMobileBtn = document.getElementById('mobileNav-' + sectionId);
  if (!activeMobileBtn && sectionId === 'profile') activeMobileBtn = document.getElementById('mobileNav-goal');
  if (!activeMobileBtn && sectionId === 'tracker') activeMobileBtn = document.getElementById('mobileNav-habits');
  if (activeMobileBtn) activeMobileBtn.classList.add('active');

  // Update topbar title
  const titles = {
    dashboard: 'Dashboard Overview',
    profile: 'Profile & Fitness Goals',
    goal: 'Profile & Fitness Goals',
    bmi: 'BMI & Calorie Calculator',
    workout: 'Workout Plan',
    diet: 'Diet Plan',
    tracker: 'Daily Tracker & Habits',
    habits: 'Daily Tracker & Habits',
    water: 'Water Tracker',
    progress: 'Progress & Analytics',
    coach: 'AI Fitness Coach'
  };
  document.getElementById('topbarTitle').textContent = titles[sectionId] || 'Dashboard';

  // Section render updates
  if (sectionId === 'dashboard') renderDashboard();
  if (sectionId === 'profile' || sectionId === 'goal') renderGoalSection();
  if (sectionId === 'bmi') loadBmiForm();
  if (sectionId === 'workout') renderWorkoutSection();
  if (sectionId === 'diet') renderDietSection();
  if (sectionId === 'tracker' || sectionId === 'habits') renderHabitsSection();
  if (sectionId === 'water') renderWaterSection();
  if (sectionId === 'progress') renderProgressSection();
  if (sectionId === 'coach') renderCoachSection();

  if (window.lucide) window.lucide.createIcons();
  closeMobileSidebar();
}

function openMobileSidebar() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('sidebarOverlay').classList.add('show');
}

function closeMobileSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('show');
}

/* ─────────────────────────────────────────────────────────────
   6. MY GOAL CONTROLLER
───────────────────────────────────────────────────────────── */

function selectGoal(goalId) {
  if (!GOAL_DATA[goalId]) return;

  const profile = loadFromStorage('userProfile', {});
  profile.goal = goalId;
  saveToStorage('userProfile', profile);

  renderGoalSection();
  showToast(`Goal set to ${GOAL_DATA[goalId].title}! 🎯`, 'success');
}

function renderGoalSection() {
  const profile = loadFromStorage('userProfile', {});
  const currentGoalId = profile.goal || 'fitness';

  // Update cards visual selection
  Object.keys(GOAL_DATA).forEach(id => {
    const card = document.getElementById('goal-' + id);
    if (card) {
      if (id === currentGoalId) {
        card.classList.add('selected');
      } else {
        card.classList.remove('selected');
      }
    }
  });

  // Update Impact Details Card
  const goalObj = GOAL_DATA[currentGoalId];
  if (goalObj) {
    document.getElementById('goalDetailsTitle').textContent = `Active Goal Impact: ${goalObj.title}`;
    document.getElementById('goalWorkoutFocus').textContent = goalObj.workoutFocus;
    document.getElementById('goalCalorieFocus').textContent = goalObj.calorieAdjustment;
    document.getElementById('goalMacroFocus').textContent = goalObj.macroFocus;
  }
}

/* ─────────────────────────────────────────────────────────────
   7. BMI & CALORIE CALCULATORS
───────────────────────────────────────────────────────────── */

function calculateBMI() {
  const heightCm = parseFloat(document.getElementById('bmiHeight').value);
  const weightKg = parseFloat(document.getElementById('bmiWeight').value);

  if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) {
    showToast('Please enter valid height and weight values.', 'error');
    return;
  }

  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  const bmiRounded = Math.round(bmi * 10) / 10;

  let category = '', cssClass = '', needlePercent = 0, explanation = '';

  if (bmi < 18.5) {
    category = 'Underweight';
    cssClass = 'bmi-underweight';
    needlePercent = Math.min((bmi / 18.5) * 25, 24);
    explanation = 'Consider increasing caloric intake with nutritious proteins and healthy fats.';
  } else if (bmi < 25) {
    category = 'Normal Weight';
    cssClass = 'bmi-normal';
    needlePercent = 25 + ((bmi - 18.5) / 6.5) * 25;
    explanation = 'Great job! Your body mass index is within a healthy standard range.';
  } else if (bmi < 30) {
    category = 'Overweight';
    cssClass = 'bmi-overweight';
    needlePercent = 50 + ((bmi - 25) / 5) * 25;
    explanation = 'Regular workouts and a slight caloric deficit can help bring your BMI down.';
  } else {
    category = 'Obese';
    cssClass = 'bmi-obese';
    needlePercent = Math.min(75 + ((bmi - 30) / 10) * 25, 96);
    explanation = 'Focus on consistent daily exercise routines, proper hydration, and diet tracking.';
  }

  // Display result
  const box = document.getElementById('bmiResultBox');
  box.innerHTML = `
    <div class="bmi-value-display">${bmiRounded}</div>
    <span class="bmi-category-badge ${cssClass}">${category}</span>
    <p style="font-size:12px;color:var(--text-secondary);margin-top:8px;">${explanation}</p>
  `;

  document.getElementById('bmiNeedle').style.left = `${Math.max(4, Math.min(needlePercent, 96))}%`;

  // Save to profile
  const profile = loadFromStorage('userProfile', {});
  profile.bmi = bmiRounded;
  profile.heightCm = heightCm;
  profile.weightKg = weightKg;
  saveToStorage('userProfile', profile);

  showToast(`BMI calculated: ${bmiRounded} (${category})`, 'success');
}

function calculateCalories() {
  const age = parseInt(document.getElementById('calAge').value);
  const gender = document.getElementById('calGender').value;
  const heightCm = parseFloat(document.getElementById('calHeight').value);
  const weightKg = parseFloat(document.getElementById('calWeight').value);
  const activity = parseFloat(document.getElementById('calActivity').value);

  if (!age || !heightCm || !weightKg || age <= 0 || heightCm <= 0 || weightKg <= 0) {
    showToast('Please enter valid details for all fields.', 'error');
    return;
  }

  // Mifflin-St Jeor formula
  let bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age);
  bmr += (gender === 'male' ? 5 : -161);
  const bmrRounded = Math.round(bmr);
  const tdee = Math.round(bmr * activity);

  const profile = loadFromStorage('userProfile', {});
  const currentGoal = profile.goal || 'fitness';

  let goalCal = tdee;
  let goalLabel = 'Maintenance';

  if (currentGoal === 'weightLoss') {
    goalCal = tdee - 400;
    goalLabel = 'Fat Loss Target';
  } else if (currentGoal === 'muscleGain') {
    goalCal = tdee + 350;
    goalLabel = 'Muscle Gain Target';
  } else if (currentGoal === 'endurance') {
    goalCal = tdee + 100;
    goalLabel = 'Endurance Target';
  }

  document.getElementById('resultBMR').textContent = bmrRounded.toLocaleString();
  document.getElementById('resultTDEE').textContent = tdee.toLocaleString();
  document.getElementById('resultGoalCal').textContent = goalCal.toLocaleString();
  document.getElementById('goalCalLabel').textContent = goalLabel;
  document.getElementById('calorieResults').style.display = 'block';

  // Save to profile
  profile.bmr = bmrRounded;
  profile.tdee = tdee;
  profile.targetCalories = goalCal;
  saveToStorage('userProfile', profile);

  showToast('Daily calories calculated & saved! 🔥', 'success');
}

function loadBmiForm() {
  const profile = loadFromStorage('userProfile', {});
  if (profile.heightCm) {
    document.getElementById('bmiHeight').value = profile.heightCm;
    document.getElementById('calHeight').value = profile.heightCm;
  }
  if (profile.weightKg) {
    document.getElementById('bmiWeight').value = profile.weightKg;
    document.getElementById('calWeight').value = profile.weightKg;
  }
  if (profile.age) document.getElementById('calAge').value = profile.age;
  if (profile.gender) document.getElementById('calGender').value = profile.gender;
  if (profile.activityLevel) document.getElementById('calActivity').value = profile.activityLevel;
}

/* ─────────────────────────────────────────────────────────────
   8. WORKOUT PLAN & EXERCISE TRACKER
───────────────────────────────────────────────────────────── */

let currentWorkoutCategory = 'weightLoss';

function switchWorkoutCategory(categoryKey) {
  currentWorkoutCategory = categoryKey;

  // Update tabs visual active state
  ['weightLoss', 'muscleGain', 'fitness', 'endurance', 'beginner'].forEach(cat => {
    const tabBtn = document.getElementById('wtab-' + cat);
    if (tabBtn) {
      if (cat === categoryKey) tabBtn.classList.add('active');
      else tabBtn.classList.remove('active');
    }
  });

  renderWorkoutSection();
}

function renderWorkoutSection() {
  const container = document.getElementById('workoutPlanContainer');
  const plan = WORKOUT_PLANS[currentWorkoutCategory] || WORKOUT_PLANS.weightLoss;
  const todayData = getTodayData();
  const completedExs = todayData.completedExercises || {};

  const totalExercises = plan.exercises.length;
  let doneCount = 0;

  let html = `
    <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
      <div>
        <h3 style="font-size:18px;margin:0;">${plan.title}</h3>
        <p class="text-muted-custom mb-0" style="font-size:13px;">Difficulty: <strong>${plan.difficulty}</strong> | Duration: <strong>${plan.duration}</strong></p>
      </div>
      <span class="badge" style="background:rgba(108,99,255,0.2);color:var(--primary-light);font-size:13px;padding:6px 14px;border-radius:20px;">
        Interactive Exercise Checklist
      </span>
    </div>

    <div class="exercise-list-wrapper mt-3">
  `;

  plan.exercises.forEach(ex => {
    const isDone = completedExs[ex.id] === true;
    if (isDone) doneCount++;

    html += `
      <div class="exercise-check-item ${isDone ? 'completed' : ''}" onclick="toggleExercise('${ex.id}')">
        <div class="d-flex align-items-center gap-3">
          <div class="habit-checkbox">${isDone ? '✓' : ''}</div>
          <div>
            <strong style="font-size:14px;">${ex.name}</strong>
            <div style="font-size:12px;color:var(--text-secondary);">${ex.sets} Sets × ${ex.reps}</div>
          </div>
        </div>
        <span style="font-size:12px;font-weight:600;color:${isDone ? 'var(--accent)' : 'var(--text-muted)'};">
          ${isDone ? 'Done ✓' : 'Pending'}
        </span>
      </div>
    `;
  });

  const pct = Math.round((doneCount / totalExercises) * 100);

  html += `
    </div>
    <div class="mt-4 pt-3 border-top border-subtle d-flex justify-content-between align-items-center flex-wrap gap-2">
      <div style="font-size:14px;font-weight:600;">
        Progress: <span style="color:var(--accent);">${doneCount} / ${totalExercises} completed</span> (${pct}%)
      </div>
      <div class="progress-bar-custom" style="width:200px;">
        <div class="progress-fill" style="width:${pct}%;"></div>
      </div>
    </div>
  `;

  container.innerHTML = html;
}

function toggleExercise(exerciseId) {
  const todayData = getTodayData();
  todayData.completedExercises[exerciseId] = !todayData.completedExercises[exerciseId];
  saveTodayData(todayData);

  renderWorkoutSection();
  updateDashboardStats();
}

/* ─────────────────────────────────────────────────────────────
   9. DIET PLAN & MEAL TRACKER
───────────────────────────────────────────────────────────── */

let currentDietCategory = 'weightLoss';

function switchDietCategory(catKey) {
  currentDietCategory = catKey;

  ['weightLoss', 'muscleGain', 'fitness', 'maintain'].forEach(cat => {
    const tabBtn = document.getElementById('dtab-' + cat);
    if (tabBtn) {
      if (cat === catKey) tabBtn.classList.add('active');
      else tabBtn.classList.remove('active');
    }
  });

  renderDietSection();
}

function renderDietSection() {
  const container = document.getElementById('dietPlanContainer');
  const plan = DIET_PLANS[currentDietCategory] || DIET_PLANS.weightLoss;
  const todayData = getTodayData();
  const completedMeals = todayData.completedMeals || {};

  const totalMeals = plan.meals.length;
  let doneCount = 0;

  let html = `
    <div class="glass-card mb-4">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h3 style="font-size:18px;margin:0;">${plan.title}</h3>
          <p class="text-muted-custom mb-0" style="font-size:13px;">Target Energy: <strong>${plan.targetCalories}</strong></p>
        </div>
        <span class="badge" style="background:rgba(0,217,165,0.2);color:var(--accent);font-size:13px;padding:6px 14px;border-radius:20px;">
          Meal Completion Tracker
        </span>
      </div>

      <div class="row g-3">
  `;

  plan.meals.forEach(meal => {
    const isDone = completedMeals[meal.id] === true;
    if (isDone) doneCount++;

    html += `
      <div class="col-md-6">
        <div class="p-3 rounded-3" style="background:var(--bg-input);border:1px solid ${isDone ? 'var(--accent)' : 'var(--border)'};">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span style="font-size:11px;font-weight:700;color:var(--primary-light);text-transform:uppercase;">${meal.type}</span>
            <span style="font-size:12px;font-weight:700;color:var(--accent);">${meal.calories}</span>
          </div>
          <h4 style="font-size:15px;font-weight:700;margin-bottom:4px;">${meal.name}</h4>
          <p style="font-size:12px;color:var(--text-secondary);margin-bottom:12px;">Portion: ${meal.portion}</p>

          <button
            class="btn ${isDone ? 'btn-success' : 'btn-outline-brand'} w-100"
            onclick="toggleMeal('${meal.id}')"
            style="font-size:12px;padding:6px;"
          >
            ${isDone ? '✓ Completed' : 'Mark as Eaten'}
          </button>
        </div>
      </div>
    `;
  });

  const pct = Math.round((doneCount / totalMeals) * 100);

  html += `
      </div>

      <div class="mt-4 pt-3 border-top border-subtle d-flex justify-content-between align-items-center flex-wrap gap-2">
        <div style="font-size:14px;font-weight:600;">
          Meals Completed: <span style="color:var(--accent);">${doneCount} / ${totalMeals} eaten</span> (${pct}%)
        </div>
        <div class="progress-bar-custom" style="width:200px;">
          <div class="progress-fill" style="width:${pct}%;"></div>
        </div>
      </div>

    </div>
  `;

  container.innerHTML = html;
}

function toggleMeal(mealId) {
  const todayData = getTodayData();
  todayData.completedMeals[mealId] = !todayData.completedMeals[mealId];
  saveTodayData(todayData);

  renderDietSection();
  updateDashboardStats();
}

/* ─────────────────────────────────────────────────────────────
   10. WATER TRACKER
───────────────────────────────────────────────────────────── */

function addWater(amountMl) {
  const todayData = getTodayData();
  todayData.waterMl = Math.min((todayData.waterMl || 0) + amountMl, 3500);
  saveTodayData(todayData);

  renderWaterSection();
  updateDashboardStats();
  showToast(`Added +${amountMl} ml water! 💧`, 'success');
}

function resetWater() {
  const todayData = getTodayData();
  todayData.waterMl = 0;
  saveTodayData(todayData);

  renderWaterSection();
  updateDashboardStats();
  showToast('Water tracker reset.', 'info');
}

function toggleWaterGlass(glassIndex) {
  const todayData = getTodayData();
  const currentGlasses = Math.floor((todayData.waterMl || 0) / 250);

  if (glassIndex < currentGlasses) {
    todayData.waterMl = glassIndex * 250;
  } else {
    todayData.waterMl = (glassIndex + 1) * 250;
  }

  saveTodayData(todayData);
  renderWaterSection();
  updateDashboardStats();
}

function renderWaterSection() {
  const todayData = getTodayData();
  const waterMl = todayData.waterMl || 0;
  const targetMl = 2000;
  const glasses = Math.min(Math.floor(waterMl / 250), 8);
  const pct = Math.min(Math.round((waterMl / targetMl) * 100), 100);

  document.getElementById('waterAmountText').textContent = `${waterMl.toLocaleString()} ml`;
  document.getElementById('waterGlassesCount').textContent = glasses;
  document.getElementById('waterSectionFill').style.width = `${pct}%`;

  const grid = document.getElementById('waterGlassesGrid');
  let gridHtml = '';
  for (let i = 0; i < 8; i++) {
    const isFilled = i < glasses;
    gridHtml += `
      <div class="water-glass ${isFilled ? 'filled' : ''}" onclick="toggleWaterGlass(${i})">
        <svg viewBox="0 0 40 55" fill="none">
          <path d="M8 8 L6 50 Q6 52 8 52 L32 52 Q34 52 34 50 L32 8 Z" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/>
          <path class="glass-fill" d="M9 30 L7.5 50 Q7.5 51 9 51 L31 51 Q32.5 51 32.5 50 L31 30 Z"/>
          <path d="M8 8 L32 8" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/>
        </svg>
        <span style="font-size:10px;margin-top:4px;color:var(--text-muted);">${(i + 1) * 250} ml</span>
      </div>
    `;
  }
  grid.innerHTML = gridHtml;

  const mot = document.getElementById('waterSectionMotivation');
  if (waterMl >= 2000) mot.textContent = '🎉 Goal Achieved! Excellent hydration today!';
  else if (waterMl >= 1000) mot.textContent = '👍 Halfway there! Keep sipping throughout the day!';
  else if (waterMl > 0) mot.textContent = '💧 Good start! Stay consistent for peak energy.';
  else mot.textContent = 'Start logging your water to stay energized.';
}

/* ─────────────────────────────────────────────────────────────
   11. HABIT TRACKER
───────────────────────────────────────────────────────────── */

function toggleHabit(habitId) {
  const todayData = getTodayData();
  todayData.habits[habitId] = !todayData.habits[habitId];
  saveTodayData(todayData);

  renderHabitsSection();
  updateDashboardStats();
}

function resetHabitsToday() {
  const todayData = getTodayData();
  todayData.habits = {};
  saveTodayData(todayData);

  renderHabitsSection();
  updateDashboardStats();
  showToast('Today\'s habits reset.', 'info');
}

function renderHabitsSection() {
  const todayData = getTodayData();
  const habitsState = todayData.habits || {};
  const container = document.getElementById('habitSectionList');

  let doneCount = 0;
  let html = '';

  DEFAULT_HABITS.forEach(h => {
    const isDone = habitsState[h.id] === true;
    if (isDone) doneCount++;

    html += `
      <div class="habit-item ${isDone ? 'done' : ''}" onclick="toggleHabit('${h.id}')">
        <div class="habit-checkbox">${isDone ? '✓' : ''}</div>
        <span class="habit-emoji"><i data-lucide="${h.icon}"></i></span>
        <span class="habit-name">${h.name}</span>
        <span style="font-size:12px;font-weight:600;color:${isDone ? 'var(--accent)' : 'var(--text-muted)'};">
          ${isDone ? 'Done' : 'To Do'}
        </span>
      </div>
    `;
  });

  const total = DEFAULT_HABITS.length;
  const pct = Math.round((doneCount / total) * 100);

  container.innerHTML = html;
  document.getElementById('habitSectionText').textContent = `${doneCount}/${total}`;
  document.getElementById('habitSectionFill').style.width = `${pct}%`;

  // Ring update
  updateProgressRing(doneCount, total);
  if (window.lucide) window.lucide.createIcons();
}

function updateProgressRing(done, total) {
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  const fillCircle = document.getElementById('habitRingFill');
  if (fillCircle) {
    fillCircle.style.strokeDasharray = circumference;
    fillCircle.style.strokeDashoffset = offset;
  }
  const ringVal = document.getElementById('habitRingValue');
  if (ringVal) ringVal.textContent = `${pct}%`;
}

/* ─────────────────────────────────────────────────────────────
   12. STREAK SYSTEM
───────────────────────────────────────────────────────────── */

function checkInToday() {
  const today = getTodayKey();
  let streakData = loadFromStorage('streakData', {
    currentStreak: 0,
    longestStreak: 0,
    lastCheckedIn: null
  });

  if (streakData.lastCheckedIn === today) {
    showToast('Already checked in today! ✓', 'info');
    return;
  }

  // Check yesterday's date
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = yesterday.toISOString().slice(0, 10);

  if (streakData.lastCheckedIn === yesterdayKey) {
    streakData.currentStreak += 1;
  } else {
    streakData.currentStreak = 1;
  }

  streakData.lastCheckedIn = today;
  if (streakData.currentStreak > streakData.longestStreak) {
    streakData.longestStreak = streakData.currentStreak;
  }

  saveToStorage('streakData', streakData);
  renderStreakUI();
  showToast(`🔥 Checked In! Current Streak: ${streakData.currentStreak} Days`, 'success');
}

function renderStreakUI() {
  const streakData = loadFromStorage('streakData', { currentStreak: 0, longestStreak: 0, lastCheckedIn: null });
  const today = getTodayKey();
  const isCheckedIn = streakData.lastCheckedIn === today;

  document.getElementById('statStreakDashboard').textContent = streakData.currentStreak;
  document.getElementById('dashStreakNumber').textContent = streakData.currentStreak;
  document.getElementById('dashLongestStreak').textContent = streakData.longestStreak;
  const topStreak = document.getElementById('topbarStreak');
  if (topStreak) {
    topStreak.innerHTML = `<i data-lucide="flame" style="width:14px;height:14px;"></i> ${streakData.currentStreak} day streak`;
  }

  const btn = document.getElementById('dashCheckinBtn');
  if (btn) {
    btn.disabled = isCheckedIn;
    btn.textContent = isCheckedIn ? '✓ Checked In Today!' : 'Check In Today ✓';
    btn.style.opacity = isCheckedIn ? '0.7' : '1';
  }
  if (window.lucide) window.lucide.createIcons();
}

/* ─────────────────────────────────────────────────────────────
   13. DASHBOARD RENDERER
───────────────────────────────────────────────────────────── */

function renderDashboard() {
  const user = loadFromStorage('currentUser', { name: 'Alex Johnson' });
  const profile = loadFromStorage('userProfile', {});
  const todayData = getTodayData();

  // 1. Greeting
  const hour = new Date().getHours();
  let greetWord = 'Good morning';
  if (hour >= 12 && hour < 17) greetWord = 'Good afternoon';
  else if (hour >= 17) greetWord = 'Good evening';
  document.getElementById('greetingName').textContent = user.name.split(' ')[0];
  document.getElementById('dashboardHeading').innerHTML = `${greetWord}, <span id="greetingName">${user.name.split(' ')[0]}</span> 👋`;

  // 2. Date
  const dateOptions = { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' };
  document.getElementById('dashboardDateText').textContent = new Date().toLocaleDateString('en-US', dateOptions);

  // 3. Stats Computations
  const waterMl = todayData.waterMl || 0;
  const currentGoalId = profile.goal || 'fitness';
  const workoutPlan = WORKOUT_PLANS[currentGoalId] || WORKOUT_PLANS.weightLoss;
  const dietPlan = DIET_PLANS[currentGoalId] || DIET_PLANS.weightLoss;

  // Exercises done count
  const doneExsCount = Object.values(todayData.completedExercises || {}).filter(Boolean).length;
  const totalExsCount = workoutPlan.exercises.length;

  // Meals done count
  const doneMealsCount = Object.values(todayData.completedMeals || {}).filter(Boolean).length;
  const totalMealsCount = dietPlan.meals.length;

  // Habits done count
  const doneHabitsCount = Object.values(todayData.habits || {}).filter(Boolean).length;
  const totalHabitsCount = DEFAULT_HABITS.length;

  // Overall Progress %
  const waterPct = Math.min((waterMl / 2000), 1);
  const workoutPct = totalExsCount > 0 ? (doneExsCount / totalExsCount) : 0;
  const mealPct = totalMealsCount > 0 ? (doneMealsCount / totalMealsCount) : 0;
  const habitPct = totalHabitsCount > 0 ? (doneHabitsCount / totalHabitsCount) : 0;

  const overallPct = Math.round(((waterPct + workoutPct + mealPct + habitPct) / 4) * 100);

  // Update 6 cards
  document.getElementById('dashOverallProgress').textContent = `${overallPct}%`;
  document.getElementById('statWaterDashboard').textContent = `${waterMl} / 2000`;
  document.getElementById('statWorkoutDashboard').textContent = `${doneExsCount}/${totalExsCount}`;
  document.getElementById('statMealsDashboard').textContent = `${doneMealsCount}/${totalMealsCount}`;
  document.getElementById('statHabitsDashboard').textContent = `${doneHabitsCount}/${totalHabitsCount}`;

  // Goal & BMI
  const goalObj = GOAL_DATA[currentGoalId] || GOAL_DATA.fitness;
  const dashEmoji = document.getElementById('dashGoalEmoji');
  if (dashEmoji) {
    dashEmoji.innerHTML = `<i data-lucide="${goalObj.icon || 'target'}"></i>`;
  }
  document.getElementById('dashGoalTitle').textContent = goalObj.title;
  document.getElementById('dashGoalDesc').textContent = goalObj.description;

  document.getElementById('dashBmiValue').textContent = profile.bmi ? profile.bmi : '--';
  document.getElementById('dashBmrValue').textContent = profile.bmr ? `${profile.bmr} kcal` : '-- kcal';
  document.getElementById('dashCalorieTarget').textContent = profile.targetCalories ? profile.targetCalories.toLocaleString() : '2,000';

  // Recommendations
  renderDashboardRecommendations(currentGoalId);
  renderStreakUI();
  if (window.lucide) window.lucide.createIcons();
}

function renderDashboardRecommendations(goalId) {
  const workoutPlan = WORKOUT_PLANS[goalId] || WORKOUT_PLANS.weightLoss;
  const dietPlan = DIET_PLANS[goalId] || DIET_PLANS.weightLoss;

  document.getElementById('dashRecommendedWorkout').innerHTML = `
    <div class="p-3 rounded-3 mb-2" style="background:var(--bg-input);border:1px solid var(--border);">
      <div class="d-flex justify-content-between align-items-center mb-1">
        <strong style="font-size:15px;">${workoutPlan.title}</strong>
        <span class="badge bg-primary" style="font-size:10px;">${workoutPlan.duration}</span>
      </div>
      <p style="font-size:12px;color:var(--text-secondary);margin:0;">Includes ${workoutPlan.exercises.length} key exercises targeting ${workoutPlan.difficulty.toLowerCase()} intensity.</p>
    </div>
  `;

  document.getElementById('dashRecommendedDiet').innerHTML = `
    <div class="p-3 rounded-3 mb-2" style="background:var(--bg-input);border:1px solid var(--border);">
      <div class="d-flex justify-content-between align-items-center mb-1">
        <strong style="font-size:15px;">${dietPlan.title}</strong>
        <span class="badge bg-success" style="font-size:10px;">${dietPlan.targetCalories}</span>
      </div>
      <p style="font-size:12px;color:var(--text-secondary);margin:0;">4 structured meals designed to match your target calories.</p>
    </div>
  `;
}

/* ─────────────────────────────────────────────────────────────
   14. PROGRESS PAGE RENDERER
───────────────────────────────────────────────────────────── */

function renderProgressSection() {
  const profile = loadFromStorage('userProfile', {});
  const streakData = loadFromStorage('streakData', { currentStreak: 0, longestStreak: 0 });
  const todayData = getTodayData();

  const currentGoalId = profile.goal || 'fitness';
  const goalObj = GOAL_DATA[currentGoalId] || GOAL_DATA.fitness;

  document.getElementById('progressGoalName').textContent = goalObj.title;
  document.getElementById('progressBMI').textContent = profile.bmi || '--';
  document.getElementById('progressTargetCalories').textContent = profile.targetCalories ? `${profile.targetCalories.toLocaleString()} kcal` : '2,000 kcal';
  document.getElementById('progressStreakText').textContent = `${streakData.currentStreak} / ${streakData.longestStreak} 🔥`;

  // Workout progress
  const workoutPlan = WORKOUT_PLANS[currentGoalId] || WORKOUT_PLANS.weightLoss;
  const doneExs = Object.values(todayData.completedExercises || {}).filter(Boolean).length;
  const wPct = Math.round((doneExs / workoutPlan.exercises.length) * 100);
  document.getElementById('progWorkoutText').textContent = `${wPct}% (${doneExs}/${workoutPlan.exercises.length})`;
  document.getElementById('progWorkoutFill').style.width = `${wPct}%`;

  // Meal progress
  const dietPlan = DIET_PLANS[currentGoalId] || DIET_PLANS.weightLoss;
  const doneMeals = Object.values(todayData.completedMeals || {}).filter(Boolean).length;
  const mPct = Math.round((doneMeals / dietPlan.meals.length) * 100);
  document.getElementById('progMealText').textContent = `${mPct}% (${doneMeals}/${dietPlan.meals.length})`;
  document.getElementById('progMealFill').style.width = `${mPct}%`;

  // Habit progress
  const doneHabits = Object.values(todayData.habits || {}).filter(Boolean).length;
  const hPct = Math.round((doneHabits / DEFAULT_HABITS.length) * 100);
  document.getElementById('progHabitText').textContent = `${hPct}% (${doneHabits}/${DEFAULT_HABITS.length})`;
  document.getElementById('progHabitFill').style.width = `${hPct}%`;

  // Water progress
  const waterMl = todayData.waterMl || 0;
  const watPct = Math.min(Math.round((waterMl / 2000) * 100), 100);
  document.getElementById('progWaterText').textContent = `${watPct}% (${waterMl}/2,000 ml)`;
  document.getElementById('progWaterFill').style.width = `${watPct}%`;
}

/* ─────────────────────────────────────────────────────────────
   15. AI COACH CHATBOT ENGINE
───────────────────────────────────────────────────────────── */

const CHATBOT_RESPONSES = [
  {
    triggers: ['what workout should i do', 'workout advice', 'workout recommendation', 'exercise advice', 'help me with my workout'],
    getReply: (goal) => {
      if (goal === 'weightLoss') return '💪 For **Weight Loss**, focus on high-intensity circuit training, jumping jacks, squats, and mountain climbers. Keep your heart rate up with short rest periods!';
      if (goal === 'muscleGain') return '💪 For **Building Muscle**, prioritize progressive resistance training: bench press, barbell squats, bent-over rows, and shoulder presses with 8-12 rep range!';
      if (goal === 'endurance') return '🏃 For **Endurance**, engage in steady-state running, jump rope intervals, rowing, and bodyweight step-ups for 45-60 minutes!';
      return '⚡ For **General Fitness**, perform full-body athletic movements including kettlebell swings, lunges, burpees, and core planks 3-4 times a week!';
    }
  },
  {
    triggers: ['what should i eat', 'diet advice', 'meal advice', 'nutrition advice', 'food'],
    getReply: (goal) => {
      if (goal === 'weightLoss') return '🥗 For **Weight Loss**, maintain a 400 kcal deficit. Eat high-protein lean chicken breast, salmon, egg whites, quinoa, and green veggies!';
      if (goal === 'muscleGain') return '🥩 For **Muscle Gain**, eat a 350 kcal surplus. Focus on eggs, lean beef, sweet potatoes, brown rice, and whey protein shakes!';
      return '🥗 Maintain balanced nutrition with 30% Protein, 40% Complex Carbs, and 30% Healthy Fats (avocado, olive oil, almonds)!';
    }
  },
  {
    triggers: ['how much water should i drink', 'water', 'hydration', 'fluid'],
    getReply: () => '💧 You should drink at least **2,000 ml (8 glasses)** of water daily. If you workout heavily, increase intake to 2,500-3,000 ml!'
  },
  {
    triggers: ['how can i stay consistent', 'consistent', 'motivation', 'give me motivation'],
    getReply: () => '⚡ Consistency comes from building small daily habits! Don\'t break your **Daily Streak**. Even 15 minutes of exercise a day compounds into massive transformation over 90 days!'
  },
  {
    triggers: ['what is my goal', 'my goal'],
    getReply: (goal) => `🎯 Your current active goal is set to **${GOAL_DATA[goal]?.title || 'General Fitness'}**. You can change your goal anytime from the "My Goal" page!`
  },
  {
    triggers: ['beginner', 'im a beginner', 'new here'],
    getReply: () => '🌱 Welcome! Start with our **Beginner Bodyweight Foundation** workout plan and track your 8 glasses of water daily. Focus on form first, then increase intensity!'
  }
];

function getChatbotReply(userQuery) {
  const text = userQuery.toLowerCase().trim();
  const profile = loadFromStorage('userProfile', {});
  const activeGoal = profile.goal || 'fitness';

  for (let item of CHATBOT_RESPONSES) {
    if (item.triggers.some(t => text.includes(t))) {
      return item.getReply(activeGoal);
    }
  }

  return '🤖 I\'m your AI Fitness Coach! Ask me: "What workout should I do?", "What should I eat?", "How much water should I drink?", or "Give me motivation"!';
}

function sendInlineChat() {
  const input = document.getElementById('inlineChatInput');
  const query = input.value.trim();
  if (!query) return;

  addChatBubble('inlineChatMessages', 'user', query);
  input.value = '';

  showTypingIndicator('inlineChatMessages', () => {
    const reply = getChatbotReply(query);
    addChatBubble('inlineChatMessages', 'bot', reply);
  });
}

function sendChatMessage() {
  const input = document.getElementById('chatbotInput');
  const query = input.value.trim();
  if (!query) return;

  addChatBubble('chatbotMessages', 'user', query);
  input.value = '';

  showTypingIndicator('chatbotMessages', () => {
    const reply = getChatbotReply(query);
    addChatBubble('chatbotMessages', 'bot', reply);
  });
}

function sendSuggestion(text) {
  document.getElementById('inlineChatInput').value = text;
  sendInlineChat();
}

function addChatBubble(containerId, sender, text) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${sender}`;
  bubble.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
}

function showTypingIndicator(containerId, callback) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const typing = document.createElement('div');
  typing.className = 'typing-indicator';
  typing.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
  container.appendChild(typing);
  container.scrollTop = container.scrollHeight;

  setTimeout(() => {
    if (container.contains(typing)) container.removeChild(typing);
    callback();
  }, 700);
}

function toggleChatbot() {
  const win = document.getElementById('chatbotWindow');
  win.classList.toggle('open');
}

function renderCoachSection() {
  const profile = loadFromStorage('userProfile', {});
  const goalObj = GOAL_DATA[profile.goal || 'fitness'];
  document.getElementById('coachGoalBadge').textContent = goalObj ? goalObj.title : 'General Fitness';

  const container = document.getElementById('inlineChatMessages');
  if (container && container.children.length === 0) {
    addChatBubble('inlineChatMessages', 'bot', '👋 Hi! I\'m your **AI Fitness Coach**. Ask me about your goal, workouts, diet plans, hydration, or motivation!');
  }
}

/* ─────────────────────────────────────────────────────────────
   16. APP INITIALIZATION & ENTRY POINT
───────────────────────────────────────────────────────────── */

function logoutUser() {
  localStorage.removeItem('currentUser');
  window.location.href = 'login.html';
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const icons = { success: '✓', error: '✕', info: 'ℹ' };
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

function init() {
  initTheme();

  const appShell = document.getElementById('app-shell');
  if (!appShell) return;

  const currentUser = loadFromStorage('currentUser', null);
  if (!currentUser) {
    window.location.href = 'login.html';
    return;
  }

  const nameEl = document.getElementById('sidebarUserName');
  const emailEl = document.getElementById('sidebarUserEmail');
  const avatarEl = document.getElementById('sidebarAvatar');
  if (nameEl) nameEl.textContent = currentUser.name;
  if (emailEl) emailEl.textContent = currentUser.email;
  if (avatarEl) avatarEl.textContent = currentUser.name.charAt(0).toUpperCase();

  appShell.classList.add('visible');

  const dateOptions = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
  const topbarDate = document.getElementById('topbarDate');
  if (topbarDate) topbarDate.textContent = new Date().toLocaleDateString('en-US', dateOptions);

  renderDashboard();
  showSection('dashboard');

  if (window.lucide) window.lucide.createIcons();
}

document.addEventListener('DOMContentLoaded', init);
