import { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import Header from '@/components/layout/Header';
import { HXCard, HXButton, HXAvatar, HXIconContainer } from '@/components/primitives';
import { cn } from '@/lib/utils';

// Mock data - in a real app, this would come from hooks or state management
const mockData = {
  user: {
    name: 'Bhavinash',
    room: '205',
    block: 'A'
  },
  gatePassStats: {
    approved: 5,
    pending: 2,
    thisMonth: 7
  },
  outingTypes: [
    { 
      label: 'Home Visit', 
      icon: 'Home', 
      description: 'Visit family or relatives',
      variant: 'success' // Green
    },
    { 
      label: 'Local Outing', 
      icon: 'MapPin', 
      description: 'Outing within city limits',
      variant: 'primary' // Blue
    },
    { 
      label: 'Medical', 
      icon: 'Stethoscope', 
      description: 'Medical appointment or emergency',
      variant: 'error' // Red
    }
  ],
  recentRequests: [
    {
      id: '1',
      type: 'Home Visit',
      destination: 'Going home with family',
      date: 'Jun 20-22, 2025',
      status: 'Approved',
      statusNote: 'Approved by Warden',
      statusDate: '19 Jun · 09:15 AM',
      icon: 'Users',
      iconVariant: 'success'
    },
    {
      id: '2',
      type: 'Educational Visit',
      destination: 'B.Tech Seminar, BITS Pilani',
      date: 'Jun 25, 2025 · 08:00 AM – 05:00 PM',
      status: 'Pending',
      statusNote: 'Awaiting Warden Approval',
      statusDate: '',
      icon: 'GraduationCap',
      iconVariant: 'warning'
    },
    {
      id: '3',
      type: 'Medical',
      destination: 'Dental check-up at City Hospital',
      date: 'Jul 10, 2025 · 10:00 AM',
      status: 'Approved',
      statusNote: 'Approved by Warden',
      statusDate: '09 Jul · 02:30 PM',
      icon: 'Stethoscope',
      iconVariant: 'error'
    }
  ]
};

export default function Outing({ onProfileClick }: { onProfileClick?: () => void }) {
  const [gatePassOpen, setGatePassOpen] = useState(false);
  const [outingType, setOutingType] = useState<string | null>(null);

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
          title="Outing" 
          subtitle="Gate passes & transport" 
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
              Hey, <span className="text-primary">{mockData.user.name}</span>!
            </h1>
            <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-muted-foreground">
              ������ ���� ���� �� ���� �� �� 🏠 Room {mockData.user.room} · Block {mockData.user.block}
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
            onClick={() => setGatePassOpen(true)}
          >
            Request a gate pass
          </HXButton>
        </motion.div>

        {/* SUMMARY METRICS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          style={{ 
            padding: '0 var(--spacing-4)', 
            display: 'grid', 
            gap: 'var(--spacing-4)', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))' 
          }}
        >
          {/* Approved Metric */}
          <HXCard variant="metric" className="border border-success/10 bg-success/5">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-[var(--text-metadata)] font-[var(--weight-semibold)] text-success/80">APPROVED</h3>
              <span className="text-xs font-medium bg-success/20 text-success rounded-full px-2 py-0.5">
                This month: {mockData.gatePassStats.thisMonth}
              </span>
            </div>
            <p className="text-[var(--text-display)] font-[var(--weight-bold)] text-success">
              {mockData.gatePassStats.approved}
            </p>
            <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-muted-foreground">
              Total approved
            </p>
          </HXCard>

          {/* Pending Metric */}
          <HXCard variant="metric" className="border border-warning/10 bg-warning/5">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-[var(--text-metadata)] font-[var(--weight-semibold)] text-warning/80">PENDING</h3>
              <span className="text-xs font-medium bg-warning/20 text-warning rounded-full px-2 py-0.5">
                {mockData.gatePassStats.pending} this month
              </span>
            </div>
            <p className="text-[var(--text-display)] font-[var(--weight-bold)] text-warning">
              {mockData.gatePassStats.pending}
            </p>
            <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-muted-foreground">
              Awaiting approval
            </p>
          </HXCard>
        </motion.div>

        {/* CALL TO ACTION */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          style={{ 
            padding: '0 var(--spacing-4)', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            textAlign: 'center',
            gap: 'var(--spacing-3)' 
          }}
        >
          <p className="text-[var(--text-body)] font-[var(--weight-semibold)] text-muted-foreground">
            Approvals usually land within 30 minutes
          </p>
          <HXButton
            variant="outline"
            size="sm"
            className="text-primary"
            onClick={() => setGatePassOpen(true)}
          >
            Need to step out?
          </HXButton>
        </motion.div>

        {/* OUTING TYPES */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.5 }}
          style={{ 
            padding: '0 var(--spacing-4)', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: 'var(--spacing-4)' 
          }}
        >
          <h2 className="text-[var(--text-section-title)] font-[var(--weight-extrabold)] text-foreground">
            Choose outing type
          </h2>
          <div className="grid gap-3"
            style={{ 
              gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))' 
            }}
          >
            {mockData.outingTypes.map((type) => (
              <HXCard
                key={type.label}
                variant="base"
                className="border border-primary/5 bg-card/90"
                onClick={() => {
                  setOutingType(type.label);
                  setGatePassOpen(true);
                }}
                style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  textAlign: 'center',
                  padding: 'var(--spacing-4)' 
                }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg mb-3" 
                     style={{ 
                       background: type.variant === 'primary' ? 'var(--color-primary-light)' :
                                  type.variant === 'success' ? 'var(--color-success-light)' :
                                  type.variant === 'warning' ? 'var(--color-warning-light)' :
                                  type.variant === 'error' ? 'var(--color-error-light)' :
                                  'var(--color-background)',
                       border: type.variant === 'primary' ? '1px solid var(--color-primary)' :
                              type.variant === 'success' ? '1px solid var(--color-success)' :
                              type.variant === 'warning' ? '1px solid var(--color-warning)' :
                              type.variant === 'error' ? '1px solid var(--color-error)' :
                              '1px solid var(--color-border)'
                     }}>
                  <HXIconContainer 
                    variant={type.variant as any} 
                    size="lg"
                    className="flex-shrink-0"
                  >
                    {/* In a real app, we'd use lucide icons here */}
                    <span className="text-[var(--text-body)] font-[var(--weight-bold)]">{type.icon.charAt(0)}</span>
                  </HXIconContainer>
                </div>
                <p className="text-[var(--text-body)] font-[var(--weight-semibold)] text-foreground mt-2">
                  {type.label}
                </p>
                <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-muted-foreground">
                  {type.description}
                </p>
              </HXCard>
            ))}
          </div>
        </motion.div>

        {/* RECENT REQUESTS */}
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
          <div className="flex items-center justify-between">
            <h2 className="text-[var(--text-section-title)] font-[var(--weight-extrabold)] text-foreground">
              Recent Requests
            </h2>
            <HXButton variant="outline" size="sm" className="text-primary">
              View all
            </HXButton>
          </div>
          <div className="space-y-3">
            {mockData.recentRequests.map((request) => (
              <HXCard
                key={request.id}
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
                       background: request.iconVariant === 'success' ? 'var(--color-success-light)' :
                                  request.iconVariant === 'warning' ? 'var(--color-warning-light)' :
                                  request.iconVariant === 'error' ? 'var(--color-error-light)' :
                                  'var(--color-background)',
                       border: request.iconVariant === 'success' ? '1px solid var(--color-success)' :
                              request.iconVariant === 'warning' ? '1px solid var(--color-warning)' :
                              request.iconVariant === 'error' ? '1px solid var(--color-error)' :
                              '1px solid var(--color-border)'
                     }}>
                  <HXIconContainer 
                    variant={request.iconVariant as any} 
                    size="md"
                    className="flex-shrink-0"
                  >
                    {/* In a real app, we'd use lucide icons here */}
                    <span className="text-[var(--text-display)]">
                      {request.icon === 'Users' ? '���������������������������������������������������������������������������������������������👥' : 
                       request.icon === 'GraduationCap' ? '���������������������������������������������������������������������������������������������🎓' : 
                       request.icon === 'Stethoscope' ? '��������������������������������������������������������������������������������������������⚕������️' : '���������������������������������������������������������������������������������������������📢'}
                    </span>
                  </HXIconContainer>
                  <div className="flex flex-col flex-1 min-w-0">
                    <p className="text-[var(--text-body)] font-[var(--weight-semibold)] text-foreground">
                      {request.type}
                    </p>
                    <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-muted-foreground">
                      {request.destination}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="h-2 w-2 rounded-full" 
                           style={{ 
                             background: request.status === 'Approved' ? 'var(--color-success)' :
                                        request.status === 'Pending' ? 'var(--color-warning)' :
                                        'var(--color-error)'
                           }} />
                    </p>
                    <p className="text-[var(--text-metadata)] font-[var(--weight-medium)] 
                           {request.status === 'Approved' ? 'text-success' :
                            request.status === 'Pending' ? 'text-warning' :
                            'text-muted'}">
                      {request.status}
                    </p>
                    {request.statusDate && (
                      <div className="flex items-center gap-2 mt-1">
                        <div className="h-1 w-1 rounded-full" style={{ background: '#94a3b8' }} />
                        <p className="text-[var(--text-metadata)] font-[var(--weight-medium)] text-muted-foreground">
                          {request.statusDate}
                        </p>
                      </div>
                    )}
                  </div>
                </HXCard>
            ))}
          </div>
        </motion.div>

        <div style={{ height: 'var(--spacing-8)' }} />
      </div>
    </div>
  );
}