// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

contract InvoiceRegistry {
    mapping(string => bool) private invoiceHashes;

    function storeInvoiceHash(string memory hash) public {
        require(!invoiceHashes[hash], "Hash already stored");
        invoiceHashes[hash] = true;
    }

    function isInvoiceHashStored(
        string memory hash
    ) public view returns (bool) {
        return invoiceHashes[hash];
    }
}
