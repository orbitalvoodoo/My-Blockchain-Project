import { pinFileToIPFS, pinJSONToIPFS } from "./pinata.js";
import contractABI from "../contract-abi.json";
import { ethers } from 'ethers';

// your deployed contract address on Sepolia
const contractAddress = "0x946661c080C672248423eB12784d0697D13b00F6";

// --- SWITCH TO SEPOLIA ---
async function switchToSepolia() {
  try {
    await window.ethereum.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: "0xaa36a7" }], // Sepolia chain ID
    });
  } catch (switchError) {
    throw switchError;
  }
}

// --- CONNECT WALLET ---
export const connectWallet = async () => {
  if (!window.ethereum) {
    return {
      address: "",
      status: "🦊 Please install MetaMask.",
    };
  }

  await switchToSepolia();

  const accounts = await window.ethereum.request({
    method: "eth_requestAccounts",
  });

  return {
    address: accounts[0],
    status: "Wallet connected to Sepolia",
  };
};

// --- CHECK CURRENT WALLET ---
export const getCurrentWalletConnected = async () => {
  if (!window.ethereum) {
    return {
      address: "",
      status: "🦊 Please install MetaMask.",
    };
  }

  const accounts = await window.ethereum.request({
    method: "eth_accounts",
  });

  if (accounts.length > 0) {
    return {
      address: accounts[0],
      status: "Wallet already connected",
    };
  } else {
    return {
      address: "",
      status: "🦊 Connect to MetaMask.",
    };
  }
};

// --- LOAD CONTRACT (ethers.js v6) ---
async function loadContract() {
  const provider = new ethers.providers.Web3Provider(window.ethereum);
  const signer = provider.getSigner();

  // Contract instance
  const contract = new ethers.Contract(contractAddress, contractABI, signer);
  return contract;
}

// --- MINT NFT ---
export const mintNFT = async (file) => {
  if (!file) {
    return {
      success: false,
      status: "❗ Please Select Image.",
    };
  }

  const imageUpload = await pinFileToIPFS(file);
  if (!imageUpload.success) return imageUpload;

  const metadata = {
    image: imageUpload.imageUrl
  };


  // 2. Upload to Pinata
  const response = await pinJSONToIPFS(metadata);
  if (!response.success) {
    return {
      success: false,
      status: "❗ Error uploading metadata to Pinata.",
    };
  }

  const tokenURI = response.pinataUrl;

  // 3. Load contract
  const contract = await loadContract();

  console.log(contract)

  try {
    // Use your contract method (you used mintImage)
    const transaction = await contract.mintImage(
      window.ethereum.selectedAddress,
      tokenURI
    );

    return {
      success: true,
      status:
        "✅ Transaction sent! View on Sepolia Etherscan: https://sepolia.etherscan.io/tx/" +
        transaction.hash,
    };
  } catch (error) {
    return {
      success: false,
      status: "❗ Error: " + error.message,
    };
  }
};