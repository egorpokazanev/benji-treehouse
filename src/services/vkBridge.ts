/**
 * VK Mini Apps / VK Games (VK Bridge) local bundled client & safe wrapper.
 * Zero external CDN dependencies: communicates directly with iOS WKWebView,
 * AndroidBridge, or VK Web iframe (`vk-connect` postMessage), or delegates to
 * a host-injected `window.vkBridge` when present.
 */

export interface VKWebAppInitResult {
  result?: boolean;
}

export interface VKWebAppShowNativeAdsParams {
  ad_format: 'reward' | 'interstitial';
  use_waterfall?: boolean;
}

export interface VKWebAppShowNativeAdsResult {
  result: boolean;
}

export interface VKWebAppStorageSetParams {
  key: string;
  value: string;
}

export interface VKWebAppStorageSetResult {
  result?: boolean;
}

export interface VKWebAppStorageGetParams {
  keys: string[];
}

export interface VKWebAppStorageGetEntry {
  key: string;
  value: string;
}

export interface VKWebAppStorageGetResult {
  keys: VKWebAppStorageGetEntry[];
}

export interface VKBridgeEventDetail {
  type: string;
  data?: Record<string, unknown>;
}

export type VKBridgeSubscribeHandler = (event: {
  detail: VKBridgeEventDetail;
}) => void;

export interface VKBridgeInstance {
  send(method: 'VKWebAppInit'): Promise<VKWebAppInitResult>;
  send(
    method: 'VKWebAppShowNativeAds',
    params: VKWebAppShowNativeAdsParams
  ): Promise<VKWebAppShowNativeAdsResult>;
  send(
    method: 'VKWebAppStorageSet',
    params: VKWebAppStorageSetParams
  ): Promise<VKWebAppStorageSetResult>;
  send(
    method: 'VKWebAppStorageGet',
    params: VKWebAppStorageGetParams
  ): Promise<VKWebAppStorageGetResult>;
  send<T = unknown>(
    method: string,
    params?: Record<string, unknown>
  ): Promise<T>;
  subscribe?(listener: VKBridgeSubscribeHandler): void;
  unsubscribe?(listener: VKBridgeSubscribeHandler): void;
  isWebView?(): boolean;
  isEmbedded?(): boolean;
  supports?(method: string): boolean;
  supportsAsync?(method: string): Promise<boolean>;
}

export interface PauseHooks {
  onPause: (reason: string) => void;
  onResume: (reason: string) => void;
}

interface PendingRequest {
  method: string;
  resolve: (value: unknown) => void;
  reject: (reason?: unknown) => void;
}

const VK_DOMAIN_RE =
  /(^|\.)(vk\.com|vk\.ru|vk-apps\.com|vk-cdn\.net|vk\.me|userapi\.com)$/i;
const VK_REFERRER_RE =
  /^https?:\/\/([^/]+\.)?(vk\.com|vk\.ru|vk-apps\.com|vk\.me)(\/|$)/i;
const VK_PARAM_RE = /[?&#]vk_[a-z0-9_]+=/i;

interface NativeWindow extends Window {
  webkit?: {
    messageHandlers?: Record<
      string,
      { postMessage?: (payload: unknown) => void }
    >;
  };
  AndroidBridge?: Record<string, (payload: string) => void>;
}

function getIosHandler(
  method: string
): { postMessage: (payload: unknown) => void } | null {
  try {
    if (typeof window === 'undefined') return null;
    const handlers = (window as NativeWindow).webkit?.messageHandlers;
    const handler = handlers?.[method];
    if (handler && typeof handler.postMessage === 'function') {
      return handler as { postMessage: (payload: unknown) => void };
    }
  } catch {
    // Ignore restricted WebView access errors
  }
  return null;
}

function getAndroidHandler(method: string): ((payload: string) => void) | null {
  try {
    if (typeof window === 'undefined') return null;
    const bridge = (window as NativeWindow).AndroidBridge;
    const fn = bridge?.[method];
    if (typeof fn === 'function') {
      return fn.bind(bridge);
    }
  } catch {
    // Ignore restricted WebView access errors
  }
  return null;
}

function isWebIframe(): boolean {
  try {
    return typeof window !== 'undefined' && window.parent !== window;
  } catch {
    return false;
  }
}

export function isVkEnvironment(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (window.vkBridge && typeof window.vkBridge.send === 'function') {
      return true;
    }

    const searchAndHash = `${window.location.search || ''}${window.location.hash || ''}`;
    if (VK_PARAM_RE.test(searchAndHash)) return true;

    const host = window.location.hostname || '';
    if (VK_DOMAIN_RE.test(host)) return true;

    const referrer =
      typeof document !== 'undefined' ? document.referrer || '' : '';
    if (VK_REFERRER_RE.test(referrer)) return true;

    if (getIosHandler('VKWebAppInit') || getAndroidHandler('VKWebAppInit')) {
      return true;
    }
  } catch {
    // Ignore cross-origin / sandboxed location access errors
  }
  return false;
}

/**
 * Local bundled VK Bridge client implementing the official VK Bridge transport
 * for iOS WKWebView, AndroidBridge, and VK Web iframe (`vk-connect`).
 */
function createBundledVkBridge(): VKBridgeInstance {
  let requestCounter = 0;
  let webFrameId: string | undefined;
  let listenersBound = false;
  const subscribers = new Set<VKBridgeSubscribeHandler>();
  const pendingById = new Map<string, PendingRequest>();

  const settleEvent = (detail: VKBridgeEventDetail): void => {
    if (!detail || typeof detail.type !== 'string') return;

    const eventType = detail.type;
    const data =
      detail.data && typeof detail.data === 'object' ? detail.data : {};

    if (typeof (data as { frameId?: unknown }).frameId === 'string') {
      webFrameId = (data as { frameId: string }).frameId;
    }

    for (const listener of subscribers) {
      try {
        listener({ detail: { type: eventType, data } });
      } catch {
        // Isolate subscriber errors
      }
    }

    const reqId =
      typeof data.request_id === 'string' || typeof data.request_id === 'number'
        ? String(data.request_id)
        : null;

    if (reqId && pendingById.has(reqId)) {
      const pending = pendingById.get(reqId)!;
      pendingById.delete(reqId);
      if (eventType.endsWith('Failed')) {
        pending.reject(data);
      } else {
        pending.resolve(data);
      }
      return;
    }

    // Fallback matching for responses that omit request_id (e.g. VKWebAppInitResult)
    const isResult = eventType.endsWith('Result');
    const isFailed = eventType.endsWith('Failed');
    if (isResult || isFailed) {
      const baseMethod = eventType.replace(/(Result|Failed)$/, '');
      for (const [id, pending] of pendingById.entries()) {
        if (pending.method === baseMethod) {
          pendingById.delete(id);
          if (isFailed) {
            pending.reject(data);
          } else {
            pending.resolve(data);
          }
          break;
        }
      }
    }
  };

  const ensureListeners = (): void => {
    if (listenersBound || typeof window === 'undefined') return;
    listenersBound = true;

    try {
      window.addEventListener('VKWebAppEvent', (ev: Event) => {
        const custom = ev as CustomEvent<VKBridgeEventDetail>;
        if (custom.detail) {
          settleEvent(custom.detail);
        }
      });

      window.addEventListener('message', (ev: MessageEvent) => {
        const payload = ev.data;
        if (!payload || typeof payload !== 'object') return;
        const record = payload as Record<string, unknown>;
        if (typeof record.frameId === 'string') {
          webFrameId = record.frameId;
        }
        if (typeof record.type === 'string' && record.type.startsWith('VKWebApp')) {
          settleEvent({
            type: record.type,
            data:
              record.data && typeof record.data === 'object'
                ? (record.data as Record<string, unknown>)
                : {},
          });
        }
      });
    } catch {
      // Ignore event listener restrictions
    }
  };

  const bridge: VKBridgeInstance = {
    send<T = unknown>(method: string, params?: object): Promise<T> {
      try {
        const paramRecord = params as Record<string, unknown> | undefined;
        // Delegate to host-injected window.vkBridge if present and distinct
        if (
          typeof window !== 'undefined' &&
          window.vkBridge &&
          window.vkBridge !== bridge &&
          typeof window.vkBridge.send === 'function'
        ) {
          return window.vkBridge.send<T>(method, paramRecord);
        }

        ensureListeners();

        const requestId = `req_${++requestCounter}_${Date.now()}`;
        const requestParams: Record<string, unknown> = {
          ...(paramRecord ?? {}),
          request_id:
            paramRecord && paramRecord.request_id !== undefined
              ? paramRecord.request_id
              : requestId,
        };
        const trackingId = String(requestParams.request_id);

        const iosHandler = getIosHandler(method);
        const androidHandler = getAndroidHandler(method);
        const inIframe = isWebIframe();

        if (!iosHandler && !androidHandler && !inIframe) {
          return Promise.reject(
            new Error(`[VKBridge] Транспорт VK недоступен для метода ${method}`)
          );
        }

        return new Promise<T>((resolve, reject) => {
          pendingById.set(trackingId, {
            method,
            resolve: resolve as (value: unknown) => void,
            reject,
          });

          try {
            if (iosHandler) {
              iosHandler.postMessage(requestParams);
            } else if (androidHandler) {
              androidHandler(JSON.stringify(requestParams));
            } else if (inIframe) {
              window.parent.postMessage(
                {
                  handler: method,
                  params: requestParams,
                  type: 'vk-connect',
                  ...(webFrameId ? { webFrameId } : {}),
                },
                '*'
              );
            }
          } catch (err) {
            pendingById.delete(trackingId);
            reject(err);
          }
        });
      } catch (err) {
        return Promise.reject(err);
      }
    },

    subscribe(listener: VKBridgeSubscribeHandler): void {
      ensureListeners();
      subscribers.add(listener);
    },

    unsubscribe(listener: VKBridgeSubscribeHandler): void {
      subscribers.delete(listener);
    },

    isWebView(): boolean {
      return Boolean(
        getIosHandler('VKWebAppInit') || getAndroidHandler('VKWebAppInit')
      );
    },

    isEmbedded(): boolean {
      return Boolean(
        getIosHandler('VKWebAppInit') ||
          getAndroidHandler('VKWebAppInit') ||
          isWebIframe()
      );
    },

    supports(method: string): boolean {
      return Boolean(
        getIosHandler(method) || getAndroidHandler(method) || isWebIframe()
      );
    },

    async supportsAsync(method: string): Promise<boolean> {
      return Boolean(
        getIosHandler(method) || getAndroidHandler(method) || isWebIframe()
      );
    },
  };

  return bridge;
}

export const vkBridge: VKBridgeInstance = createBundledVkBridge();

class VKBridgeService {
  private bridge: VKBridgeInstance | null = null;
  private initialized = false;
  private initPromise: Promise<void> | null = null;
  private pauseHooks: PauseHooks | null = null;
  private activePauseReasons = new Set<string>();

  public registerPauseHooks(hooks: PauseHooks): void {
    this.pauseHooks = hooks;
  }

  public async init(
    earlyInitPromise?: Promise<VKWebAppInitResult | null> | null
  ): Promise<void> {
    if (this.initialized) return;
    if (this.initPromise) return this.initPromise;

    this.initPromise = (async () => {
      try {
        if (!isVkEnvironment()) {
          console.info(
            '[VKBridge] Окружение VK не обнаружено — запуск в локальном режиме.'
          );
          this.bridge = null;
          return;
        }

        const sendPromise =
          earlyInitPromise ??
          vkBridge.send('VKWebAppInit').catch(() => null);

        // In a standalone browser or restricted iframe, VKWebAppInit may hang;
        // race against a strict 1.2s timeout so the game always boots immediately.
        const initOutcome = await Promise.race<'ok' | 'failed' | 'timeout'>([
          sendPromise.then((res) => (res ? ('ok' as const) : ('failed' as const))),
          new Promise<'timeout'>((resolve) =>
            setTimeout(() => resolve('timeout'), 1200)
          ),
        ]);

        if (initOutcome !== 'ok') {
          console.warn(
            '[VKBridge] VKWebAppInit не подтверждён — работа в локальном тестовом режиме.'
          );
          this.bridge = null;
          return;
        }

        this.bridge = vkBridge;
        console.info('[VKBridge] VKWebAppInit успешно выполнен.');
      } catch (err) {
        console.warn(
          '[VKBridge] Ошибка инициализации VKWebAppInit, переход в локальный тестовый режим:',
          err
        );
        this.bridge = null;
      } finally {
        this.initialized = true;
      }
    })();

    return this.initPromise;
  }

  public getBridge(): VKBridgeInstance | null {
    return this.bridge;
  }

  public isAvailable(): boolean {
    return this.bridge !== null;
  }

  /**
   * Centralized system pause/mute coordinator for ads (`'ad'`),
   * browser tab visibility (`'hidden'`), and manual pause.
   */
  public setSystemPause(reason: string, paused: boolean): void {
    try {
      if (paused) {
        this.activePauseReasons.add(reason);
        this.pauseHooks?.onPause(reason);
      } else {
        this.activePauseReasons.delete(reason);
        this.pauseHooks?.onResume(reason);
      }
    } catch {
      // Never break execution if pause hook fails
    }
  }

  public isSystemPaused(): boolean {
    return this.activePauseReasons.size > 0;
  }
}

export const vkSdk = new VKBridgeService();
