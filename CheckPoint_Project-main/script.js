// RAWG API key (replace with your own key)
const API_KEY = 'b3cfe9fc737a43f6abe0b311e38aab8e';
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();

// Fetch game releases for a specific month
async function fetchGameReleases(year, month) {
  const startDate = new Date(year, month, 1).toISOString().split('T')[0];
  const endDate = new Date(year, month + 1, 0).toISOString().split('T')[0];

  const apiUrl = `https://api.rawg.io/api/games?key=${API_KEY}&dates=${startDate},${endDate}&ordering=-released`;

  try {
    const response = await fetch(apiUrl);
    const data = await response.json();
    renderGameList(data.results);
    renderCalendar(data.results, year, month);
  } catch (error) {
    console.error('Error fetching game releases:', error);
  }
}

// Render calendar grid for the given month and year
function renderCalendar(gameReleases, year, month) {
  const calendarElement = document.getElementById('calendar');
  calendarElement.innerHTML = ''; // Clear previous calendar

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let day = 1; day <= daysInMonth; day++) {
    const dayElement = document.createElement('div');
    dayElement.classList.add('calendar-day');
    dayElement.innerText = day;

    const release = gameReleases.find(game => {
      const gameDate = new Date(game.released);
      return gameDate.getDate() === day && gameDate.getMonth() === month;
    });

    if (release) {
      dayElement.style.backgroundColor = "#ffe0b3";
      dayElement.innerText += `\n${release.name}`;
    }

    calendarElement.appendChild(dayElement);
  }

  document.getElementById('month-label').innerText = `${getMonthName(month)} ${year}`;
}

// Render game list
function renderGameList(gameReleases) {
  const gameList = document.getElementById('game-releases');
  gameList.innerHTML = ''; // Clear previous list

  gameReleases.forEach(game => {
    const listItem = document.createElement('li');
    listItem.innerText = `${game.name} - ${game.released}`;
    gameList.appendChild(listItem);
  });
}

// Handle month navigation
function changeMonth(direction) {
  currentMonth += direction;

  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear -= 1;
  } else if (currentMonth > 11) {
    currentMonth = 0;
    currentYear += 1;
  }

  fetchGameReleases(currentYear, currentMonth);
}

// Helper to get month name
function getMonthName(month) {
  const monthNames = [
    'January', 'February', 'March', 'April', 'May',
    'June', 'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return monthNames[month];
}

// Initialize with the current month
fetchGameReleases(currentYear, currentMonth);
