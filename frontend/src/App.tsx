import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

import { getInfo } from "api";
import { RootState, setInfo } from "store";
import { Cookie, Footer, Header, Layout } from "components";
import { mainnetTheme, testnetTheme } from "utils";
import {
  AccountPage,
  BlockPage,
  BlocksPage, Bridges, ChangelogPage,
  DashboardPage,
  DeployPage,
  Develop,
  DisclaimerPage,
  MainPage,
  NFTPage,
  NotFoundPage,
  PolicyPage,
  ProducersPage,
  TermsPage,
  TokenPage,
  TransactionPage,
  TransactionsPage,
  WalletPage,
  ExchangeSwaps,
  NftCollectionsPage
} from "./pages";
import { CREATE_NFT, MY_NFT, NFT_COLLECTION, NFT_COLLECTIONS, NFT_MARKET } from "./constants";
import { NftMarketPage } from "./pages/NftMarket";
import { NftCollectionPage } from "./pages/NftCollection";
import { MyNftPage } from "./pages/MyNft/MyNft";
import { CreateNftPage } from "./pages/CreateNft";

export const App = () => {
  const [openCookie, setOpenCookie] = useState(!localStorage.getItem('acceptedCookie'))

  const dispatch = useDispatch()
  const testnet = useSelector((state: RootState) => state.info.testnet)
  const info = useSelector((state: RootState) => state.info.info)

  const onCloseCookie = () => {
    setOpenCookie(false)
    localStorage.setItem('acceptedCookie', 'true')
  }

  const getInfoData = async () => {
    await getInfo()
      .then((response) => {
        dispatch(setInfo(response))
      })
  }

  useEffect(() => {
    if (testnet) {
      document.title = 'Developer Portal'
    }
  }, [testnet]);

  useEffect(() => {
    getInfoData()
  }, [])

  const theme = testnet ? testnetTheme : mainnetTheme

  return (
    <div style={theme}>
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
            element={testnet ? <DeployPage/> : <MainPage/>}
          />
          <Route
            path={'dashboard'}
            element={<DashboardPage/>}
          />
          <Route
            path={'transaction/:id'}
            element={<TransactionPage/>}
          />
          <Route
            path={'block/:id'}
            element={<BlockPage/>}
          />
          <Route
            path={'producers'}
            element={<ProducersPage/>}
          />
          <Route
            path={'blocks'}
            element={<BlocksPage/>}
          />
          <Route
            path={'transactions'}
            element={<TransactionsPage/>}
          />
          {
            !testnet && (
              <Route
                path={'wallet'}
                element={<WalletPage/>}
              />
            )
          }
          <Route
            path={'account/:id'}
            element={<AccountPage/>}
          />
          <Route
            path={'nft/:id'}
            element={<NFTPage/>}
          />
          <Route
            path={'token/:id'}
            element={<TokenPage/>}
          />
          <Route
            path={'terms'}
            element={<TermsPage/>}
          />
          <Route
            path={'disclaimer'}
            element={<DisclaimerPage/>}
          />
          <Route
            path={'policy'}
            element={<PolicyPage/>}
          />
          <Route
            path="develop"
            element={info?.network !== 'mainnet' ? <Develop/> : <Navigate to={'404'}/>}
          />
          <Route
            path="bridges"
            element={info?.network !== 'testnet' ? <Bridges/> : <Navigate to={'404'}/>}
          />
          <Route
            path="swap"
            element={<ExchangeSwaps />}
          />
          <Route
            path={NFT_MARKET}
            element={<NftMarketPage />}
          />
          <Route
            path={NFT_COLLECTIONS}
            element={<NftCollectionsPage />}
          />
          <Route
            path={`${NFT_COLLECTION}/:id`}
            element={<NftCollectionPage />}
          />
          <Route
            path={`${MY_NFT}`}
            element={<MyNftPage />}
          />
          <Route
            path={`${CREATE_NFT}`}
            element={<CreateNftPage />}
          />
          <Route
            path={'changelog'}
            element={<ChangelogPage/>}
          />
          <Route
            path={'404'}
            element={<NotFoundPage/>}
          />
          <Route
            path={'*'}
            element={<Navigate to={'404'}/>}
          />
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
