/**
 * useNexusChains Hook
 * Custom hook for fetching supported chains and tokens from Nexus SDK
 */

import { useState, useEffect, useCallback } from "react";
import { useNexus } from "@/components/nexus/NexusProvider";
import type { SupportedChainsAndTokensResult } from "@avail-project/nexus-core";

export interface NexusChain {
  id: number;
  name: string;
  logo: string;
  tokens?: NexusToken[];
}

export interface NexusToken {
  symbol: string;
  name: string;
  decimals: number;
  logo: string;
  address?: string;
  isNative?: boolean;
}

export interface UseNexusChainsReturn {
  chains: NexusChain[];
  tokens: NexusToken[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useNexusChains = (): UseNexusChainsReturn => {
  const { supportedChainsAndTokens, nexusSDK } = useNexus();
  const [chains, setChains] = useState<NexusChain[]>([]);
  const [tokens, setTokens] = useState<NexusToken[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchChainsAndTokens = useCallback(async () => {
    if (!nexusSDK) {
      console.log("🔄 [useNexusChains] SDK not available yet");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      console.log(
        "🚀 [useNexusChains] Fetching supported chains and tokens from SDK...",
      );

      // Use the supportedChainsAndTokens from context if available
      let chainsData: SupportedChainsAndTokensResult | null =
        supportedChainsAndTokens;

      // If not available in context, fetch directly from SDK
      if (!chainsData) {
        chainsData = nexusSDK.utils.getSupportedChains();
      }

      console.log("📋 [useNexusChains] Received chains data:", chainsData);

      if (!chainsData) {
        throw new Error("No supported chains data available");
      }

      // Transform the data to match our interface
      const transformedChains: NexusChain[] = chainsData.map((chain: any) => ({
        id: chain.id,
        name: chain.name,
        logo: chain.logo,
        tokens: chain.tokens?.map((token: any) => ({
          symbol: token.symbol,
          name: token.name,
          decimals: token.decimals,
          logo: token.logo,
          address: token.address,
          isNative: token.isNative,
        })),
      }));

      // Extract all unique tokens across all chains
      const allTokens: NexusToken[] = [];
      const tokenMap = new Map<string, NexusToken>();

      transformedChains.forEach((chain) => {
        chain.tokens?.forEach((token) => {
          const key = `${token.symbol}-${token.name}`;
          if (!tokenMap.has(key)) {
            tokenMap.set(key, token);
            allTokens.push(token);
          }
        });
      });

      setChains(transformedChains);
      setTokens(allTokens);

      console.log("✅ [useNexusChains] Successfully fetched chains and tokens");
      console.log(
        "📊 [useNexusChains] Chains count:",
        transformedChains.length,
      );
      console.log("📊 [useNexusChains] Unique tokens count:", allTokens.length);
    } catch (err: any) {
      console.error(
        "❌ [useNexusChains] Error fetching chains and tokens:",
        err,
      );
      setError(err.message || "Failed to fetch chains and tokens");
    } finally {
      setIsLoading(false);
    }
  }, [nexusSDK, supportedChainsAndTokens]);

  // Fetch data when SDK becomes available or supportedChainsAndTokens changes
  useEffect(() => {
    if (
      (nexusSDK || supportedChainsAndTokens) &&
      chains.length === 0 &&
      !isLoading
    ) {
      fetchChainsAndTokens();
    }
  }, [
    nexusSDK,
    supportedChainsAndTokens,
    chains.length,
    isLoading,
    fetchChainsAndTokens,
  ]);

  return {
    chains,
    tokens,
    isLoading,
    error,
    refetch: fetchChainsAndTokens,
  };
};
