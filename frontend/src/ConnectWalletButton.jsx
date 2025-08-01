import React from 'react';
import { useWallet } from './WalletContext';

function ConnectWalletButton() {
  const { account, connectWallet } = useWallet();

  return (
    <>
      {!account ? (
        <button onClick={connectWallet}>Connect MetaMask</button>
      ) : (
        <p>Connected: {account}</p>
      )}
    </>
  );
}

export default ConnectWalletButton;
