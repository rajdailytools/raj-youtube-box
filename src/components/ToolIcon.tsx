import React from 'react';
import {
  Activity,
  AlignLeft,
  Award,
  BarChart3,
  Briefcase,
  CalendarClock,
  CalendarDays,
  CheckSquare,
  Clock,
  Compass,
  DollarSign,
  Eye,
  FileText,
  Film,
  Gauge,
  GitCompare,
  HardDrive,
  Hash,
  Headphones,
  HeartHandshake,
  Image,
  Lightbulb,
  ListOrdered,
  Maximize2,
  MousePointerClick,
  Palette,
  Percent,
  Search,
  Settings,
  ShieldCheck,
  Sliders,
  Smartphone,
  Sparkles,
  Subtitles,
  Tag,
  Target,
  Timer,
  TrendingUp,
  Type,
  UploadCloud,
  UserCheck,
  Users,
  Wrench,
  Zap,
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
    case 'Type':
      return <Type className={className} />;
    case 'AlignLeft':
      return <AlignLeft className={className} />;
    case 'Tag':
      return <Tag className={className} />;
    case 'Hash':
      return <Hash className={className} />;
    case 'ListOrdered':
      return <ListOrdered className={className} />;
    case 'Eye':
      return <Eye className={className} />;
    case 'Maximize2':
      return <Maximize2 className={className} />;
    case 'UploadCloud':
      return <UploadCloud className={className} />;
    case 'Percent':
      return <Percent className={className} />;
    case 'Smartphone':
      return <Smartphone className={className} />;
    case 'GitCompare':
      return <GitCompare className={className} />;
    case 'Lightbulb':
      return <Lightbulb className={className} />;
    case 'Activity':
      return <Activity className={className} />;
    case 'MousePointerClick':
      return <MousePointerClick className={className} />;
    case 'Gauge':
      return <Gauge className={className} />;
    case 'Users':
      return <Users className={className} />;
    case 'Sliders':
      return <Sliders className={className} />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} />;
    case 'Subtitles':
      return <Subtitles className={className} />;
    case 'Headphones':
      return <Headphones className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    case 'FileText':
      return <FileText className={className} />;
    case 'CheckSquare':
      return <CheckSquare className={className} />;
    case 'Compass':
      return <Compass className={className} />;
    case 'UserCheck':
      return <UserCheck className={className} />;
    case 'Film':
      return <Film className={className} />;
    default:
      return <Wrench className={className} />;
  }
};

export const CategoryIcon: React.FC<{
  name: CategoryInfo['iconName'];
  className?: string;
}> = ({ name, className = 'w-6 h-6' }) => {
  switch (name) {
    case 'TrendingUp':
      return <TrendingUp className={className} />;
    case 'Search':
      return <Search className={className} />;
    case 'Film':
      return <Film className={className} />;
    case 'Image':
      return <Image className={className} />;
    case 'DollarSign':
      return <DollarSign className={className} />;
    case 'BarChart3':
      return <BarChart3 className={className} />;
    case 'Smartphone':
      return <Smartphone className={className} />;
    case 'CalendarClock':
      return <CalendarClock className={className} />;
    case 'Headphones':
      return <Headphones className={className} />;
    case 'Briefcase':
      return <Briefcase className={className} />;
    case 'Compass':
      return <Compass className={className} />;
    case 'Zap':
      return <Zap className={className} />;
    case 'Settings':
      return <Settings className={className} />;
    case 'HeartHandshake':
      return <HeartHandshake className={className} />;
    case 'Palette':
      return <Palette className={className} />;
    default:
      return <Wrench className={className} />;
  }
};
