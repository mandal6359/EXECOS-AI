import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface EmailEntity {
  emailId?: string;
  subject?: string;
  from?: string;
  date?: string;
  priority?: 'high' | 'medium' | 'low';
  category?: string;
  needsReply?: boolean;
  draftReply?: string | null;
  actionItems?: { title: string; description: string; dueDate: string | null }[];
  tasksCreated?: number;
  draftCreated?: boolean;
  eventsCreated?: number;
  processedAt?: Date;
  status?: 'success' | 'error';
  error?: string;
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
            <span className="email-subject">{email.subject || 'No subject'}</span>
            {email.priority && (
              <Badge variant={priorityColors[email.priority] || 'default'}>
                {email.priority}
              </Badge>
            )}
            {email.category && (
              <Badge variant="outline">{email.category}</Badge>
            )}
          </div>
          <div className="email-meta">
            <span className="email-meta-item">From: {email.from || 'Unknown'}</span>
            <span className="email-meta-item">Date: {email.date ? new Date(email.date).toLocaleString() : 'Unknown'}</span>
            {email.needsReply && (
              <span className="email-meta-item">Needs reply</span>
            )}
          </div>
          {email.actionItems && email.actionItems.length > 0 && (
            <div className="mt-2">
              <h4 className="text-sm font-medium">Action Items:</h4>
              <ul className="list-disc list-inside text-sm">
                {email.actionItems.map((item, index) => (
                  <li key={index}>
                    {item.title} - {item.description}
                    {item.dueDate && ` (Due: ${new Date(item.dueDate).toLocaleDateString()})`}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="email-stats">
            <span className="email-meta-item">
              Tasks: {email.tasksCreated || 0}
            </span>
            <span className="email-meta-item">
              Events: {email.eventsCreated || 0}
            </span>
            {email.draftCreated && (
              <span className="email-meta-item">Draft created</span>
            )}
            {email.processedAt && (
              <span className="email-meta-item">
                Processed: {new Date(email.processedAt).toLocaleString()}
              </span>
            )}
          </div>
          {email.status === 'error' && email.error && (
            <div className="mt-2 text-red-600 text-sm">
              Error: {email.error}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
