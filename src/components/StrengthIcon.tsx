import {
  Award,
  CheckCircle2,
  Eye,
  MessageSquare,
  Scale,
  Shield,
  Siren,
  Users,
} from 'lucide-react';
import { StrengthIconKey } from '../data/translations';

interface StrengthIconProps {
  icon: StrengthIconKey;
  className?: string;
}

export function StrengthIcon({ icon, className = 'h-4 w-4' }: StrengthIconProps) {
  switch (icon) {
    case 'shield':
      return <Shield className={className} />;
    case 'siren':
      return <Siren className={className} />;
    case 'message':
      return <MessageSquare className={className} />;
    case 'award':
      return <Award className={className} />;
    case 'users':
      return <Users className={className} />;
    case 'scale':
      return <Scale className={className} />;
    case 'eye':
      return <Eye className={className} />;
    case 'check':
      return <CheckCircle2 className={className} />;
  }
}
