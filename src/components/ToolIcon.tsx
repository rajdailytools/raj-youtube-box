import React from 'react';
import {
  Award,
  BarChart3,
  CalendarClock,
  CalendarDays,
  Clock,
  DollarSign,
  HardDrive,
  HeartHandshake,
  Image,
  Target,
  Timer,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import type { CategoryInfo, ToolIconName } from '../data/tools';

export const ToolIcon: React.FC<{ name: ToolIconName; className?: string }> = ({
  name,
  className = 'w-5 h-5',
}) => {
  switch (name) {
    case 'DollarSign':
      return <DollarSign className={className} />;
    case 'Clock':
      return <Clock className={className} />;
    case 'Award':
      return <Award className={className} />;
    case 'Image':
      return <Image className={className} />;
    case 'Timer':
      return <Timer className={className} />;
    case 'CalendarDays':
      return <CalendarDays className={className} />;
    case 'HeartHandshake':
      return <HeartHandshake className={className} />;
    case 'TrendingUp':
      return <TrendingUp className={className} />;
    case 'HardDrive':
      return <HardDrive className={className} />;
    case 'Target':
      return <Target className={className} />;
    default:
      return <Wrench className={className} />;
  }
};

export const CategoryIcon: React.FC<{
  name: CategoryInfo['iconName'];
  className?: string;
}> = ({ name, className = 'w-5 h-5' }) => {
  switch (name) {
    case 'BarChart3':
      return <BarChart3 className={className} />;
    case 'CalendarClock':
      return <CalendarClock className={className} />;
    case 'Image':
      return <Image className={className} />;
    case 'TrendingUp':
      return <TrendingUp className={className} />;
    case 'Wrench':
      return <Wrench className={className} />;
    default:
      return <Wrench className={className} />;
  }
};
