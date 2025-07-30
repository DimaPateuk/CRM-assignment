import React from 'react';

function IsHashStored({ item }) {
  if (!item || !item.txHash) {
    return <div>No transaction hash available</div>;
  }
  return (
    <div>
      <a
        href={`https://sepolia.etherscan.io/tx/${item.txHash}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        View tsHash
      </a>
    </div>
  );
}

export default IsHashStored;
