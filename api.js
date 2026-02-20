export async function fetchNextHoliday(countryCode) {
  const res = await fetch(`https://date.nager.at/api/v3/NextPublicHolidays/${countryCode}`);
  if (!res.ok) throw new Error("Chyba při načítání dat");
  const holidays = await res.json();
  if (!holidays || holidays.length === 0) throw new Error("Žádný svátek nenalezen");
  return holidays[0];
}