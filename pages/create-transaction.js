import { createWalletClient, http, parseEther } from 'viem';
import { hardhat } from 'viem/chains';

const url = import.meta.env.VITE_RPC_URL;

const form = document.querySelector('#transaction-form');
const fromInput = document.querySelector('#from');
const toInput = document.querySelector('#to');
const valueInput = document.querySelector('#value');

let client;

const initApp = () => {
  client = createWalletClient({
    chain: hardhat,
    transport: http(url),
  });
};

const createTransaction = async (e) => {
  e.preventDefault();

  try {
    console.log('Skapar transaktion...');
    await client.sendTransaction({
      account: fromInput.value,
      to: toInput.value,
      value: parseEther(valueInput.value),
      chain: undefined,
    });
    console.log('Transaktion skapad!');
    location.href = './blocks.html';
  } catch (error) {
    console.error(error);
  }
};

initApp();

form.addEventListener('submit', createTransaction);
