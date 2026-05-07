export function getValidTradingDate(now = new Date()) {
  const currentHour = now.getHours();        // 0-23
  const currentMinute = now.getMinutes();    // 0-59
  const currentDay = now.getDay();           // 0-6, 0=Sunday, 1=Monday

  const isWeekday = currentDay >= 1 && currentDay <= 5;
  const isAfterMarketHours = currentHour >= 17; // 5:00 PM या उससे बाद
  const isBeforeMarketOpen = currentHour < 9 || (currentHour === 9 && currentMinute < 15);
  const isMarketOpen = isWeekday && !isBeforeMarketOpen && !isAfterMarketHours;

  let dataDate = new Date(now);

  if (!isMarketOpen) {
    const nextDay = new Date(now);
    while (nextDay.getDay() !== 1) {
      nextDay.setDate(nextDay.getDate() + 1);
    }
    dataDate = nextDay;
  }

  const day = String(dataDate.getDate()).padStart(2, '0');
  const month = String(dataDate.getMonth() + 1).padStart(2, '0');
  const year = dataDate.getFullYear();

  return `${day}/${month}/${year}`;
}
