import { ethers } from 'ethers';
import { InvoiceRegistryAbi } from './InvoiceRegistryAbi';

const CONTRACT_ADDRESS = ethers.getAddress('0x819395Da1Db9E3F209451bdf7C9d71aFe6f912bD');

export async function sha256(text) {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function getContract() {
  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  return new ethers.Contract(CONTRACT_ADDRESS, InvoiceRegistryAbi, signer);
}

export async function checkHash(hash) {
  const contract = await getContract();
  return await contract.isInvoiceHashStored(hash);
}

export async function checkHashOfObject(obj) {
  const hash = await sha256(JSON.stringify(obj));
  return await checkHash(hash);
}

export async function storeHash(hash) {
  const contract = await getContract();
  const tx = await contract.storeInvoiceHash(hash);
  const receipt = await tx.wait();

  return {
    dataHash: hash,
    txHash: tx.hash,
    tx,
    receipt,
  };
}

export async function storeHashOfObject(obj) {
  const hash = await sha256(JSON.stringify(obj));
  return await storeHash(hash);
}
