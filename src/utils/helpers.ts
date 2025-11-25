// Helper utility functions for the Mini Classroom Quiz System

/**
 * Generate a unique ID with a prefix
 * @param prefix - Prefix for the ID (e.g., 'usr', 'qz', 'sub')
 * @returns A unique ID string
 */
export function generateId(prefix: string = "id"): string {
  const timestamp = Date.now().toString(36);
  const randomStr = Math.random().toString(36).substring(2, 9);
  return `${prefix}_${timestamp}${randomStr}`;
}

/**
 * Format a date string to a human-readable format
 * @param dateString - ISO date string
 * @param includeTime - Whether to include time
 * @returns Formatted date string
 */
export function formatDate(
  dateString: string,
  includeTime: boolean = false
): string {
  const date = new Date(dateString);

  if (isNaN(date.getTime())) {
    return "Invalid date";
  }

  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
    day: "numeric",
  };

  if (includeTime) {
    options.hour = "2-digit";
    options.minute = "2-digit";
  }

  return date.toLocaleDateString("en-US", options);
}

/**
 * Calculate time remaining until a date
 * @param endDate - ISO date string
 * @returns Human-readable time remaining string
 */
export function getTimeRemaining(endDate: string): string {
  const now = new Date();
  const end = new Date(endDate);
  const diffMs = end.getTime() - now.getTime();

  if (diffMs < 0) {
    return "Expired";
  }

  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const diffHours = Math.floor(
    (diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

  if (diffDays > 0) {
    return `${diffDays}d ${diffHours}h`;
  } else if (diffHours > 0) {
    return `${diffHours}h ${diffMinutes}m`;
  } else {
    return `${diffMinutes}m`;
  }
}

/**
 * Format seconds to MM:SS or HH:MM:SS
 * @param seconds - Number of seconds
 * @returns Formatted time string
 */
export function formatTimeRemaining(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  }

  return `${minutes}:${secs.toString().padStart(2, "0")}`;
}

/**
 * Check if a quiz is currently active (within start and end dates)
 * @param startAt - Start date ISO string (optional)
 * @param endAt - End date ISO string (optional)
 * @returns Boolean indicating if quiz is active
 */
export function isQuizActive(startAt?: string, endAt?: string): boolean {
  const now = new Date();

  if (startAt) {
    const start = new Date(startAt);
    if (now < start) {
      return false;
    }
  }

  if (endAt) {
    const end = new Date(endAt);
    if (now > end) {
      return false;
    }
  }

  return true;
}

/**
 * Calculate quiz status for display
 * @param startAt - Start date ISO string (optional)
 * @param endAt - End date ISO string (optional)
 * @returns Status string
 */
export function getQuizStatus(startAt?: string, endAt?: string): string {
  const now = new Date();

  if (startAt) {
    const start = new Date(startAt);
    if (now < start) {
      return "upcoming";
    }
  }

  if (endAt) {
    const end = new Date(endAt);
    if (now > end) {
      return "expired";
    }
  }

  return "active";
}

/**
 * Calculate percentage score
 * @param score - Points earned
 * @param maxScore - Maximum possible points
 * @returns Percentage as number (0-100)
 */
export function calculatePercentage(score: number, maxScore: number): number {
  if (maxScore === 0) return 0;
  return Math.round((score / maxScore) * 100);
}

/**
 * Get color class based on percentage score
 * @param percentage - Score percentage (0-100)
 * @returns Tailwind color class
 */
export function getScoreColor(percentage: number): string {
  if (percentage >= 90) return "text-green-600";
  if (percentage >= 80) return "text-green-500";
  if (percentage >= 70) return "text-yellow-600";
  if (percentage >= 60) return "text-orange-500";
  return "text-red-500";
}

/**
 * Validate email format
 * @param email - Email string
 * @returns Boolean indicating validity
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Truncate text to specified length
 * @param text - Text to truncate
 * @param maxLength - Maximum length
 * @returns Truncated text with ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + "...";
}

/**
 * Shuffle array (Fisher-Yates algorithm)
 * Useful for randomizing question/option order
 * @param array - Array to shuffle
 * @returns New shuffled array
 */
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Deep clone an object
 * @param obj - Object to clone
 * @returns Cloned object
 */
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Check if dates overlap
 * @param start1 - First range start
 * @param end1 - First range end
 * @param start2 - Second range start
 * @param end2 - Second range end
 * @returns Boolean indicating overlap
 */
export function datesOverlap(
  start1: string,
  end1: string,
  start2: string,
  end2: string
): boolean {
  const s1 = new Date(start1);
  const e1 = new Date(end1);
  const s2 = new Date(start2);
  const e2 = new Date(end2);

  return s1 <= e2 && s2 <= e1;
}

/**
 * Debounce function for input handlers
 * @param func - Function to debounce
 * @param wait - Wait time in milliseconds
 * @returns Debounced function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };

    if (timeout) {
      clearTimeout(timeout);
    }

    timeout = setTimeout(later, wait);
  };
}

/**
 * Calculate total points for a quiz
 * @param questions - Array of questions
 * @returns Total points
 */
export function calculateTotalPoints(questions: { points: number }[]): number {
  return questions.reduce((total, q) => total + q.points, 0);
}

/**
 * Sort submissions by various criteria
 * @param submissions - Array of submissions
 * @param sortBy - Sort field
 * @param order - Sort order
 * @returns Sorted submissions
 */
export function sortSubmissions<
  T extends { studentName?: string; submittedAt: string; finalScore?: number }
>(
  submissions: T[],
  sortBy: "studentName" | "submittedAt" | "score",
  order: "asc" | "desc" = "desc"
): T[] {
  const sorted = [...submissions].sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case "studentName":
        comparison = (a.studentName || "").localeCompare(b.studentName || "");
        break;
      case "submittedAt":
        comparison =
          new Date(a.submittedAt).getTime() - new Date(b.submittedAt).getTime();
        break;
      case "score":
        comparison = (a.finalScore || 0) - (b.finalScore || 0);
        break;
    }

    return order === "asc" ? comparison : -comparison;
  });

  return sorted;
}
