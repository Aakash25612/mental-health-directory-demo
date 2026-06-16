import { BrowserRouter, Routes, Route } from 'react-router-dom';
import DirectoryPage from './pages/DirectoryPage';
import ListingDetailPage from './pages/ListingDetailPage';
import TrainerLoginPage from './pages/trainer/TrainerLoginPage';
import TrainerSignupPage from './pages/trainer/TrainerSignupPage';
import TrainerDashboardPage from './pages/trainer/TrainerDashboardPage';
import TrainerListingsPage from './pages/trainer/TrainerListingsPage';
import ListingFormPage from './pages/trainer/ListingFormPage';
import SubscriptionPage from './pages/trainer/SubscriptionPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import ApprovalsPage from './pages/admin/ApprovalsPage';
import AccountsPage from './pages/admin/AccountsPage';
import TagsPage from './pages/admin/TagsPage';
import { TrainerLayout, AdminLayout } from './components/PortalLayout';
import './components/PortalLayout.css';

function DemoBanner() {
  return (
    <div className="demo-banner">
      Frontend demo only — no backend, Stripe, or email integration. Mock data for UI showcase.
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <DemoBanner />
      <Routes>
        <Route path="/" element={<DirectoryPage />} />
        <Route path="/listing/:id" element={<ListingDetailPage />} />

        <Route path="/trainer/login" element={<TrainerLoginPage />} />
        <Route path="/trainer/signup" element={<TrainerSignupPage />} />
        <Route path="/trainer" element={<TrainerLayout />}>
          <Route path="dashboard" element={<TrainerDashboardPage />} />
          <Route path="listings" element={<TrainerListingsPage />} />
          <Route path="listings/new" element={<ListingFormPage />} />
          <Route path="listings/:id/edit" element={<ListingFormPage />} />
          <Route path="subscription" element={<SubscriptionPage />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="approvals" element={<ApprovalsPage />} />
          <Route path="accounts" element={<AccountsPage />} />
          <Route path="tags" element={<TagsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
