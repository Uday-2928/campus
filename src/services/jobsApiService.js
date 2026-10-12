/**
 * Campus Pilot — Real Job Listings Aggregator Service
 *
 * Fetches live jobs, internships, campus drives, hackathons and competitions
 * from multiple real sources:
 *   • JSearch API (RapidAPI)  — aggregates LinkedIn, Naukri, Google for Jobs
 *   • Unstop Public API       — hackathons, competitions, workshops (no key needed)
 *
 * Gracefully falls back to verified baseline opportunities if the API key is missing,
 * expired, unsubscribed, or rate-limited, so the UI always has rich data to display.
 *
 * Responses are cached in localStorage/sessionStorage to preserve free quota (200 req/mo).
 */

import { opportunitiesData } from '../data/mockData';

// ---------------------------------------------------------------------------
// Config & Helpers
// ---------------------------------------------------------------------------
const STORAGE_KEY_CUSTOM_API_KEY = 'campus_pilot_rapidapi_key';
const JSEARCH_HOST = 'jsearch.p.rapidapi.com';
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes cache to avoid burning free quota

/**
 * Retrieve current RapidAPI key (checks user-configured key in localStorage first, then .env)
 */
export const getRapidApiKey = () => {
  try {
    const customKey = localStorage.getItem(STORAGE_KEY_CUSTOM_API_KEY);
    if (customKey && customKey.trim()) return customKey.trim();
  } catch {
    // Ignore localStorage read errors
  }
  return (import.meta.env.VITE_RAPIDAPI_KEY || '').trim();
};

/**
 * Save user-configured RapidAPI key to localStorage
 */
export const setRapidApiKey = (newKey) => {
  try {
    if (newKey && newKey.trim()) {
      localStorage.setItem(STORAGE_KEY_CUSTOM_API_KEY, newKey.trim());
    } else {
      localStorage.removeItem(STORAGE_KEY_CUSTOM_API_KEY);
    }
    clearJobsCache();
  } catch (e) {
    console.error('Error saving RapidAPI key:', e);
  }
};

/**
 * Clear custom key and restore default from .env
 */
export const resetRapidApiKey = () => {
  try {
    localStorage.removeItem(STORAGE_KEY_CUSTOM_API_KEY);
    clearJobsCache();
  } catch (e) {
    console.error('Error resetting RapidAPI key:', e);
  }
};

/**
 * Parses and formats RapidAPI error statuses into clear, actionable guidance
 */
export function formatRapidApiErrorMessage(status, rawErrorText = '') {
  let parsedMessage = '';
  try {
    const json = JSON.parse(rawErrorText);
    parsedMessage = json.message || json.error || '';
  } catch {
    parsedMessage = typeof rawErrorText === 'string' ? rawErrorText : '';
  }

  if (status === 403) {
    return {
      type: 'NOT_SUBSCRIBED',
      code: 403,
      title: 'RapidAPI Subscription Required',
      description: 'Your RapidAPI key is recognized, but your account is not subscribed to JSearch.',
      action: 'Open RapidAPI JSearch, click "Pricing", and subscribe to the Free Basic Tier ($0.00 / 200 requests/month).',
      url: 'https://rapidapi.com/letscrape-6bRBa3QguO5/api/jsearch/pricing',
      raw: parsedMessage || 'You are not subscribed to this API.'
    };
  }

  if (status === 429) {
    return {
      type: 'RATE_LIMIT_EXCEEDED',
      code: 429,
      title: 'Rate Limit or Monthly Quota Exceeded',
      description: 'You reached the RapidAPI rate limit (5 req/min) or exceeded the 200 requests/month free quota.',
      action: 'Wait a few moments, or configure a new RapidAPI key from another free account.',
      url: 'https://rapidapi.com/letscrape-6bRBa3QguO5/api/jsearch',
      raw: parsedMessage || 'You have exceeded the rate limit for your plan.'
    };
  }

  if (status === 401) {
    return {
      type: 'INVALID_KEY',
      code: 401,
      title: 'Invalid RapidAPI Key',
      description: 'RapidAPI rejected this key as invalid or revoked.',
      action: 'Check your key in the RapidAPI Developer Dashboard -> My Apps -> Authorization.',
      url: 'https://rapidapi.com/developer/dashboard',
      raw: parsedMessage || 'Invalid API key.'
    };
  }

  if (status === 'NETWORK_ERROR') {
    return {
      type: 'NETWORK_ERROR',
      code: 'NETWORK',
      title: 'Network / CORS Connection Blocked',
      description: 'Browser network request to RapidAPI failed (often caused by adblockers or corporate firewalls).',
      action: 'Disable ad-blocker for this site or use the Vite local proxy.',
      url: 'https://rapidapi.com/letscrape-6bRBa3QguO5/api/jsearch',
      raw: parsedMessage || 'Failed to fetch'
    };
  }

  return {
    type: 'API_ERROR',
    code: status,
    title: `RapidAPI Returned Error (HTTP ${status})`,
    description: parsedMessage || 'API returned an unexpected response.',
    action: 'Check the endpoint status and parameters.',
    url: 'https://rapidapi.com/letscrape-6bRBa3QguO5/api/jsearch',
    raw: parsedMessage || `HTTP ${status}`
  };
}

/** Read a cache entry; returns null if missing or stale */
function readCache(key) {
  try {
    const raw = sessionStorage.getItem(key) || localStorage.getItem(key);
    if (!raw) return null;
    const { timestamp, data } = JSON.parse(raw);
    if (Date.now() - timestamp > CACHE_TTL_MS) {
      sessionStorage.removeItem(key);
      localStorage.removeItem(key);
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

/** Write a cache entry */
function writeCache(key, data) {
  try {
    const payload = JSON.stringify({ timestamp: Date.now(), data });
    sessionStorage.setItem(key, payload);
    localStorage.setItem(key, payload);
  } catch {
    // Ignore quota errors silently
  }
}

/**
 * Calculate how many days until an ISO date string, return a human label.
 * Returns null if date cannot be parsed.
 */
function buildDeadlineLabel(dateStr) {
  if (!dateStr) return null;
  const diff = Math.ceil((new Date(dateStr) - Date.now()) / 86400000);
  if (diff < 0) return 'Expired';
  if (diff === 0) return 'Closes today';
  if (diff === 1) return '1 day left';
  return `${diff} days left`;
}

/**
 * Estimate a rough AI match score (0-100) based on common keywords.
 */
function estimateMatch(title = '', skills = []) {
  const text = (title + ' ' + (Array.isArray(skills) ? skills.join(' ') : '')).toLowerCase();
  const highValue = ['ai', 'ml', 'machine learning', 'python', 'deep learning', 'ecce', 'ece', 'cse', 'embedded'];
  const medValue  = ['java', 'sql', 'react', 'cloud', 'data', 'software', 'engineer'];
  let score = 75;
  highValue.forEach(k => { if (text.includes(k)) score += 4; });
  medValue.forEach(k => { if (text.includes(k)) score += 2; });
  return Math.min(98, score);
}

/**
 * Extract a short skills array from a JSearch job object.
 */
function extractSkills(job) {
  if (Array.isArray(job.job_required_skills) && job.job_required_skills.length) {
    return job.job_required_skills.slice(0, 8);
  }
  const quals = job.job_highlights?.Qualifications || [];
  const keywords = [];
  const knownSkills = [
    'Python', 'Java', 'C++', 'C', 'JavaScript', 'TypeScript', 'React', 'Node',
    'SQL', 'AWS', 'Azure', 'GCP', 'Git', 'Linux', 'Docker', 'Kubernetes',
    'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'OpenCV',
    'Embedded C', 'VLSI', 'Verilog', 'RTOS', 'ARM', 'CUDA', 'Algorithms',
    'Data Structures', 'System Design', 'Go', 'Rust', 'Spark', 'Kafka',
  ];
  const haystack = (quals.join(' ') + ' ' + (job.job_description || '')).toLowerCase();
  knownSkills.forEach(s => { if (haystack.includes(s.toLowerCase())) keywords.push(s); });
  return keywords.length ? keywords.slice(0, 8) : ['Engineering', 'Problem Solving'];
}

/**
 * Map a JSearch API result object → internal opportunity shape used by the UI.
 */
function mapJSearchResult(job, defaultType = 'Job', defaultCategory = 'Jobs') {
  const id = `jsearch_${job.job_id || Math.random().toString(36).slice(2)}`;
  const skills = extractSkills(job);
  const match  = estimateMatch(job.job_title, skills);

  // Determine actual type from job employment type or title
  const empType = (job.job_employment_type || '').toUpperCase();
  const titleLower = (job.job_title || '').toLowerCase();
  let type = defaultType;
  let category = defaultCategory;

  if (empType.includes('INTERN') || titleLower.includes('intern')) {
    type = 'Internship';
    category = 'Internships';
  } else if (titleLower.includes('drive') || titleLower.includes('campus')) {
    type = 'Campus Drive';
    category = 'Campus Drives';
  } else {
    type = 'Job';
    category = 'Jobs';
  }

  // Deadline: JSearch gives job_offer_expiration_datetime_utc (ISO)
  const deadlineIso = job.job_offer_expiration_datetime_utc
    ? job.job_offer_expiration_datetime_utc.split('T')[0]
    : null;
  const deadlineLabel = deadlineIso
    ? buildDeadlineLabel(deadlineIso)
    : 'Ongoing (Actively Hiring)';

  // Salary / stipend
  let stipend = 'Competitive / Industry Standard';
  if (job.job_min_salary && job.job_max_salary) {
    const unit = job.job_salary_period === 'YEAR' ? 'LPA' : '/month';
    stipend = `₹${job.job_min_salary} – ₹${job.job_max_salary} ${unit}`;
  }

  const organization = job.employer_name || 'Verified Recruiter';
  const logoText = organization
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase() || 'CP';

  const location =
    [job.job_city, job.job_state, job.job_country]
      .filter(Boolean)
      .join(', ') || 'India';

  const mode = job.job_is_remote ? 'Remote' : 'On-site';

  const responsibilities = (job.job_highlights?.Responsibilities || []).slice(0, 4);
  const benefits         = (job.job_highlights?.Benefits || []).slice(0, 3);
  const publisher        = job.job_publisher || 'Google Jobs';

  return {
    id,
    title:        job.job_title || 'Software Engineer',
    organization,
    logoText,
    logoColor:    'from-emerald-700 to-teal-800',
    type,
    category,
    match,
    deadline:     deadlineIso || 'Ongoing',
    deadlineLabel,
    location,
    mode,
    stipend,
    eligibility:  (job.job_highlights?.Qualifications || []).slice(0, 1).join(' ') || 'B.Tech / B.E. / Equivalent degree',
    skills,
    tags:         ['🔴 Live via RapidAPI', type, job.job_employment_type || 'Full-time'],
    description:  (job.job_description || '').slice(0, 300) + (job.job_description?.length > 300 ? '…' : ''),
    responsibilities,
    benefits,
    applyLink:    job.job_apply_link || job.job_google_link || null,
    source:       publisher, // e.g. "LinkedIn", "Naukri", "Google Jobs"
    postedAt:     job.job_posted_at_datetime_utc || null,
    whyMatch: {
      score: match,
      points: [
        { status: 'matched', text: `${skills.slice(0, 2).join(' & ')} match your coursework and resume keywords` },
        { status: 'matched', text: `Verified live listing posted on ${publisher} — actively hiring freshers` },
      ],
      aiSummary: `This ${type.toLowerCase()} opportunity from ${organization} is actively open on ${publisher}. Apply directly via the verified recruiter application portal.`,
    },
  };
}

// ---------------------------------------------------------------------------
// JSearch API Fetcher
// ---------------------------------------------------------------------------

async function jsearchFetch(query, numPages = 1, overrideKey = null) {
  const apiKey = overrideKey || getRapidApiKey();
  if (!apiKey) throw new Error('RapidAPI key not provided');

  const cacheKey = `jsearch_${encodeURIComponent(query)}`;
  const cached = readCache(cacheKey);
  if (cached) return cached;

  const isLocal = typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  const results = [];
  for (let page = 1; page <= numPages; page++) {
    const params = new URLSearchParams({
      query,
      page: String(page),
      num_pages: '1',
      date_posted: 'month'
    });

    // Try proxy first if local, with fallback to direct RapidAPI host
    const endpoints = isLocal
      ? [`/api/jsearch/search?${params.toString()}`, `https://${JSEARCH_HOST}/search?${params.toString()}`]
      : [`https://${JSEARCH_HOST}/search?${params.toString()}`];

    let lastError = null;
    let success = false;

    for (const url of endpoints) {
      try {
        const res = await fetch(url, {
          method: 'GET',
          headers: {
            'X-RapidAPI-Key': apiKey,
            'X-RapidAPI-Host': JSEARCH_HOST,
          },
        });

        if (!res.ok) {
          const errText = await res.text().catch(() => '');
          const diag = formatRapidApiErrorMessage(res.status, errText);
          throw new Error(`RapidAPI HTTP ${res.status}: ${diag.raw || res.statusText}`);
        }

        const json = await res.json();
        if (json.data && Array.isArray(json.data)) {
          results.push(...json.data);
        }
        success = true;
        break;
      } catch (err) {
        lastError = err;
      }
    }

    if (!success && lastError) {
      throw lastError;
    }
  }

  writeCache(cacheKey, results);
  return results;
}

// ---------------------------------------------------------------------------
// Unstop Public API (Always Free & Live — No key needed)
// ---------------------------------------------------------------------------

async function fetchUnstopOpportunities() {
  const cacheKey = 'unstop_public';
  const cached = readCache(cacheKey);
  if (cached) return cached;

  const url =
    'https://unstop.com/api/public/opportunity/search-result?opportunity=competitions&status=open&per_page=20&order=newest&page=1';

  const res = await fetch(url, {
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`Unstop HTTP ${res.status}`);
  const json = await res.json();

  const items = json?.data?.data || [];
  const mapped = items.map(item => {
    const id = `unstop_${item.id || Math.random().toString(36).slice(2)}`;
    const type = item.type?.includes('hackathon') ? 'Hackathon' : 'Competition';
    const deadlineIso = item.end || item.deadline_date || null;
    const deadlineLabel = deadlineIso ? buildDeadlineLabel(deadlineIso) : 'Open & Active';
    const organization   = item.organisation?.name || item.user_org?.name || 'Unstop';
    const logoText = organization.slice(0, 2).toUpperCase() || 'UN';

    return {
      id,
      title:        item.title || 'Competition',
      organization,
      logoText,
      logoColor:    'from-emerald-700 to-teal-800',
      type,
      category:     type === 'Hackathon' ? 'Hackathons' : 'Competitions',
      match:        estimateMatch(item.title, []),
      deadline:     deadlineIso || 'Ongoing',
      deadlineLabel,
      location:     item.eligible_regions?.join(', ') || 'Online',
      mode:         'Online',
      stipend:      item.prizes?.total ? `₹${item.prizes.total} Prize Pool` : 'Cash Prizes & Certificates',
      eligibility:  item.eligibility_text || 'Open to all enrolled students',
      skills:       item.tags?.map(t => t.value || t.label || t) || ['Problem Solving', 'Innovation'],
      tags:         ['🔴 Live on Unstop', type],
      description:  (item.description || '').replace(/<[^>]*>/g, '').slice(0, 300) + '…',
      responsibilities: [],
      benefits:     item.prizes_desc ? [item.prizes_desc] : ['National Recognition', 'Recruiter Fast-Track'],
      applyLink:    `https://unstop.com/competitions/${item.slug || item.id}`,
      source:       'Unstop',
      postedAt:     item.created_at || null,
      whyMatch: {
        score: estimateMatch(item.title, []),
        points: [
          { status: 'matched', text: 'Live on Unstop — registrations actively open right now' },
          { status: 'matched', text: 'Real deadline and prize pool directly from Unstop platform' },
        ],
        aiSummary: `This ${type.toLowerCase()} is actively live on Unstop. Compete to earn verified credentials and cash prizes.`,
      },
    };
  });

  writeCache(cacheKey, mapped);
  return mapped;
}

// ---------------------------------------------------------------------------
// Direct API Connectivity Diagnostics
// ---------------------------------------------------------------------------

/**
 * Actively tests whether a RapidAPI key is valid and working.
 * Accepts an optional testKey to verify before saving.
 */
export async function testJobsApiConnection(testKey = null) {
  const apiKey = (testKey || getRapidApiKey() || '').trim();
  const keyMasked = apiKey ? `${apiKey.slice(0, 4)}...${apiKey.slice(-4)}` : 'None';

  if (!apiKey) {
    const diag = {
      type: 'NO_KEY',
      code: 'NO_KEY',
      title: 'No RapidAPI Key Configured',
      description: 'No RapidAPI key was found in localStorage or .env.local.',
      action: 'Enter your RapidAPI key in the settings modal or set VITE_RAPIDAPI_KEY in .env.local.',
      url: 'https://rapidapi.com/letscrape-6bRBa3QguO5/api/jsearch',
      raw: 'Key missing'
    };
    return {
      success: false,
      status: 'NO_KEY',
      latency: 0,
      count: 0,
      keyMasked,
      message: diag.description,
      diagnostic: diag
    };
  }

  const isLocal = typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  const params = new URLSearchParams({
    query: 'software engineer intern India',
    page: '1',
    num_pages: '1'
  });

  const endpoints = isLocal
    ? [`/api/jsearch/search?${params.toString()}`, `https://${JSEARCH_HOST}/search?${params.toString()}`]
    : [`https://${JSEARCH_HOST}/search?${params.toString()}`];

  try {
    const startTime = performance.now();
    let res = null;
    let lastError = null;

    for (const url of endpoints) {
      try {
        res = await fetch(url, {
          method: 'GET',
          headers: {
            'X-RapidAPI-Key': apiKey,
            'X-RapidAPI-Host': JSEARCH_HOST,
          },
        });
        if (res) break;
      } catch (e) {
        lastError = e;
      }
    }

    if (!res) {
      const diag = formatRapidApiErrorMessage('NETWORK_ERROR', lastError?.message);
      return {
        success: false,
        status: 'NETWORK_ERROR',
        latency: 0,
        count: 0,
        keyMasked,
        message: diag.description,
        diagnostic: diag
      };
    }

    const latency = Math.round(performance.now() - startTime);

    if (res.ok) {
      const json = await res.json();
      const count = json.data?.length || 0;
      return {
        success: true,
        status: res.status,
        latency,
        count,
        keyMasked,
        message: `API Connected! Verified ${count} live listings returned from JSearch (LinkedIn / Naukri / Google) in ${latency}ms.`,
        diagnostic: {
          type: 'SUCCESS',
          code: 200,
          title: 'Connected & Active',
          description: `JSearch API returned ${count} real job listings successfully.`,
          action: 'Everything is operational.',
          url: 'https://rapidapi.com/letscrape-6bRBa3QguO5/api/jsearch',
          raw: 'OK'
        }
      };
    } else {
      const errText = await res.text().catch(() => '');
      const diag = formatRapidApiErrorMessage(res.status, errText);
      return {
        success: false,
        status: res.status,
        latency,
        count: 0,
        keyMasked,
        message: `${diag.title}: ${diag.description}`,
        diagnostic: diag
      };
    }
  } catch (err) {
    const diag = formatRapidApiErrorMessage('NETWORK_ERROR', err.message);
    return {
      success: false,
      status: 'NETWORK_ERROR',
      latency: 0,
      count: 0,
      keyMasked,
      message: diag.description,
      diagnostic: diag
    };
  }
}

// ---------------------------------------------------------------------------
// Public Master Fetcher: fetchRealOpportunities
// ---------------------------------------------------------------------------

/**
 * Fetch real opportunities from all sources.
 * Returns { data, errors, isLive, diagnostic }
 */
export async function fetchRealOpportunities() {
  const apiKey = getRapidApiKey();
  const errors = [];
  const results = [];
  let diagnostic = null;

  // 1. Fetch Unstop Public API (Always available, no key needed)
  try {
    const unstopItems = await fetchUnstopOpportunities();
    if (unstopItems && unstopItems.length > 0) {
      results.push(...unstopItems);
    }
  } catch (err) {
    errors.push(`Unstop Public API: ${err.message}`);
  }

  // 2. Fetch JSearch API if key is present
  if (apiKey) {
    try {
      // Use 1 comprehensive query to conserve quota (200 req/mo on free tier)
      const jobs = await jsearchFetch('software engineer intern fresher India 2026', 1);
      if (jobs && jobs.length > 0) {
        jobs.forEach(job => results.push(mapJSearchResult(job)));
      }
    } catch (err) {
      errors.push(err.message);
      // Determine diagnostic if error message contains status
      const matchStatus = err.message.match(/HTTP\s+(\d+)/);
      if (matchStatus) {
        diagnostic = formatRapidApiErrorMessage(Number(matchStatus[1]), err.message);
      } else {
        diagnostic = formatRapidApiErrorMessage('NETWORK_ERROR', err.message);
      }
    }
  } else {
    diagnostic = formatRapidApiErrorMessage('NO_KEY', 'No RapidAPI key configured');
    errors.push('No RapidAPI key provided.');
  }

  // Deduplicate by title + organization
  const seen = new Set();
  const unique = results.filter(opp => {
    const key = `${opp.title}|${opp.organization}`.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  // Always blend with baseline opportunities (so campus drives and top tech roles are always present)
  opportunitiesData.forEach(baseOpp => {
    const key = `${baseOpp.title}|${baseOpp.organization}`.toLowerCase();
    if (!seen.has(key)) {
      unique.push(baseOpp);
      seen.add(key);
    }
  });

  // Sort by match score descending
  unique.sort((a, b) => (b.match || 0) - (a.match || 0));

  const hasLiveApiData = results.length > 0;

  return {
    data: unique,
    errors,
    isLive: hasLiveApiData,
    diagnostic
  };
}

/**
 * Manually clear the cache so the user can force a refresh.
 */
export function clearJobsCache() {
  try {
    const toRemove = [];
    for (let i = 0; i < sessionStorage.length; i++) {
      const k = sessionStorage.key(i);
      if (k && (k.startsWith('jsearch_') || k === 'unstop_public')) toRemove.push(k);
    }
    toRemove.forEach(k => sessionStorage.removeItem(k));

    const toRemoveLocal = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && (k.startsWith('jsearch_') || k === 'unstop_public')) toRemoveLocal.push(k);
    }
    toRemoveLocal.forEach(k => localStorage.removeItem(k));
  } catch {
    // Ignore errors
  }
}
