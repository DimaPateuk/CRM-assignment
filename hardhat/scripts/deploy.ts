import { ethers } from "hardhat";

async function main() {
  const InvoiceRegistry = await ethers.getContractFactory("InvoiceRegistry");
  const contract = await InvoiceRegistry.deploy();
  await contract.waitForDeployment();

  console.log("InvoiceRegistry deployed to:", await contract.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
