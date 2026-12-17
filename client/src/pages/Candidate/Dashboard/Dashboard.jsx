
import DashboardLayout from '../../../components/dashboard/DashboardLayout/DashboardLayout';
import candidateNavigation from '../../../data/candidateNavigation';

function Dashboard() {
  return (
    <DashboardLayout
      title="Candidate"
      navigation={candidateNavigation}
    >
      <div>
        <span>CANDIDATE WORKSPACE</span>
        <h1>Welcome back, Alex.</h1>
        <p>Here's what's happening with your job search.</p>
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;
