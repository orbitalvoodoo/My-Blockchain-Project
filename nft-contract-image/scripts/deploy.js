import pkg from 'hardhat';
const { ethers } = pkg;

async function main() {
  const ImageNFT = await ethers.getContractFactory("ImageNFT11");
  const contract = await ImageNFT.deploy("ImageNFT11", "IMG");
  await contract.waitForDeployment();

  console.log("ImageNFT deployed to:", await contract.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});