import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getTimeAgo(dateString: string, t?: (key: string) => string): string {
  const now = new Date();
  const postDate = new Date(dateString);
  const diffInMinutes = Math.floor((now.getTime() - postDate.getTime()) / (1000 * 60));

  if (!t) {
    // Fallback (FR) if no translator provided
    if (diffInMinutes < 1) return "À l'instant";
    if (diffInMinutes < 60)
      return `Il y a ${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''}`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24)
      return `Il y a ${diffInHours} heure${diffInHours > 1 ? 's' : ''}`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `Il y a ${diffInDays} jour${diffInDays > 1 ? 's' : ''}`;
  }

  if (diffInMinutes < 1) return t("time.justNow");
  
  if (diffInMinutes < 60) {
    const key = diffInMinutes > 1 ? "time.minutesAgo_plural" : "time.minutesAgo";
    return t(key).replace("{count}", String(diffInMinutes));
  }
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    const key = diffInHours > 1 ? "time.hoursAgo_plural" : "time.hoursAgo";
    return t(key).replace("{count}", String(diffInHours));
  }
  
  const diffInDays = Math.floor(diffInHours / 24);
  const key = diffInDays > 1 ? "time.daysAgo_plural" : "time.daysAgo";
  return t(key).replace("{count}", String(diffInDays));
}
