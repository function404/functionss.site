export const isChristmasSeason = (): boolean => {
  const currentDate = new Date()
  const month = currentDate.getMonth()
  const day = currentDate.getDate()

  return (month === 11 && day >= 6) || (month === 0 && day < 6)
}
