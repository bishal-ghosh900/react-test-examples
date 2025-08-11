export const convertDateToString = (date) => {
  const newDate = new Date(date);
  return `${newDate.getDate()}/${newDate.getMonth()}/${newDate.getFullYear()} 
  ${convertToTwoDigit(newDate.getHours())}:${convertToTwoDigit(
    newDate.getMinutes()
  )}:${convertToTwoDigit(newDate.getSeconds())}`;
};

export const convertToTwoDigit = (number) => {
  const length = (Math.log(number) * Math.LOG10E + 1) | 0;
  if (length < 2) {
    return `0${number}`;
  }
  return number;
};
