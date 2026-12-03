import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from '@/store/AuthContext';
import { AppLayout } from '@/layouts/AppLayout';
import { GuestRoute, ProtectedRoute, RequirePermission } from '@/routes/guards';
import { LoginPage } from '@/pages/LoginPage';
import { ResetPasswordPage } from '@/pages/ResetPasswordPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { UsersPage } from '@/pages/UsersPage';
import { DoctorsPage } from '@/pages/DoctorsPage';
import { DoctorDetailPage } from '@/pages/DoctorDetailPage';
import { StoresPage } from '@/pages/StoresPage';
import { MedicinesPage } from '@/pages/MedicinesPage';
import { MedicineDetailPage } from '@/pages/MedicineDetailPage';
import { VisitsPage } from '@/pages/VisitsPage';
import { useAuth } from '@/store/AuthContext';
import { StockPage } from '@/pages/StockPage';
import { DistributionsPage } from '@/pages/DistributionsPage';
import { MedicineIssuesPage } from '@/pages/MedicineIssuesPage';
import { ReportsPage } from '@/pages/ReportsPage';
import { SalesPage } from '@/pages/SalesPage';
import { AttendanceLeavePage } from '@/pages/AttendanceLeavePage';
import { SettingsPage } from '@/pages/SettingsPage';
import { AuditLogsPage } from '@/pages/AuditLogsPage';
import { MyDayPage } from '@/pages/MyDayPage';
import { TourPlanPage } from '@/pages/TourPlanPage';
import { MyStockPage } from '@/pages/MyStockPage';
import { LedgerPage } from '@/pages/LedgerPage';
import { ManagerPermissionsPage } from '@/pages/ManagerPermissionsPage';
import { EmployeesPage } from '@/pages/EmployeesPage';
import { TerritoriesPage } from '@/pages/TerritoriesPage';
import { ExpensesPage } from '@/pages/ExpensesPage';
import { EmployeeProfilePage } from '@/pages/EmployeeProfilePage';
import { OccasionsPage } from '@/pages/OccasionsPage';
import { MslListPage } from '@/pages/MslListPage';
import { MslRequestsPage } from '@/pages/MslRequestsPage';
import { MyApprovalsPage } from '@/pages/MyApprovalsPage';
import { StockistStatementPage } from '@/pages/StockistStatementPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

/** MR home is Today (decision #7); everyone else lands on the Dashboard. */
function HomeRedirect() {
  const { role, can } = useAuth();
  return <Navigate to={role === 'MR' && can('myday:own') ? '/my-day' : '/dashboard'} replace />;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<GuestRoute />}>
              <Route path="/login" element={<LoginPage />} />
            </Route>
            {/* Open whether or not this browser is signed in (admin tests it, or an
                old session is still around) — the token alone authorises it. */}
            <Route path="/reset-password" element={<ResetPasswordPage />} />

            <Route element={<ProtectedRoute />}>
              <Route element={<AppLayout />}>
                <Route index element={<HomeRedirect />} />

                <Route
                  path="/dashboard"
                  element={
                    <RequirePermission permissions={['dashboard:view']}>
                      <DashboardPage />
                    </RequirePermission>
                  }
                />

                <Route
                  path="/occasions"
                  element={
                    <RequirePermission permissions={['occasions:view']}>
                      <OccasionsPage />
                    </RequirePermission>
                  }
                />

                <Route
                  path="/my-day"
                  element={
                    <RequirePermission permissions={['myday:own']}>
                      <MyDayPage />
                    </RequirePermission>
                  }
                />

                {/* Attendance, leave, approvals, holidays and leave policy — one module, tabs in the URL. */}
                <Route
                  path="/attendance-leave"
                  element={
                    <RequirePermission
                      permissions={['attendance:own', 'attendance:manage', 'leaves:own', 'leaves:manage']}
                    >
                      <AttendanceLeavePage />
                    </RequirePermission>
                  }
                />
                {/* Old addresses (bookmarks, saved notifications) keep working. */}
                <Route path="/approvals" element={<Navigate to="/attendance-leave?tab=approvals" replace />} />
                <Route path="/attendance" element={<Navigate to="/attendance-leave?tab=attendance" replace />} />
                <Route path="/leave" element={<Navigate to="/attendance-leave?tab=leave" replace />} />
                <Route path="/holidays" element={<Navigate to="/attendance-leave?tab=holidays" replace />} />
                <Route path="/leave-policy" element={<Navigate to="/attendance-leave?tab=policy" replace />} />

                <Route
                  path="/tour-plan"
                  element={
                    <RequirePermission permissions={['tour-plan:manage', 'tour-plan:own']}>
                      <TourPlanPage />
                    </RequirePermission>
                  }
                />

                <Route
                  path="/expenses"
                  element={
                    <RequirePermission permissions={['expenses:own', 'expenses:manage']}>
                      <ExpensesPage />
                    </RequirePermission>
                  }
                />

                <Route
                  path="/territories"
                  element={
                    <RequirePermission permissions={['territories:manage']}>
                      <TerritoriesPage />
                    </RequirePermission>
                  }
                />

                <Route
                  path="/employees"
                  element={
                    <RequirePermission permissions={['employees:view']}>
                      <EmployeesPage />
                    </RequirePermission>
                  }
                />
                {/* Own record is reachable for every role — the page falls back to /employees/me. */}
                <Route
                  path="/employees/:id"
                  element={
                    <RequirePermission permissions={['employees:view', 'profile:own']}>
                      <EmployeeProfilePage />
                    </RequirePermission>
                  }
                />

                <Route
                  path="/my-stock"
                  element={
                    <RequirePermission permissions={['mystock:own']}>
                      <MyStockPage />
                    </RequirePermission>
                  }
                />

                <Route
                  path="/ledger"
                  element={
                    <RequirePermission permissions={['ledger:view']}>
                      <LedgerPage />
                    </RequirePermission>
                  }
                />

                <Route
                  path="/users"
                  element={
                    <RequirePermission permissions={['users:manage']}>
                      <UsersPage />
                    </RequirePermission>
                  }
                />
                <Route
                  path="/manager-permissions"
                  element={
                    <RequirePermission permissions={['users:manage']}>
                      <ManagerPermissionsPage />
                    </RequirePermission>
                  }
                />

                <Route
                  path="/doctors"
                  element={
                    <RequirePermission permissions={['doctors:manage', 'doctors:own']}>
                      <DoctorsPage />
                    </RequirePermission>
                  }
                />
                <Route
                  path="/msl-requests"
                  element={
                    <RequirePermission permissions={['msl-requests:own', 'msl-requests:manage']}>
                      <MslRequestsPage />
                    </RequirePermission>
                  }
                />
                <Route
                  path="/stockist-statement"
                  element={
                    <RequirePermission permissions={['stockist-statement:own', 'stockist-statement:manage']}>
                      <StockistStatementPage />
                    </RequirePermission>
                  }
                />
                <Route
                  path="/my-approvals"
                  element={
                    <RequirePermission permissions={['approvals:own']}>
                      <MyApprovalsPage />
                    </RequirePermission>
                  }
                />
                <Route
                  path="/msl"
                  element={
                    <RequirePermission permissions={['doctors:own']}>
                      <MslListPage />
                    </RequirePermission>
                  }
                />
                <Route
                  path="/doctors/:id"
                  element={
                    <RequirePermission permissions={['doctors:manage', 'doctors:own']}>
                      <DoctorDetailPage />
                    </RequirePermission>
                  }
                />

                <Route
                  path="/stores"
                  element={
                    <RequirePermission permissions={['stores:manage']}>
                      <StoresPage />
                    </RequirePermission>
                  }
                />

                <Route
                  path="/medicines"
                  element={
                    <RequirePermission permissions={['medicines:manage']}>
                      <MedicinesPage />
                    </RequirePermission>
                  }
                />
                <Route
                  path="/medicines/:id"
                  element={
                    <RequirePermission permissions={['medicines:manage']}>
                      <MedicineDetailPage />
                    </RequirePermission>
                  }
                />

                {/* Old address — Appointments is a tab of Visits & Appointments now. */}
                <Route path="/appointments" element={<Navigate to="/visits?tab=appointments" replace />} />

                <Route
                  path="/visits"
                  element={
                    <RequirePermission permissions={['visits:manage', 'visits:own', 'chemist-visits:own', 'stockist-visits:own', 'appointments:manage', 'appointments:own']}>
                      <VisitsPage />
                    </RequirePermission>
                  }
                />

                <Route
                  path="/distributions"
                  element={
                    <RequirePermission permissions={['distributions:manage', 'distributions:own']}>
                      <DistributionsPage />
                    </RequirePermission>
                  }
                />

                <Route
                  path="/medicine-issues"
                  element={
                    <RequirePermission permissions={['medicine-issues:manage', 'medicine-issues:own']}>
                      <MedicineIssuesPage />
                    </RequirePermission>
                  }
                />

                <Route
                  path="/sales"
                  element={
                    <RequirePermission permissions={['sales:manage', 'sales:own']}>
                      <SalesPage />
                    </RequirePermission>
                  }
                />


                <Route
                  path="/stock"
                  element={
                    <RequirePermission permissions={['stock:manage']}>
                      <StockPage />
                    </RequirePermission>
                  }
                />

                <Route
                  path="/reports"
                  element={
                    <RequirePermission permissions={['reports:all', 'reports:own']}>
                      <ReportsPage />
                    </RequirePermission>
                  }
                />

                <Route
                  path="/settings"
                  element={
                    <RequirePermission permissions={['settings:manage']}>
                      <SettingsPage />
                    </RequirePermission>
                  }
                />

                <Route
                  path="/audit-logs"
                  element={
                    <RequirePermission permissions={['audit:view']}>
                      <AuditLogsPage />
                    </RequirePermission>
                  }
                />

                <Route
                  path="/profile"
                  element={
                    <RequirePermission permissions={['profile:own']}>
                      <ProfilePage />
                    </RequirePermission>
                  }
                />
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}
