import React from 'react';
import WishLogo from './WishLogo';

interface CatHeartLogoProps {
  size?: number;
  className?: string;
  heartColor?: string;
  lineColor?: string;
  priority?: boolean;
}

export const CatHeartLogo: React.FC<CatHeartLogoProps> = ({
  size = 40,
  className = '',
  priority = false,
}) => {
  return <WishLogo size={size} className={className} priority={priority} />;
};

export default CatHeartLogo;

