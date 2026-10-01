export interface PolygonChainConfig {
  chainId: number;
  chainHex: string;
  chainName: string;
  nativeCurrency: {
    name: string;
    symbol: string;
    decimals: number;
  };
  rpcUrls: string[];
  blockExplorerUrls: string[];
}

export const POLYGON_CHAINS: Record<string, PolygonChainConfig> = {
  POLYGON_MAINNET: {
    chainId: 137,
    chainHex: '0x89',
    chainName: 'Polygon Mainnet (PoS)',
    nativeCurrency: {
      name: 'POL',
      symbol: 'POL',
      decimals: 18,
    },
    rpcUrls: ['https://polygon-rpc.com', 'https://rpc-mainnet.maticvigil.com'],
    blockExplorerUrls: ['https://polygonscan.com/'],
  },
  POLYGON_AMOY: {
    chainId: 80002,
    chainHex: '0x13882',
    chainName: 'Polygon Amoy Testnet',
    nativeCurrency: {
      name: 'POL',
      symbol: 'POL',
      decimals: 18,
    },
    rpcUrls: ['https://rpc-amoy.polygon.technology'],
    blockExplorerUrls: ['https://amoy.polygonscan.com/'],
  },
};

export const CONTRACT_ADDRESSES = {
  IGNIS_TOKEN_AMOY: '0x7F4118991244fF4cD63d59648F19BfCEE9d6AcD3',
  ORACLE_SANCTUARY_VAULT: '0x2C46c4f00d31c4A32e7343e8D7D9b2FA397B1c11',
  SIGIL_MINTER_CONTRACT: '0x9919E862a9B14E9F159985954B52885994B22394',
};
