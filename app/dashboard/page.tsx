import ProtectedDashboard from '../../components/ProtectedDashboard';

export const metadata = {
  title: 'Dashboard',
};

export default function Page() {
  return <ProtectedDashboard />;
}