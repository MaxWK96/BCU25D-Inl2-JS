import { createPublicClient, http, formatEther } from 'viem';
import { hardhat } from 'viem/chains';

const url = import.meta.env.VITE_RPC_URL;

const blockCountHeader = document.querySelector('#block-count');
const balanceHeader = document.querySelector('#balance');
const balanceForm = document.querySelector('#balance-form');
const addressInput = document.querySelector('#address');

let client;

const initApp = () => {
  console.log('App startar...');
  client = createPublicClient({
    chain: hardhat,
    transport: http(url),
  });

  getBlockCount();
};

const getBlockCount = async () => {
  const blockNumber = await client.getBlockNumber();
  console.log('Antal block:', blockNumber);
  blockCountHeader.innerText = `Antal block: ${blockNumber}`;
};

const getBalance = async (address) => {
  const balance = await client.getBalance({ address: address });
  console.log('Balans i wei:', balance);
  const balanceInEther = parseFloat(formatEther(balance)).toFixed(4);
  console.log('Balans i ether:', balanceInEther);
  balanceHeader.innerText = `Balans: ${balanceInEther} ETH`;
};

balanceForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const address = addressInput.value;
  getBalance(address);
});

initApp();
