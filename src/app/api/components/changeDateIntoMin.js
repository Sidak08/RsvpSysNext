export default function changeDateIntoMinutes(date) {
  return Date.parse(date + "T00:00:00Z") / 60000;
}
