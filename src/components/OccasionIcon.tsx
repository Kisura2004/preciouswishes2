import React from 'react';

interface OccasionIconProps {
  id: string;
  className?: string;
  size?: number;
  strokeWidth?: number;
}

export interface OccasionBadgeStyle {
  bg: string;
  border: string;
}

/**
 * Returns refined warm-linen stationery container styles for minimalist category line icons.
 */
export function getOccasionBadgeStyle(_id: string): OccasionBadgeStyle {
  return {
    bg: 'bg-[#FAF7F2]',
    border: 'border-stone-200/90',
  };
}

/**
 * Minimalist single-weight fine-line category icons on a unified 24x24 architectural grid.
 */
export function OccasionIcon({
  id,
  className = '',
  size = 18,
  strokeWidth = 1.5,
}: OccasionIconProps) {
  const norm = (id || 'custom').toLowerCase();

  const renderGlyph = () => {
    switch (norm) {
      case 'new-year':
      case 'newyear':
      case 'holidays':
      case 'holiday':
        return (
          <>
            <path d="M12 3.2V20.8M3.2 12H20.8" />
            <path d="M7.2 7.2L16.8 16.8M16.8 7.2L7.2 16.8" />
            <circle cx="12" cy="12" r="2.1" />
          </>
        );

      case 'christmas':
      case 'holidays-christmas':
        return (
          <>
            <path d="M12 2.1V4.3M10.9 3.2H13.1" />
            <path d="M12 7L8.2 12.2H10.3L6.2 17.6H17.8L13.7 12.2H15.8L12 7Z" />
            <path d="M12 17.6V21M9.8 21H14.2" />
          </>
        );

      case 'birthday':
        return (
          <>
            <path d="M12 3C12 3 13.7 4.9 13.7 6.1C13.7 7 12.9 7.7 12 7.7C11.1 7.7 10.3 7 10.3 6.1C10.3 4.9 12 3 12 3Z" />
            <path d="M12 9.2V12" />
            <rect x="5" y="12" width="14" height="7.5" rx="1.8" />
            <path d="M5.2 15.3Q8.6 17 12 15.3T18.8 15.3" />
            <path d="M3.5 19.5H20.5" />
          </>
        );

      case 'thank-you':
      case 'thankyou':
        return (
          <>
            <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
            <path d="M4 6.5L10.3 11.7M20 6.5L13.7 11.7" />
            <circle cx="12" cy="12.8" r="2" />
          </>
        );

      case 'congratulations':
      case 'baby':
      case 'new-baby':
        return (
          <>
            <circle cx="12" cy="9.2" r="5.5" />
            <path d="M12 6.6L12.65 8.55L14.6 9.2L12.65 9.85L12 11.8L11.35 9.85L9.4 9.2L11.35 8.55Z" />
            <path d="M9.1 13.9L7.6 20.8L12 18.6L16.4 20.8L14.9 13.9" />
          </>
        );

      case 'wedding':
        return (
          <>
            <circle cx="9.2" cy="14.6" r="4.6" />
            <circle cx="14.8" cy="14.6" r="4.6" />
            <path d="M10.4 3.4H13.6L15.4 5.4L12 8.8L8.6 5.4Z" />
          </>
        );

      case 'anniversary':
      case 'girlfriend':
      case 'girlfriend-day':
      case 'girlfriends-day':
        return (
          <>
            <path d="M12 20C12 20 4.2 14.8 4.2 9.4C4.2 6.6 6.4 4.5 9 4.5C10.6 4.5 11.7 5.3 12 6.5C12.3 5.3 13.4 4.5 15 4.5C17.6 4.5 19.8 6.6 19.8 9.4C19.8 14.8 12 20 12 20Z" />
            <path d="M7.6 9.2C7.6 8.1 8.4 7.3 9.4 7.3" />
          </>
        );

      case 'graduation':
        return (
          <>
            <path d="M2.5 9.8L12 5.2L21.5 9.8L12 14.4Z" />
            <path d="M6.8 11.9V16.6C6.8 18.2 9.1 19.5 12 19.5C14.9 19.5 17.2 18.2 17.2 16.6V11.9" />
            <path d="M19.8 10.6V16.5" />
          </>
        );

      case 'get-well':
      case 'getwell':
        return (
          <>
            <path d="M5 10.5H15.5V15.2C15.5 18.1 13.1 20.2 10.25 20.2C7.4 20.2 5 18.1 5 15.2V10.5Z" />
            <path d="M15.5 11.8H17.4C18.8 11.8 19.7 12.7 19.7 14C19.7 15.3 18.8 16.2 17.4 16.2H15.5" />
            <path d="M8.4 4.8C8.4 6.2 9.5 6.4 9.5 7.8M12.2 4.8C12.2 6.2 13.3 6.4 13.3 7.8" />
            <path d="M4.2 20.2H16.5" />
          </>
        );

      case 'sympathy':
      case 'apology':
        return (
          <>
            <path d="M12 3.2C12 3.2 13.6 5.1 13.6 6.3C13.6 7.2 12.9 7.8 12 7.8C11.1 7.8 10.4 7.2 10.4 6.3C10.4 5.1 12 3.2 12 3.2Z" />
            <rect x="9.2" y="9.8" width="5.6" height="10.2" rx="1" />
            <path d="M6.2 20H17.8" />
          </>
        );

      case 'good-luck':
      case 'goodluck':
      case 'cheerup':
        return (
          <>
            <path d="M12 7.2C12.4 4.8 15.8 4.4 17.1 6.1C18.4 7.8 17.5 10.2 14.8 10.2C17.5 10.2 18.4 12.6 17.1 14.3C15.8 16 12.4 15.6 12 13.2C11.6 15.6 8.2 16 6.9 14.3C5.6 12.6 6.5 10.2 9.2 10.2C6.5 10.2 5.6 7.8 6.9 6.1C8.2 4.4 11.6 4.8 12 7.2Z" />
            <path d="M12 13.2C12 16.8 13.2 19.2 15.5 21" />
          </>
        );

      case 'family-days':
      case 'mothersday':
      case 'mothers-day':
      case 'mother-day':
      case 'fathersday':
      case 'fathers-day':
      case 'father-day':
        return (
          <>
            <path d="M7.8 9C7.8 11.6 9.6 13.2 12 13.2C14.4 13.2 16.2 11.6 16.2 9V4.8L14 6.8L12 4.2L10 6.8L7.8 4.8V9Z" />
            <path d="M12 13.2V20.5" />
            <path d="M12 19.5C9.4 19.5 7.4 18 7.4 15.7C9.7 15.7 11.4 17.2 12 19.5Z" />
            <path d="M12 19.5C14.6 19.5 16.6 18 16.6 15.7C14.3 15.7 12.6 17.2 12 19.5Z" />
          </>
        );

      case 'wishes':
      case 'wishes-library':
        return (
          <>
            <path d="M12 7C9.7 5.6 6.5 5.2 3.5 6.2V18.8C6.5 17.8 9.7 18.2 12 19.6C14.3 18.2 17.5 17.8 20.5 18.8V6.2C17.5 5.2 14.3 5.6 12 7Z" />
            <path d="M12 7V19.6" />
          </>
        );

      case 'custom':
      default:
        return (
          <>
            <path d="M16.8 3.8L20.2 7.2L8.4 19H5V15.6L16.8 3.8Z" />
            <path d="M14.2 6.4L17.6 9.8" />
            <path d="M13 19H20" />
          </>
        );
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {renderGlyph()}
    </svg>
  );
}
