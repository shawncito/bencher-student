import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Calculates the age in years from a given date string.
 * @param dateString - Date in the format "YYYY-MM-DD"
 * @returns A string representing the age in years
 */
export function calculateAge(dateString: string): string {
  // Parse the date string
  const [year, month, day] = dateString.split('-').map(Number);
  const birthDate = new Date(year, month - 1, day); // month is 0-indexed in Date constructor

  // Get current date
  const currentDate = new Date();

  // Calculate the difference in years
  let age = currentDate.getFullYear() - birthDate.getFullYear();

  // Adjust age if birthday hasn't occurred this year yet
  const monthDiff = currentDate.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && currentDate.getDate() < birthDate.getDate())) {
    age--;
  }

  // Return the formatted string
  return `${age} años`;
}