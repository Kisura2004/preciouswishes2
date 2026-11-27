import React from 'react';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = '' }: SkeletonProps) {
  return (
    <div
      className={`animate-pulse bg-stone-200/70 rounded-xl ${className}`}
      aria-hidden="true"
    />
  );
}

export function BlogCardSkeleton() {
  return (
    <div className="border border-stone-200 rounded-3xl bg-white p-6.5 flex flex-col justify-between h-[320px]">
      <div className="space-y-4 w-full">
        <div className="flex items-center gap-3">
          <Skeleton className="h-4 w-24 rounded-full" />
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-3 w-12" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-6 w-5/6 rounded-md" />
          <Skeleton className="h-4 w-full rounded-md" />
          <Skeleton className="h-4 w-4/5 rounded-md" />
        </div>
      </div>
      <div className="flex items-center justify-between w-full border-t border-stone-100 pt-4">
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-3 w-20" />
      </div>
    </div>
  );
}
