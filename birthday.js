// birthday.js - next Hebrew birthdays (yom huledet ivri) as Gregorian dates. Needs hebdate.js.
(function (root) {
  const H = typeof module !== 'undefined' ? require('./hebdate') : root.hebdate;
  const ADAR = ['אדר', 'אדר א׳', 'אדר ב׳'];

  // Rules (common custom, shown on the page): born in Adar of a plain year -> Adar II in leap years;
  // born in Adar I or II of a leap year -> Adar in plain years; day 30 missing in that month -> last day of it.
  function monthIn(year, birthMonth) {
    const months = H.monthsOfYear(year);
    if (months.includes(birthMonth)) return birthMonth;
    if (ADAR.includes(birthMonth)) return months.includes('אדר ב׳') ? 'אדר ב׳' : 'אדר';
    return null;
  }

  function birthdayIn(year, birthMonth, birthDay) {
    const m = monthIn(year, birthMonth);
    if (!m) return null;
    return H.toGregorian(year, m, birthDay) || (birthDay === 30 ? H.toGregorian(year, m, 29) : null);
  }

  // The next `count` birthdays on or after `from` (a Date), given the birth date (a Date).
  function nextBirthdays(birth, from, count) {
    const b = H.toHebrew(birth);
    const out = [];
    const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
    for (let y = H.toHebrew(start).year; out.length < count && y < H.toHebrew(start).year + 5; y++) {
      const g = birthdayIn(y, b.month, b.day);
      if (g && g >= start) out.push({ date: g, age: y - b.year });
    }
    return out;
  }

  const api = { nextBirthdays, birthdayIn };
  if (typeof module !== 'undefined') module.exports = api; else root.hebbirthday = api;
})(this);
