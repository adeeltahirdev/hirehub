
import Sidebar from '../Sidebar/Sidebar';
import './DashboardLayout.css';

function DashboardLayout({ title, navigation, children }) {
  return (
    <div className="dashboard-layout">
      <Sidebar
        title={title}
        navigation={navigation}
      />

      <main className="dashboard-main">
        {children}
      </main>
    </div>
  );
}

export default DashboardLayout;
