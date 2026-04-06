import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function slugify(text: string) {
  return text
    .toString()
    .normalize('NFD')                   // Tách dấu
    .replace(/[\u0300-\u036f]/g, '')     // Loại bỏ dấu
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')                // Thay khoảng trắng bằng -
    .replace(/[^\w-]+/g, '')             // Loại bỏ ký tự đặc biệt
    .replace(/--+/g, '-');               // Thay thế -- bằng -
}
