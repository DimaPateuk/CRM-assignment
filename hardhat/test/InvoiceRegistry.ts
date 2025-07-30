import { expect } from "chai";
import { ethers } from "hardhat";
import { InvoiceRegistry, InvoiceRegistry__factory } from "../typechain-types";

describe("InvoiceRegistry", function () {
  let invoiceRegistry: InvoiceRegistry;

  beforeEach(async function () {
    const factory: InvoiceRegistry__factory = await ethers.getContractFactory(
      "InvoiceRegistry"
    );
    invoiceRegistry = await factory.deploy();
    await invoiceRegistry.waitForDeployment(); // ✅ call on contract, not factory
  });

  it("should store a new invoice hash", async function () {
    const hash = "invoiceHash1";
    await invoiceRegistry.storeInvoiceHash(hash);
    expect(await invoiceRegistry.isInvoiceHashStored(hash)).to.equal(true);
  });

  it("should return false for a non-stored hash", async function () {
    expect(await invoiceRegistry.isInvoiceHashStored("unknownHash")).to.equal(
      false
    );
  });

  it("should revert when storing the same hash twice", async function () {
    const hash = "duplicateHash";
    await invoiceRegistry.storeInvoiceHash(hash);
    await expect(invoiceRegistry.storeInvoiceHash(hash)).to.be.revertedWith(
      "Hash already stored"
    );
  });
});
