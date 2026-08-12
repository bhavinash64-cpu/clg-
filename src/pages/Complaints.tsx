import { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import Header from '@/components/layout/Header';
import { HXCard, HXButton, HXAvatar, HXIconButton, HXIconContainer } from '@/components/primitives';
import { cn } from '@/lib/utils';

// Mock data - in a real app, this would come from hooks or state management
const mockData = {
  complaints: [
    { 
      id: '1', 
      icon: 'Droplets', 
      iconVariant: 'info',
      title: 'Water Leakage in Bathroom', 
      location: 'Block A · Room 205', 
      date: 'Jun 27, 2025 · 09:15 AM', 
      status: 'In Progress', 
      statusNote: 'Assigned to Maintenance', 
    },
    { 
      id: '2', 
      icon: 'Lightbulb', 
      iconVariant: 'warning',
      title: 'Tube Light Not Working', 
      location: 'Block A · Room 205', 
      date: 'Jun 26, 2025 · 08:40 PM', 
      status: 'Resolved', 
      statusNote: 'Resolved · Jun 26, 2:30 PM', 
    },
    { 
      id: '3', 
      icon: 'Wind', 
      iconVariant: 'info',
      title: 'Fan Making Noise', 
      location: 'Block A · Common Area', 
      date: 'Jun 25, 2025 · 11:20 AM', 
      status: 'Open', 
      statusNote: 'Waiting for assignment', 
    },
    { 
      id: '4', 
      icon: 'Trash2', 
      iconVariant: 'error',
      title: 'Dustbin Not Cleaned', 
      location: 'Block A · Room 205', 
      date: 'Jun 24, 2025 · 07:30 AM', 
      status: 'In Progress', 
      statusNote: 'Assigned to Housekeeping', 
    },
    { 
      id: '5', 
      icon: 'Wifi', 
      iconVariant: 'success',
      title: 'Wi-Fi Not Working', 
      location: 'Block A · 2nd Floor', 
      date: 'Jun 22, 2025 · 10:10 PM', 
      status: 'Resolved', 
      statusNote: 'Resolved · Jun 23, 9:00 AM', 
    }
  ],
  howItWorks: [
    { step: '1', title: 'Raise Complaint', desc: "Tell us what's wrong", variant: 'primary' },
    { step: '2', title: 'We Assign', desc: 'To the right team', variant: 'info' },
    { step: '3', title: 'In Progress', desc: 'Team resolves it', variant: 'success' },
    { step: '4', title: 'Notified', desc: 'Issue closed � ✓', variant: 'success' }
  ],
  quickActions: [
    { 
      label: 'Raise Complaint', 
      sub: 'Report a new issue', 
      icon: 'Plus', 
      featured: true 
    },
    { 
      label: 'My Complaints', 
      sub: 'View all complaints', 
      icon: 'ClipboardList', 
      featured: false 
    },
    { 
      label: 'Notifications', 
      sub: 'Stay updated', 
      icon: 'Bell', 
      featured: false 
    },
    { 
      label: 'Emergency', 
      sub: 'Contact warden now', 
      icon: 'Flame', 
      featured: false 
    }
  ] 
};

export default function Complaints({ onProfileClick }: { onProfileClick?: () => void }) {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Open' | 'In Progress' | 'Resolved'>('All');
  const [complaintOpen, setComplaintOpen] = useState(false);

  const filtered = activeFilter === 'All' 
    ? mockData.complaints 
    : mockData.complaints.filter(c => c.status === activeFilter);

  // Dynamic greeting based on time
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning ����� ��� ��� � ��� � � ☀��������������️';
    if (hour < 17) return 'Good Afternoon ����� ��� ��� � ��� � � ☀��������������️';
    if (hour < 20) return 'Good Evening ������ ���� ���� �� ���� �� �� 🌤��������������️';
    return 'Good Night ������ ���� ���� �� ���� �� �� 🌙';
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--color-background)' }}>
      <div style={{ position: 'sticky', top: 0, zIndex: 40, flexShrink: 0 }}>
        <Header 
          title="Complaints" 
          subtitle="Report issues & track status" 
          onProfileClick={onProfileClick} 
        />
      </div>

      <div className="no-scrollbar scroll-view" style={{ flex: 1, overflowY: 'auto', overscrollBehavior: 'contain' }}>
        {/* HERO SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ 
            padding: 'var(--spacing-5) var(--spacing-4) var(--spacing-6)', 
            background: 'linear-gradient(160deg, var(--color-primary)/10 0%, var(--color-background) 60%)' 
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: 'var(--spacing-2)' 
            }}
          >
            <p className="text-[var(--text-metadata)] font-[var(--weight-semibold)] text-muted-foreground">
              {getGreeting()}
            </p>
            <h1 className="text-[var(--text-page-title)] font-[var(--weight-black)] tracking-[var(--tracking-tighter)] text-foreground">
              Hey, <span className="text-primary">Bhavinash</span>!
            </h1>
            <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-muted-foreground">
              ������ ���� ���� �� ���� �� �� 🏠 Room 205 · Block A
            </p>
          </motion.div>
        </motion.div>

        {/* PRIMARY ACTION */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            padding: 'var(--spacing-4)' 
          }}
        >
          <HXButton
            variant="primary"
            size="md"
            className="w-full max-w-md"
            onClick={() => setComplaintOpen(true)}
          >
            Raise New Complaint
          </HXButton>
        </motion.div>

        {/* STAT CHIPS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          style={{ 
            padding: '0 var(--spacing-4)', 
            display: 'flex', 
            gap: 'var(--spacing-3)' 
          }}
        >
          <HXCard
            variant="base"
            className="flex-1 border border-primary/10 bg-primary/5"
          >
            <div className="flex flex-col items-center">
              <p className="text-[var(--text-display)] font-[var(--weight-bold)] text-primary">
                {mockData.complaints.length}
              </p>
              <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-primary/80">
                Total
              </p>
            </div>
          </HXCard>
          <HXCard
            variant="base"
            className="flex-1 border border-warning/10 bg-warning/5"
          >
            <div className="flex flex-col items-center">
              <p className="text-[var(--text-display)] font-[var(--weight-bold)] text-warning">
                {mockData.complaints.filter(c => c.status === 'Open').length}
              </p>
              <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-warning/80">
                Open
              </p>
            </div>
          </HXCard>
          <HXCard
            variant="base"
            className="flex-1 border border-success/10 bg-success/5"
          >
            <div className="flex flex-col items-center">
              <p className="text-[var(--text-display)] font-[var(--weight-bold)] text-success">
                {mockData.complaints.filter(c => c.status === 'In Progress').length}
              </p>
              <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-success/80">
                In Progress
              </p>
            </div>
          </HXCard>
          <HXCard
            variant="base"
            className="flex-1 border border-muted/10 bg-muted/5"
          >
            <div className="flex flex-col items-center">
              <p className="text-[var(--text-display)] font-[var(--weight-bold)] text-muted-foreground">
                {mockData.complaints.filter(c => c.status === 'Resolved').length}
              </p>
              <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-muted-foreground/80">
                Resolved
              </p>
            </div>
          </HXCard>
        </motion.div>

        {/* QUICK ACTIONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          style={{ 
            padding: '0 var(--spacing-4)', 
            display: 'grid', 
            gap: 'var(--spacing-3)', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))' 
          }}
        >
          {mockData.quickActions.map((action) => (
            <HXCard
              key={action.label}
              variant={action.featured ? 'action' : 'base'}
              className="border border-primary/5 bg-card/90"
              onClick={() => {
                if (action.label === 'Raise Complaint') setComplaintOpen(true);
              }}
              style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                justifyContent: 'center',
                textAlign: 'center',
                padding: 'var(--spacing-3)' 
              }}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg mb-2" 
                   style={{ 
                     background: action.featured ? 'var(--color-primary-light)' : 'var(--color-background)',
                     border: action.featured ? '1px solid var(--color-primary)' : '1px solid var(--color-border)'
                   }}>
                <HXIconContainer 
                  variant={action.featured ? 'primary' : 'muted'} 
                  size="md"
                  className="flex-shrink-0"
                >
                  {/* In a real app, we'd use lucide icons here */}
                  <span className="text-[var(--text-body)] font-[var(--weight-bold)]">{action.icon.charAt(0)}</span>
                </HXIconContainer>
              </div>
              <span className="text-[var(--text-body)] font-[var(--weight-medium)] text-foreground">
                {action.label}
              </span>
              {action.sub && (
                <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-muted-foreground mt-1">
                  {action.sub}
                </p>
              )}
            </HXCard>
          ))}
        </motion.div>

        {/* FILTERS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.5 }}
          style={{ 
            padding: '0 var(--spacing-4)', 
            display: 'flex', 
            gap: 'var(--spacing-2)' 
          }}
        >
          {[ 
            { label: 'All', count: mockData.complaints.length }, 
            { label: 'Open', count: mockData.complaints.filter(c => c.status === 'Open').length }, 
            { label: 'In Progress', count: mockData.complaints.filter(c => c.status === 'In Progress').length }, 
            { label: 'Resolved', count: mockData.complaints.filter(c => c.status === 'Resolved').length } 
          ].map((filter) => {
            const isActive = activeFilter === filter.label;
            return (
              <HXButton
                key={filter.label}
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => setActiveFilter(filter.label)}
                style={css`
                  border-width: ${isActive ? '2px' : '1px'};
                  border-color: ${isActive ? 'var(--color-primary)' : 'var(--color-border)'};
                  background: ${isActive ? 'var(--color-primary)/5' : 'transparent'};
                  color: ${isActive ? 'var(--color-primary)' : 'var(--color-muted-foreground)'};
                `}
              >
                {filter.label}
                <span className="ml-2 text-[var(--text-secondary)] font-[var(--weight-medium)]">
                  ({filter.count})
                </span>
              </HXButton>
            );
          })}
        </motion.div>

        {/* COMPLAINT CARDS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          style={{ 
            padding: '0 var(--spacing-4)', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: 'var(--spacing-4)' 
          }}
        >
          {filtered.map((complaint) => (
            <HXCard
              key={complaint.id}
              variant="base"
              className="border border-primary/5 bg-card/90"
              style={{ 
                display: 'flex', 
                alignItems: 'flex-start', 
                gap: 'var(--spacing-3)', 
                padding: 'var(--spacing-3)' 
              }}
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg" 
                   style={{ 
                     background: complaint.iconVariant === 'info' ? 'var(--color-info-light)' :
                                complaint.iconVariant === 'warning' ? 'var(--color-warning-light)' :
                                complaint.iconVariant === 'error' ? 'var(--color-error-light)' :
                                complaint.iconVariant === 'success' ? 'var(--color-success-light)' :
                                'var(--color-background)',
                     border: complaint.iconVariant === 'info' ? '1px solid var(--color-info)' :
                            complaint.iconVariant === 'warning' ? '1px solid var(--color-warning)' :
                            complaint.iconVariant === 'error' ? '1px solid var(--color-error)' :
                            complaint.iconVariant === 'success' ? '1px solid var(--color-success)' :
                            '1px solid var(--color-border)'
                   }}>
                <HXIconContainer 
                  variant={complaint.iconVariant as any} 
                  size="md"
                  className="flex-shrink-0"
                >
                  {/* In a real app, we'd use lucide icons here */}
                  <span className="text-[var(--text-display)]">
                    {complaint.icon === 'Droplets' ? '���������������������������������������������💧' : 
                     complaint.icon === 'Lightbulb' ? '���������������������������������������������💡' : 
                     complaint.icon === 'Wind' ? '���������������������������������������������🌬������' : 
                     complaint.icon === 'Trash2' ? '���������������������������������������������🗑��️' : 
                     complaint.icon === 'Wifi' ? '���������������������������������������������📶' : '���������������������������������������������📢'}
                  </span>
                </HXIconContainer>
              </div>
              <div className="flex flex-col flex-1 min-w-0">
                <p className="text-[var(--text-body)] font-[var(--weight-semibold)] text-foreground">
                  {complaint.title}
                </p>
                <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-muted-foreground">
                  {complaint.location}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="h-2 w-2 rounded-full" 
                       style={{ 
                         background: complaint.status === 'Open' ? 'var(--color-warning)' :
                                    complaint.status === 'In Progress' ? 'var(--color-primary)' :
                                    complaint.status === 'Resolved' ? 'var(--color-success)' :
                                    'var(--color-muted)'
                       }} />
                </div>
                <p className="text-[var(--text-metadata)] font-[var(--weight-medium)] 
                       {complaint.status === 'Open' ? 'text-warning' :
                        complaint.status === 'In Progress' ? 'text-primary' :
                        complaint.status === 'Resolved' ? 'text-success' :
                        'text-muted'}">
                  {complaint.status}
                </p>
                {complaint.statusNote && (
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-muted-foreground">
                      {complaint.statusNote}
                    </p>
                  </div>
                )}
              </div>
            </HXCard>
          ))}
        </motion.div>

        {/* HOW IT WORKS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.5 }}
          style={{ 
            padding: '0 var(--spacing-4)', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: 'var(--spacing-4)' 
          }}
        >
          <h2 className="text-[var(--text-section-title)] font-[var(--weight-extrabold)] text-foreground">
            How it Works
          </h2>
          <div className="flex gap-4">
            {mockData.howItWorks.map((step, index) => (
              <HXCard
                key={step.step}
                variant="base"
                className="flex-1 flex flex-col items-center justify-center gap-2"
                style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  textAlign: 'center',
                  padding: 'var(--spacing-3)' 
                }}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg mb-2" 
                     style={{ 
                       background: step.variant === 'primary' ? 'var(--color-primary-light)' :
                                step.variant === 'info' ? 'var(--color-info-light)' :
                                step.variant === 'success' ? 'var(--color-success-light)' :
                                'var(--color-background)',
                       border: step.variant === 'primary' ? '1px solid var(--color-primary)' :
                              step.variant === 'info' ? '1px solid var(--color-info)' :
                              step.variant === 'success' ? '1px solid var(--color-success)' :
                              '1px solid var(--color-border)'
                     }}>
                  <HXIconContainer 
                    variant={step.variant as any} 
                    size="md"
                    className="flex-shrink-0"
                  >
                    {/* In a real app, we'd use lucide icons here */}
                    <span className="text-[var(--text-display)]">
                      {step.step === '1' ? '����������������������1' : 
                       step.step === '2' ? '����������������������2' : 
                       step.step === '3' ? '����������������������3' : 
                       step.step === '4' ? '����������������������4' : '������������������������✅'}
                    </span>
                  </HXIconContainer>
                </div>
                <p className="text-[var(--text-body)] font-[var(--weight-semibold)] text-foreground">
                  {step.title}
                </p>
                <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-muted-foreground">
                  {step.desc}
                </p>
              </HXCard>
            ))}
          </div>
        </motion.div>

        {/* EMERGENCY */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.5 }}
          style={{ 
            padding: '0 var(--spacing-4)', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: 'var(--spacing-4)' 
          }}
        >
          <HXCard
            variant="base"
            className="border border-error/20 bg-error/5"
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 'var(--spacing-4)', 
              padding: 'var(--spacing-4)' 
            }}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg" 
                 style={{ background: 'var(--color-error-light)' }}>
              <span className="text-[var(--text-display)]">!</span>
            </div>
            <div className="flex flex-col">
              <p className="text-[var(--text-body)] font-[var(--weight-semibold)] text-error">
                Emergency Contact
              </p>
              <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-error/80">
                Warden: +91-98765 43210
              </p>
              <HXButton
                variant="outline"
                size="sm"
                className="mt-2"
              >
                Call Now
              </HXButton>
            </div>
          </HXCard>
        </motion.div>

        <div style={{ height: 'var(--spacing-8)' }} />
      </div>
    </div>
  );
}