import { createPublicClient, http } from 'viem';
import { hardhat } from 'viem/chains';

const url = import.meta.env.VITE_RPC_URL;

const blockCountHeader = document.querySelector('#block-count');
const blockList = document.querySelector('#list');

let client;

const initApp = () => {
  client = createPublicClient({
    chain: hardhat,
    transport: http(url),
  });

  listBlocks();
};

const listBlocks = async () => {
  const blockNumber = await client.getBlockNumber();
  console.log('Antal block:', blockNumber);
  blockCountHeader.innerText = `Antal block: ${blockNumber}`;

  for (let i = blockNumber; i >= 0; i--) {
    const block = await client.getBlock({ blockNumber: i });
    console.log('Block:', block);

    const div = document.createElement('div');
    div.classList.add('section');

    const numberDiv = document.createElement('div');
    numberDiv.textContent = block.number.toString();
    div.appendChild(numberDiv);

    const hashDiv = document.createElement('div');
    hashDiv.textContent = block.hash;
    div.appendChild(hashDiv);

    const dateDiv = document.createElement('div');
    const timestamp = Number(block.timestamp) * 1000;
    dateDiv.textContent = new Date(timestamp).toLocaleString();
    div.appendChild(dateDiv);

    blockList.appendChild(div);
  }
};

initApp();
