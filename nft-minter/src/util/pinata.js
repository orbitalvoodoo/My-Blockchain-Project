require('dotenv').config();
const key = process.env.REACT_APP_PINATA_KEY;
const secret = process.env.REACT_APP_PINATA_SECRET;
const axios = require('axios');

export const pinFileToIPFS = async (file) => {
    const url = `https://api.pinata.cloud/pinning/pinFileToIPFS`;

    let data = new FormData();
    data.append("file", file);

    return axios.post(url, data, {
        headers: {
            "Content-Type": "multipart/form-data",
            pinata_api_key: process.env.REACT_APP_PINATA_KEY,
            pinata_secret_api_key: process.env.REACT_APP_PINATA_SECRET,
        },
    })
        .then(res => ({
            success: true,
            imageUrl: "https://plum-electronic-yak-427.mypinata.cloud/ipfs/" + res.data.IpfsHash
        }))
        .catch(err => ({
            success: false,
            message: err.message,
        }));
};

export const pinJSONToIPFS = async (metadata) => {
    const url = `https://api.pinata.cloud/pinning/pinJSONToIPFS`;

    return axios.post(url, metadata, {
        headers: {
            "Content-Type": "application/json",
            pinata_api_key: process.env.REACT_APP_PINATA_KEY,
            pinata_secret_api_key: process.env.REACT_APP_PINATA_SECRET,
        },
    })
        .then(res => ({
            success: true,
            pinataUrl: "https://plum-electronic-yak-427.mypinata.cloud/ipfs/" + res.data.IpfsHash
        }))
        .catch(err => ({
            success: false,
            message: err.message,
        }));
};