/**
 * Campus Pilot — useOpportunities Hook
 *
 * Encapsulates the lifecycle of loading live opportunities from:
 *   • RapidAPI / JSearch (LinkedIn, Naukri, Google for Jobs)
 *   • Unstop Public API
 *   • Supabase (if configured)
 *   • Fallback: mockData
 *
 * Exposes:
 *   - opportunities: array of normalized opportunity objects
 *   - isLoading: boolean
 *   - errors: array of error strings (if any source failed)
 *   - isLive: boolean (true if real API data was loaded, false if using fallback)
 *   - apiStatus: object with detailed connectivity diagnostics
 *   - testApi: async function to run on-demand API diagnostics
 *   - refresh: async function to bust cache and re-fetch
 */

import { useState, useEffect, useCallback } from 'react';
import {
  fetchRealOpportunities,
  clearJobsCache,
  testJobsApiConnection,
  getRapidApiKey,
  setRapidApiKey,
  resetRapidApiKey
} from '../services/jobsApiService';
import { isSupabaseActive, fetchOpportunities } from '../services/supabaseService';
import { opportunitiesData } from '../data/mockData';

export function useOpportunities() {
  const [opportunities, setOpportunities] = useState(opportunitiesData);
  const [isLoading, setIsLoading] = useState(true);
  const [errors, setErrors] = useState([]);
  const [isLive, setIsLive] = useState(false);
  const [apiStatus, setApiStatus] = useState({
    tested: false,
    isWorking: false,
    status: null,
    latency: 0,
    count: 0,
    message: '',
    keyMasked: getRapidApiKey() ? `${getRapidApiKey().slice(0, 4)}...${getRapidApiKey().slice(-4)}` : 'None',
    diagnostic: null,
  });

  const testApi = useCallback(async (testKey = null) => {
    const res = await testJobsApiConnection(testKey);
    setApiStatus({
      tested: true,
      isWorking: res.success,
      status: res.status,
      latency: res.latency,
      count: res.count,
      message: res.message,
      keyMasked: res.keyMasked,
      diagnostic: res.diagnostic,
    });
    return res;
  }, []);

  const load = useCallback(async (forceRefresh = false) => {
    setIsLoading(true);

    if (forceRefresh) {
      clearJobsCache();
    }

    try {
      // 1. Always prioritize real job aggregator APIs (LinkedIn, Naukri, Google, Unstop)
      const { data, errors: apiErrors, isLive: apiIsLive, diagnostic: apiDiag } = await fetchRealOpportunities();

      let finalOpportunities = data && data.length > 0 ? data : opportunitiesData;

      // 2. If Supabase is active, merge any custom administrative opportunities
      if (isSupabaseActive()) {
        try {
          const { data: supaData, error: supaErr } = await fetchOpportunities();
          if (supaData && supaData !== opportunitiesData && !supaErr && supaData.length > 0) {
            const combined = [...supaData, ...finalOpportunities];
            const seen = new Set();
            finalOpportunities = combined.filter(opp => {
              const key = `${opp.title}|${opp.organization}`.toLowerCase();
              if (seen.has(key)) return false;
              seen.add(key);
              return true;
            });
          }
        } catch (supaErr) {
          console.warn('[useOpportunities] Supabase merge skipped:', supaErr);
        }
      }

      setOpportunities(finalOpportunities);
      setIsLive(Boolean(apiIsLive));
      setErrors(apiErrors || []);

      // Update API status automatically
      const apiKey = getRapidApiKey();
      if (apiKey) {
        setApiStatus(prev => ({
          ...prev,
          tested: true,
          isWorking: Boolean(apiIsLive),
          message: apiIsLive
            ? `Live API active. ${finalOpportunities.length} opportunities loaded.`
            : (apiDiag?.description || apiErrors?.[0] || 'API request pending verification'),
          keyMasked: `${apiKey.slice(0, 4)}...${apiKey.slice(-4)}`,
          diagnostic: apiDiag || prev.diagnostic,
        }));
      }
    } catch (err) {
      console.error('[useOpportunities] Fetch failed:', err);
      setErrors([err.message]);
      setOpportunities(opportunitiesData);
      setIsLive(false);
      setApiStatus(prev => ({
        ...prev,
        tested: true,
        isWorking: false,
        message: err.message,
      }));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load(false);
  }, [load]);

  const refresh = useCallback(() => {
    return load(true);
  }, [load]);

  const updateApiKey = useCallback(async (newKey) => {
    setRapidApiKey(newKey);
    await testApi(newKey);
    return load(true);
  }, [load, testApi]);

  const resetApiKey = useCallback(async () => {
    resetRapidApiKey();
    await testApi();
    return load(true);
  }, [load, testApi]);

  return {
    opportunities,
    setOpportunities,
    isLoading,
    errors,
    isLive,
    apiStatus,
    testApi,
    refresh,
    updateApiKey,
    resetApiKey,
    getRapidApiKey,
  };
}
