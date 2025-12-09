// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/// @title ImageNFT - Simple ERC721 NFT that stores image metadata via tokenURI (IPFS)
contract ImageNFT11 is ERC721URIStorage, Ownable {
    uint256 public nextId = 0;
    using Counters for Counters.Counter;
    Counters.Counter private _tokenIds;

    constructor(
        string memory name_,
        string memory symbol_
    ) ERC721(name_, symbol_) {}

    /// @notice Mint a new NFT with a metadata URI (IPFS link)
    /// @param tokenURI The metadata URI, e.g., ipfs://CID/metadata.json
    function mintImage(
        address user,
        string memory tokenURI
    ) public returns (uint256) {
        nextId++;
        uint256 tokenId = nextId;

        _safeMint(user, tokenId);
        _setTokenURI(tokenId, tokenURI);

        return tokenId;
    }
}
