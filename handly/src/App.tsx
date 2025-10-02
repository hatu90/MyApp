import { lazy, Suspense, useEffect, useState } from "react";

import { ThemeProvider } from './components/ThemeProvider'
import MainLayout, { CommonLayout} from './layout/MainLayout'
import { createHashRouter, RouterProvider } from 'react-router'
import Service from "./services/Service";
import Loading from "./components/Loading";
import { AuthProvider } from "./contexts/AuthProvider";

const ListRetailers = lazy(() => import('./pages/retailers/ListRetailers'))
const RetailerDetail = lazy(() => import('./pages/retailers/RetailerDetail'))
const ServiceDetail = lazy(() => import('./pages/services/ServiceDetail'))
const ResourceDetail = lazy(() => import('./pages/resources/ResourceDetail'))
const Booking = lazy(() => import('./pages/bookings/Booking'))
const NewService = lazy(() => import('./pages/services/NewService'))
const NewResource = lazy(() => import('./pages/resources/NewResource'))
const NewRetailer = lazy(() => import('./pages/retailers/NewRetailer'))
const UserUpcoming = lazy(() => import('./pages/upcomings/UserUpcoming'))
const RetailerUpcoming = lazy(() => import('./pages/upcomings/RetailerUpcoming'))
const ProfileSettings = lazy(() => import('./pages/profile/ProfileSettings'))
const ExplorePage = lazy(() => import('./pages/explore/Explore'))
const LoginPage = lazy(() => import('./pages/auth/LoginPage'))
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'))
const RetailerView = lazy(() => import('./pages/retailers/RetailerView'))


const router = createHashRouter([
  {
    path: "/login",
    Component: LoginPage
  },
  {
    path: "/register",
    Component: RegisterPage
  },
  {
    path: "/services/:serviceId/bookings/new",
    Component: CommonLayout,
    children: [
      {
        index: true,
        Component: Booking
      }
    ]
  },
  {
    path: "/retailers/:retailerId/view",
    Component: CommonLayout,
    children: [
      {
        index: true,
        Component: RetailerView
      }
    ]
  },
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        element: <div>Welcome to Handly App!</div>
      },
      {
        path: "/explore",
        Component: ExplorePage
      },
      {
        path: "/notifications",
        element: <div>Notifications Page</div>
      },
      {
        path: "/scheduler",
        Component: RetailerUpcoming
      },
      {
        path: "/retailers",
        Component: ListRetailers
      },
      {
        path: "/retailers/new",
        Component: NewRetailer
      },
      {
        path: "/retailers/:retailerId/services/new",
        Component: NewService
      },
      {
        path: "/retailers/:retailerId",
        Component: RetailerDetail
      },
      {
        path: "services/:serviceId/resources/new",
        Component: NewResource
      },
      {
        path: "/services/:serviceId",
        Component: ServiceDetail
      },
      {
        path: "/resources/:resourceId",
        Component: ResourceDetail
      },
      {
        path: "/bookings",
        Component: Booking
      },
      {
        path: "/upcomings",
        Component: UserUpcoming
      },
      {
        path: "/profile",
        Component: ProfileSettings
      }
    ],
  },
])


function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Service.getInstance().then(() => setLoading(false));
  }, [])

  if (loading) {
    return <Loading />
  }

  return (
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      <AuthProvider>
        <Suspense fallback={<Loading />}>
          <RouterProvider router={router} />
        </Suspense>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
