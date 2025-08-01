import './style/app.css';

import { Suspense, lazy } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from '@/redux/store';
import PageLoader from '@/components/PageLoader';

import { WalletProvider } from './WalletContext';
const IdurarOs = lazy(() => import('./apps/IdurarOs'));

export default function RoutApp() {
  return (
    <BrowserRouter>
      <Provider store={store}>
        <WalletProvider>
          <Suspense fallback={<PageLoader />}>
            <IdurarOs />
          </Suspense>
        </WalletProvider>
      </Provider>
    </BrowserRouter>
  );
}
