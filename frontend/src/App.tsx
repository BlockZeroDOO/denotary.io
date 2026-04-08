import React, { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

import { Cookie, Footer, Header, Layout } from "components";
import {
  DisclaimerPage,
  MainPage, NotFoundPage,
  PolicyPage,
  PolicyOldPage,
  TermsPage,
  TermsOldPage,
  ImprintPage
} from "./pages";
import { mainnetTheme } from "utils/theme";

export const App = () => {
  const [openCookie, setOpenCookie] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    try {
      setOpenCookie(!window.localStorage.getItem('acceptedCookie'))
    } catch {
      // Keep the page interactive even when storage is blocked in the browser.
      setOpenCookie(true)
    }
  }, [])

  const onCloseCookie = () => {
    setOpenCookie(false)
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('acceptedCookie', 'true')
      } catch {
        // Ignore storage write failures and just close the banner in-memory.
      }
    }
  }

  return (
    <div style={mainnetTheme}>
      <ScrollToElement/>
      <Layout>
        <Cookie
          isOpen={openCookie}
          onClose={onCloseCookie}
        />

        <Header/>

        <Routes>
          <Route
            path={'/'}
            element={<MainPage/>}
          />
          <Route
            path={'/terms'}
            element={<TermsPage/>}
          />
          <Route
            path={'/terms-old'}
            element={<TermsOldPage/>}
          />
          <Route
            path={'/disclaimer'}
            element={<DisclaimerPage/>}
          />
          <Route
            path={'/policy'}
            element={<PolicyPage/>}
          />
          <Route
            path={'/policy-old'}
            element={<PolicyOldPage/>}
          />
          <Route
            path={'/imprint'}
            element={<ImprintPage/>}
          />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>

        <ToastContainer/>

        <GoogleReCaptchaProvider reCaptchaKey={"6LdlZBQqAAAAADFmU5H-mChf5T-G-iDT5wIb2o2x"}>
          <Footer/>
        </GoogleReCaptchaProvider>
      </Layout>
    </div>
  )
}

const ScrollToElement = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView();
      }
    }
  }, [hash]);

  return null;
}
