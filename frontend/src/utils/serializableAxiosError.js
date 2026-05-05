/**
 * Plain object for Redux Toolkit rejectWithValue (AxiosError is not serializable).
 * Keeps a `response` shape so callers can still use err?.response?.status / ?.data?.error.
 */
export function toSerializableAxiosError(error) {
  if (!error || typeof error !== 'object') {
    return { message: String(error ?? 'Unknown error') };
  }

  const res = error.response;
  const base = {
    message: error.message || 'Request failed',
    code: error.code,
  };

  if (res) {
    base.response = {
      status: res.status,
      statusText: res.statusText,
      data: safeJson(res.data),
    };
    return base;
  }

  if (error.request) {
    base.message =
      'No response from server. Start the API gateway (port 8080) and backend services, or check VITE_API_BASE_URL.';
    return base;
  }

  return base;
}

function safeJson(data) {
  if (data == null) return data;
  if (typeof data === 'string') return data;
  try {
    return JSON.parse(JSON.stringify(data));
  } catch {
    return undefined;
  }
}

/** For toasts / UI when thunk was rejected with toSerializableAxiosError(...) */
export function getApiErrorMessage(err, fallback) {
  if (!err) return fallback;
  const data = err.response?.data;
  if (data && typeof data === 'string' && data.trim()) {
    const t = data.trim();
    return t.length > 120 ? `${t.slice(0, 120)}…` : t;
  }
  if (data && typeof data === 'object' && data.error) return String(data.error);
  if (data && typeof data === 'object' && data.message) return String(data.message);
  if (err.response?.status === 502) {
    return 'Server error (502). Start the gateway (8080) and ensure auth-service is registered in Eureka.';
  }
  if (err.message) return err.message;
  return fallback;
}
