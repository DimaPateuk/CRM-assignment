
# Blockchain Developer Test – Integrating Web3 with Costo ERP-CRM

**Goal:** Evaluate blockchain developers by testing their ability to extend a traditional ERP/CRM system with decentralized integrity verification.

**Base Project:** https://github.com/crmCosto/CRM
**Estimated Time:** 1 day (5–7 hours)

---

##  Mission Overview

### 1. Create a Smart Contract: `InvoiceRegistry`

**Task:**
- Write a Solidity smart contract with:
  ```solidity
  function storeInvoiceHash(string memory hash) public;
  function isInvoiceHashStored(string memory hash) public view returns (bool);
  ```
- Deploy to a public Ethereum testnet (Sepolia recommended)

---

### 2. Integrate Blockchain with the Invoice Module

**Modify the `Invoice` module:**
- When an invoice is created or edited:
  - Create a SHA-256 hash of the invoice details (e.g., ID, date, total)
  - Store the hash on the blockchain using `storeInvoiceHash()`
  - Save the invoice hash and transaction hash in MongoDB

**Tech Stack:**
- Hashing: `crypto` module (Node.js)
- Web3: Ethers.js
- Wallet: MetaMask

---

### 3. Add Invoice Verification UI

**UI Enhancement:**
- Add a button "Verify on Blockchain" to the invoice detail page
  - On click, call `isInvoiceHashStored(hash)`
  - Display result: ✅ Verified or ❌ Tampered
  - Optional: Show block number or Etherscan link

---

##  Bonus Tasks (Optional)

- Show timestamp or block number of when the invoice was stored
- Add Etherscan link to transaction in invoice view
- Use IPFS to back up invoice metadata (optional)
- Add unit tests for smart contract with Hardhat

---

##  Submission Requirements

Please submit:
- `contracts/InvoiceRegistry.sol` (Smart contract)
- Frontend + backend code changes
- Any updated schema/model files
- A `README.md` with:
  - Setup instructions (including contract deploy steps)
  - Contract address and ABI
  - Screenshots (optional)
  - Any known issues or assumptions

---

