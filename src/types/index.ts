export type TabId = 'dashboard' | 'payments' | 'hostel' | 'outing' | 'complaints';

export interface NavItem {
  id: TabId;
  label: string;
  icon: string;
  isCenter?: boolean;
}

export interface QuickAction {
  id: string;
  label: string;
  icon: string;
  color: string;
  bg: string;
}

export interface OverviewCard {
  id: string;
  label: string;
  value: string;
  sub: string;
  action: string;
  icon: string;
  color: string;
  bg: string;
}

export interface Notice {
  id: string;
  title: string;
  desc: string;
  badge: string;
  badgeColor: string;
  time: string;
  icon: string;
  iconBg: string;
}

export interface GatePassRequest {
  id: string;
  type: string;
  location: string;
  dateRange: string;
  status: 'Approved' | 'Pending' | 'Rejected' | 'Cancelled';
  statusNote: string;
  icon: string;
  iconBg: string;
  iconColor: string;
}

export interface Complaint {
  id: string;
  title: string;
  location: string;
  date: string;
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  statusNote: string;
  icon: string;
  iconBg: string;
  iconColor: string;
}

export interface Transaction {
  id: string;
  title: string;
  txnId: string;
  date: string;
  amount: string;
  status: 'Success' | 'Failed' | 'Pending';
}

export interface FeeItem {
  label: string;
  amount: string;
  icon: string;
  color: string;
}

export interface ServiceCard {
  id: string;
  title: string;
  badge: string;
  badgeColor: string;
  detail: string;
  time: string;
  icon: string;
  color: string;
  bg: string;
}
