import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import Category from './Component/Category/Category';
import About from './Component/About/About';
import ContentComponent from './Component/Category/ContentComponent';
import RootHistory from './Component/Category/History/RootHistory';
import ExcavationComponent from './Component/Category/Excavation/ExcavationComponent';
import RootExcavation from './Component/Category/Excavation/RootExcavation';
import RootKing from './Component/Category/Kings/RootKing';
import RootTemple from './Component/Category/Temple/RootTemple';
import RootMythology from './Component/Category/Mythology/RootMythology';
import RootLord from './Component/Category/Lord/RootLord';
import RootWar from './Component/Category/War/RootWar';
import RootCulture from './Component/Category/Culture/RootCulture';
import RootArchitecture from './Component/Category/Architecture/RootArchitecture';
import RootHistoricalPlace from './Component/Category/Historical_Place/RootHistoricalPlace';
import RootPoet from './Component/Category/Poet/RootPoet';
import RootBooks from './Component/Category/Books/RootBooks';
import Login from './Component/LoginDetails/Login';
import SignUp from './Component/LoginDetails/SignUp';
import Podcast from './Component/Podcast/Podcast';
import Root from './Component/Root';
import Subcategory from './Component/Category/Subcategory/Subcategory';
import Error from './Component/Error/Error';
import ContactUs from './Component/Contact/Contact';
import { action as signUpAction } from './Component/LoginDetails/SignUp';
import ChangePassword from './Component/LoginDetails/ChangePassword';
import ResetPassword from './Component/LoginDetails/ResetPassword';
import Profile from './Component/LoginDetails/Profile';
import AdminCRM from './Component/Admin/AdminCRM';
import { useContext, useEffect } from 'react';
import { Context } from './Context/contextApi';
import "./App.css";
import Homes from './Component/Homes/Homes';
import WriteContent from './Component/WriteContent/WriteContent';
export default function App() {
  const { tokenContext, findUserFunction, handleToken, handleSetLoading } =
    useContext(Context);

  useEffect(() => {
    const activeToken =
      typeof tokenContext === 'string' && tokenContext
        ? tokenContext
        : localStorage.getItem('token');

    if (!activeToken) {
      findUserFunction(null);
      return;
    }

    if (!tokenContext) {
      handleToken(activeToken);
    }

    let cancelled = false;
    async function findUser() {
      try {
        handleSetLoading(true);
        const response = await fetch(
          `${import.meta.env.VITE_APP_BACKEND_URL}/user/find-user`,
          {
            method: 'GET',
            headers: {
              Authorization: activeToken,
            },
          },
        );

        if (!response.ok) {
          throw new Error('Unauthorized');
        }

        const responseVal = await response.json();
        if (!cancelled) {
          findUserFunction(responseVal);
        }
      } catch {
        if (!cancelled) {
          localStorage.removeItem('token');
          handleToken(null);
          findUserFunction(null);
        }
      } finally {
        if (!cancelled) {
          handleSetLoading(false);
        }
      }
    }

    findUser();
    return () => {
      cancelled = true;
    };
  }, [tokenContext, findUserFunction, handleToken, handleSetLoading]);
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Root />,
      errorElement: <Error />,
      children: [
        {
          index: true,
          element: <Homes />,
        },
        {
          path: 'category',
          element: <Category />,
        },
        {
          path: 'history/:historyValue',
          element: <RootHistory />,
          children: [
            {
              index: true,
              element: <ContentComponent />,
            },
          ],
        },
        {
          path: 'excavation',
          element: <RootExcavation />,
          children: [
            {
              index: true,
              element: <ExcavationComponent />,
            },
          ],
        },
        {
          path: 'war',
          element: <RootWar />,
          children: [
            {
              index: true,
              element: <ContentComponent />,
            },
          ],
        },
        {
          path: 'poet',
          element: <RootPoet />,
          children: [
            {
              index: true,
              element: <ContentComponent />,
            },
          ],
        },
        {
          path: 'category-books',
          element: <RootBooks />,
          children: [
            {
              index: true,
              element: <ContentComponent />,
            },
          ],
        },
        {
          path: 'architecture',
          element: <RootArchitecture />,
          children: [
            {
              index: true,
              element: <ContentComponent />,
            },
          ],
        },
        {
          path: 'historical_place',
          element: <RootHistoricalPlace />,
          children: [
            {
              index: true,
              element: <ContentComponent />,
            },
          ],
        },
        {
          path: 'culture',
          element: <RootCulture />,
          children: [
            {
              index: true,
              element: <ContentComponent />,
            },
          ],
        },
        {
          path: 'kings/:kingsValue',
          element: <RootKing />,
          children: [
            {
              index: true,
              element: <ContentComponent />,
            },
          ],
        },
        {
          path: 'temple',
          element: <RootTemple />,
          children: [
            {
              index: true,
              element: <ContentComponent />,
            },
          ],
        },
        {
          path: 'lord',
          element: <RootLord />,
          children: [
            {
              index: true,
              element: <ContentComponent />,
            },
          ],
        },
        {
          path: 'mythology',
          element: <RootMythology />,
          children: [
            {
              index: true,
              element: <ContentComponent />,
            },
          ],
        },

        {
          path: 'about',
          element: <About />,
        },

        {
          path: 'subcategory/:value',
          element: <Subcategory />,
        },
        {
          path: '/contact',
          element: <ContactUs />,
        },
        {
          path: 'podcast',
          element: <Podcast />,
        },
        {
          path: 'blog',
          element: <Podcast />,
        },
        {
          path: '/write',
          element: <WriteContent />,
        },
        {
          path: '/profile',
          element: <Profile />,
        },
      ],
    },

    {
      path: '/login',
      element: <Login />,
    },
    {
      path: '/reset-password',
      element: <ResetPassword />,
    },
    {
      path: '/signUp',
      element: <SignUp />,
      action: signUpAction,
    },
    {
      path: '/change-password',
      element: <ChangePassword />,
    },
    {
      path: '/tamizhi-admin-2027',
      element: <AdminCRM />,
    },
  ]);
  return <RouterProvider router={router}></RouterProvider>;
}
