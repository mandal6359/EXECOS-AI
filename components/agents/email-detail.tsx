import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface EmailEntity {
  emailId?: string;
  priority?: 'high' | 'medium' | 'low';
  tasksCreated?: number;
  draftCreated?: boolean;
  processedAt?: Date;
}

interface EmailDetailProps {
  email: EmailEntity;
}

const priorityColors = {
  high: 'destructive',
  medium: 'secondary',
  low: 'default',
} as const;

export function EmailDetail({ email }: EmailDetailProps) {
  return (
    <Card className="email-card p-4">
      <div className="email-card-content">
        <div className="email-card-body">
          <div className="email-subject-row">
            <span className="email-subject">Email ID: {email.emailId || 'N/A'}</span>
            {email.priority && (
              <Badge variant={priorityColors[email.priority] || 'default'}>
                {email.priority}
              </Badge>
            )}
          </div>
          <div className="email-meta">
            <span className="email-meta-item">
              Tasks: {email.tasksCreated || 0}
            </span>
            {email.draftCreated && (
              <span className="email-meta-item">Draft created</span>
            )}
            {email.processedAt && (
              <span className="email-meta-item">
                {new Date(email.processedAt).toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
