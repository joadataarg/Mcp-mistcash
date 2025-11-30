/**
 * Type definitions for MCP MIST.cash Server
 */

export interface TransactionAssets {
    token_address: string;
    amount: string;
    exists: boolean;
}

export interface ChamberConfig {
    contract_address: string;
    network: 'mainnet' | 'sepolia';
    supported_tokens: string[];
}

export interface TransactionDetails {
    hash: string;
    claiming_key: string;
    recipient: string;
    token_address: string;
    amount: string;
    exists: boolean;
}

export type StarknetNetwork = 'mainnet' | 'sepolia';

export interface ProviderConfig {
    nodeUrl: string;
    network: StarknetNetwork;
}
