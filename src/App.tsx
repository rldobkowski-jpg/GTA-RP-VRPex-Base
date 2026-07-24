import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { DashboardLayout } from './components/DashboardLayout'
import { LandingPage } from './pages/LandingPage'
import { OverviewPage } from './pages/OverviewPage'
import { ChildrenPage, ChildDetailPage } from './pages/ChildrenPage'
import { CallsPage } from './pages/CallsPage'
import {
  ConversationsPage,
  ConversationDetailPage,
} from './pages/ConversationsPage'
import { AlertsPage } from './pages/AlertsPage'
import { SettingsPage } from './pages/SettingsPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/app"
          element={
            <DashboardLayout>
              <OverviewPage />
            </DashboardLayout>
          }
        />
        <Route
          path="/app/children"
          element={
            <DashboardLayout>
              <ChildrenPage />
            </DashboardLayout>
          }
        />
        <Route
          path="/app/children/:childId"
          element={
            <DashboardLayout>
              <ChildDetailPage />
            </DashboardLayout>
          }
        />
        <Route
          path="/app/calls"
          element={
            <DashboardLayout>
              <CallsPage />
            </DashboardLayout>
          }
        />
        <Route
          path="/app/conversations"
          element={
            <DashboardLayout>
              <ConversationsPage />
            </DashboardLayout>
          }
        />
        <Route
          path="/app/conversations/:conversationId"
          element={
            <DashboardLayout>
              <ConversationDetailPage />
            </DashboardLayout>
          }
        />
        <Route
          path="/app/alerts"
          element={
            <DashboardLayout>
              <AlertsPage />
            </DashboardLayout>
          }
        />
        <Route
          path="/app/settings"
          element={
            <DashboardLayout>
              <SettingsPage />
            </DashboardLayout>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
